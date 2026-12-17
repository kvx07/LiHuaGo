#!/usr/bin/env python3
"""按同版本的学生卷题干校验各题页码。缓存原卷仅用于构建，不分发 PDF。

python3 tools/booklets.py --cache ./pdf --tex ./tex --fetch-missing --write
python3 tools/booklets.py --cache ./pdf --tex ./tex

使用 pdftotext（Poppler）和 Node.js。未指定 --fetch-missing 时只读缓存。
版次更新时，--write 前需重新核对题号、题干、选项，以及定位行。
"""
import argparse
import csv
from difflib import SequenceMatcher
import hashlib
from io import StringIO
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import quote
from urllib.request import urlopen

from check_physics import DOCS, PAIRED, REV, load_entries, read_source

PDF_HOME = 'https://web.crsnet.cn/papers/'
TIMES = {"浙江（6月）": "6月浙江", "浙江（1月）": "1月浙江"}
LOCATOR = DOCS / "data/papers/booklets.js"
DIGESTS = DOCS.parent / "data/physics-sources.csv"


def get_page_index(year, area, tex, pdf):
    """每份试卷从 1 开始连续排版，题库保留原始号，个别 PDF 号与原始号不同。"""
    stems = []
    for part in re.split(r'(?m)^%% number:', tex.decode('utf-8-sig'))[1:]:
        num = int(part.splitlines()[0])
        if (year, area, num) == (2022, '北京', 22):
            num = 20
        stem = part.split('%% body:')[1].split('%% memo:')[0].split('%% answer:')[0]
        stems.append((num, stem))
    pages = subprocess.check_output(['pdftotext', '-layout', str(pdf), '-']).decode().split('\f')[:-1]
    title = re.sub(r'\s+', '', pages[0])[:30]
    if f"{year}年{area}" not in title:
        raise ValueError(f"年份或地区不符 {year} {area} {title}")
    # 有些公式与汉字的提取顺序不同。比较题干开头的汉字及最长匹配。
    def clean(s):
        return ''.join(re.findall('[一-龥]', s))

    locations = []
    for pos, (num, stem) in enumerate(stems, 1):
        a = clean(stem)[:44]
        matches = []
        for page, text in enumerate(pages, 1):
            for hit in re.finditer(rf'(?m)^\s*{pos}\.(?!\d)', text):
                b = clean(text[hit.end():hit.end() + 500])[:max(len(a), 18)]
                similar = SequenceMatcher(None, a, b, autojunk=False)
                span = similar.find_longest_match(0, len(a), 0, len(b)).size
                matches.append((max(similar.ratio(), min(1, span / 14)), page, b))
        score, page, b = max(matches or [(0, 0, '')])
        if score < 0.40:
            raise ValueError(f'核验题干 {year}{area} 第{num}题 PDF {pos} / {page} 页 {score:.2f} {a} / {b}')
        if locations and page < locations[-1][1]:
            raise ValueError(f'{year}{area} 第{num}题页码不连续')
        if locations and locations[-1][0] == num and (year, area, num) not in PAIRED:
            raise ValueError(f'{year}{area} 第{num}题排版重复')
        locations.append((num, page, pos))
    start = re.findall(r'(?m)^\s*(\d+)\.(?!\d)', '\n'.join(pages))
    if list(map(int, start)) != list(range(1, len(stems) + 1)):
        raise ValueError(f'{year}{area} 学生版题号与固定来源不符 {start}')
    return len(pages), locations


def main():
    opts = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    opts.add_argument('--cache', type=Path, required=True, help='缓存 PDF 的目录')
    opts.add_argument('--tex', type=Path, default=Path.home() / '.cache/lihuago' / REV)
    opts.add_argument('--fetch-missing', action='store_true')
    opts.add_argument('--write', action='store_true')
    args = opts.parse_args()
    if args.fetch_missing:
        args.cache.mkdir(exist_ok=True, parents=True)
    refs = {}
    out = StringIO()
    table = csv.writer(out, lineterminator='\n')
    table.writerow(['试卷', 'TeX SHA256', '学生卷 PDF', '学生卷页数', 'PDF SHA256', '题库号/PDF号/页码'])
    files = sorted(set((y, area) for _, _, _, y, area, *_ in load_entries()))
    for year, region in files:
        key = f'P{year}-{region}'
        area = TIMES.get(region, region)
        name = f'{year}{area}'
        read_source(args.tex, year, area, args.fetch_missing)
        tex = (args.tex / (name + '.tex')).read_bytes()
        href = f'{PDF_HOME}{year}/{quote(area)}/view/student'
        pdf = args.cache / (name + '.pdf')
        if not pdf.exists() and args.fetch_missing:
            with urlopen(href, timeout=40) as resp:
                data = resp.read()
            if not data.startswith(b'%PDF-'):
                raise ValueError(f'{name} 取回的文件不是 PDF')
            pdf.write_bytes(data)
        total, seq = get_page_index(year, area, tex, pdf)
        refs[key] = [v[1] for v in seq]
        table.writerow([key, hashlib.sha256(tex).hexdigest(), href, total,
                        hashlib.sha256(pdf.read_bytes()).hexdigest(),
                        ' '.join(f'{n}/{pos}/{p}' for n, p, pos in seq)])
    body = json.dumps(refs, ensure_ascii=False)
    if args.write:
        entries = [f"  {json.dumps(k, ensure_ascii=False)}: {v}," for k, v in refs.items()]
        LOCATOR.write_text('// tools/booklets.py · 页码按 PDF 顺序排列。\nconst studentPages = {\n'
                           + '\n'.join(entries) + '\n}\n', encoding='utf-8')
        DIGESTS.write_text('\ufeff'+out.getvalue(), encoding='utf-8')
    actual = json.loads(subprocess.check_output(
        ['node', '-e', LOCATOR.read_text(encoding='utf-8') + '\nconsole.log(JSON.stringify(studentPages))']))
    if actual != json.loads(body) or DIGESTS.read_text(encoding='utf-8-sig') != out.getvalue():
        raise ValueError('PDF、TeX 或题号页码有变化，请复核后运行 --write')
    print(f'已验证 {len(refs)} 份学生版 PDF，{sum(map(len, refs.values()))} 个排版题号。')


if __name__ == '__main__':
    main()
