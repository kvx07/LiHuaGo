#!/usr/bin/env python3
"""核对物理整卷和补充例题。需要 Python 3.9+ 和 Node.js。

    python3 tools/check_physics.py --cache /path/to/tex
    python3 tools/check_physics.py /path/to/gaokao-physics-archive
    python3 tools/check_physics.py --cache /tmp/physics-tex --fetch-missing

支持扁平缓存（如 2022山东.tex）及原仓库的 试卷/年/地区/地区.tex。
默认只读本地文件。加 --fetch-missing 时才从指定版本补充缺少的原卷。
本工具检查卷面元数据与选择题答案，文字解析仍需人工审读。
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import quote, unquote
from urllib.request import urlopen

DOCS = Path(__file__).resolve().parents[1] / "docs"
LOCATIONS = DOCS / "data/papers/locations.js"
REPO = "YLXDXX/gaokao-physics-archive"
REV = "212a753852ebf4ea02a70f8b2f1d6c7c6d511197"
BLOB = f"https://github.com/{REPO}/blob/{REV}/"
RAW = f"https://raw.githubusercontent.com/{REPO}/{REV}/"
# 必需的整卷集合，防止删除整个文件后检查仍通过。
COMMON = set("1月浙江 6月浙江 上海 北京 天津 山东 广东 江苏 河北 海南 湖北 湖南 福建 重庆".split())
NEW_24 = set("安徽 广西 江西 甘肃 贵州".split())
NEW_25 = set("云南 四川 河南".split())
REGIONS = {
    2022: COMMON | {"辽宁"},
    2023: COMMON | {"辽宁"},
    2024: COMMON | NEW_24 | {"辽宁"},
    2025: COMMON | NEW_24 | NEW_25 | {"陕晋宁青", "黑吉辽内"},
    2026: COMMON | NEW_24 - {"江西", "安徽"} | NEW_25 | {"陕晋青宁", "黑吉辽"},
}
REQUIRED = {(year, area) for year, areas in REGIONS.items() for area in areas}
EXTRAS = {(2026, "江西", n) for n in range(1, 16) if n != 9}

# 以原始题号计数，合并同号的两组实验。保留第一组的定位行。
PAIRED = {(2024, "天津", 9), (2026, "天津", 9), (2024, "海南", 14)}
# (归档注释值, 两份来源交叉核对后的印刷分值)，页面另列 PDF 和页码。
CORRECTIONS = {
    (2026, "1月浙江", 14): (2, 14),  # 正文列出 6 + 6 + 2 分
    (2025, "6月浙江", 14): (7, 14),
    (2026, "6月浙江", 14): (8, 14),
    (2025, "湖北", 10): (6, 4),
    (2026, "河北", 11): (4, 8),
}
ELECTIVES = {"广东", "河北", "湖南", "重庆"}


def load_entries():
    """使用与站点相同的 JS 语义，保留整卷与补充例题的区别。"""
    scripts = sorted((DOCS / "data/papers").glob("physics-*.js"))
    paths = [p.relative_to(DOCS).as_posix() for p in scripts]
    included = re.findall(r'<script\s+src=["\x27]([^"\x27?#]+)', (DOCS / "dev.html").read_text(encoding="utf-8"))
    registered = [p for p in included if p.startswith("data/papers/physics-")]
    if sorted(registered) != paths:
        raise ValueError(f"dev.html 物理卷脚本清单不匹配，页面 {registered}，目录 {paths}")
    loader = """
        const fs = require('node:fs'), vm = require('node:vm'), rows = [];
        for (const file of process.argv.slice(1)) {
          const ctx = {
            paper: (...args) => rows.push([file, false, ...args]),
            singleExample: (...args) => rows.push([file, true, ...args])
          };
          vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, {filename:file, timeout:5000});
        }
        console.log(JSON.stringify(rows));
    """
    return json.loads(subprocess.check_output(["node", "-e", loader, *paths], cwd=DOCS))


def read_source(folder, year, area, fetch):
    """返回指定卷各题的元数据及其在 GitHub 中的准确起始行号。"""
    rel = Path(str(year), area, area + ".tex")
    flat = folder / f"{year}{area}.tex"
    path = next((p for p in (flat, folder / "试卷" / rel, folder / rel) if p.is_file()), None)
    if path:
        raw = path.read_bytes()
    elif fetch:
        with urlopen(RAW + quote("试卷/" + rel.as_posix()), timeout=25) as response:
            raw = response.read()
    else:
        raise FileNotFoundError(f"未找到 {flat} 或 {rel}，可用 --fetch-missing 补充")
    text = raw.decode("utf-8-sig")
    if f"\\chapter{{{year}年{area}}}" not in text:
        raise ValueError("原卷年份或地区不符")
    records, paired = {}, {}
    for line_no, line in enumerate(text.splitlines(), 1):
        match = re.match(r"^%% (number|score|type|answer):\s*(.*)$", line)
        if not match:
            continue
        field, value = match.groups()
        if field == "number":
            num = int(value)
            if num in records:
                if (year, area, num) not in PAIRED or num in paired or num != list(records)[-1]:
                    raise ValueError(f"原卷题号 {num} 重复")
                paired[num] = records[num]
            record = records[num] = {"line": line_no}
        elif records:
            record[field] = value.strip()
    if not records:
        raise ValueError("未找到原卷题号")
    # 固定版本中北京 2022 最后一题的注释为 22，正文 enumerate 连续排到第 20 题。
    # 同时核对顶层条目总数、次序和题干，避免掩盖其他缺题或错号。
    if (year, area) == (2022, "北京") and list(records) == [*range(1, 20), 22]:
        if (len(re.findall(r"^\\item\s*$", text, re.M)) != 20
                or "指南针是利用地磁场指示方向的装置" not in text
                or "\\setcounter" in text or "\\addtocounter" in text):
            raise ValueError("北京卷最后一题与归档的排版顺序不符")
        records[20] = records.pop(22)
        print("提示：2022 北京卷末题按正文顺序为第 20 题，原 TeX 的题号注释误写为 22。")
    for num, rec in records.items():
        if not rec.get("score", "").isdigit() or not rec.get("type"):
            raise ValueError(f"原卷第 {num} 题缺失题型或分值")
        if "选" in rec["type"] and not re.fullmatch("[A-D]+", rec.get("answer", "")):
            raise ValueError(f"原卷第 {num} 题缺失有效选择题答案")
    for y, a, i in PAIRED:
        if (y, a) != (year, area):
            continue
        if i not in paired or any((r.get("score"), r.get("type")) != ("6", "实验题")
                                  for r in (records[i], paired[i])):
            raise ValueError(f"原卷第 {i} 题两部分应各为 6 分实验题")
        records[i] = {**paired[i], "score": "12"}
    for (y, a, i), (old, score) in CORRECTIONS.items():
        if (y, a) != (year, area):
            continue
        if records.get(i, {}).get("score") != str(old):
            raise ValueError(f"原卷第 {i} 题注释有改动，请重新核对分值")
        records[i]["score"] = str(score)
    if not path:
        folder.mkdir(parents=True, exist_ok=True)
        flat.write_bytes(raw)
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("source", nargs="?", type=Path, help="原始 TeX 仓库或缓存目录")
    parser.add_argument("--cache", "--tex-dir", type=Path, help="原始 TeX 仓库或缓存目录")
    parser.add_argument("--fetch-missing", action="store_true", help="从固定版本下载未缓存的 .tex 文件")
    parser.add_argument("--write-lines", action="store_true", help="校验卷面后根据原卷重新生成整卷题目定位文件")
    args = parser.parse_args()
    if args.source and args.cache:
        parser.error("只需提供一个原卷目录")
    folder = args.cache or args.source or Path.home() / ".cache/lihuago" / REV
    errors, sources, full, seen = [], {}, set(), set()
    counts = Counter()
    locations, choices = {}, {}
    for file, extra, sub, year, region, url, origin, data in load_entries():
        area = {"浙江（6月）": "6月浙江", "浙江（1月）": "1月浙江"}.get(region, region)
        label = f"{file} {year} {region}"
        if sub != "P" or not isinstance(year, int) or not re.fullmatch(r"[0-9一-龥]+", area):
            errors.append(f"{label} 学科、年份或地区有误")
            continue
        expected = BLOB + f"试卷/{year}/{area}/{area}.tex"
        if not origin or unquote(url).split("#")[0] != expected:
            errors.append(f"{label} 原卷链接应指向 {expected}")
        pair = (year, area)
        if not extra:
            if pair in full:
                errors.append(f"{label} 重复收录整卷")
            full.add(pair)
        if pair not in sources:
            try:
                sources[pair] = read_source(folder, year, area, args.fetch_missing)
            except (ValueError, OSError) as exc:
                errors.append(f"{label} {exc}")
                continue
        source = sources[pair]
        rows = [data] if extra else data
        if not extra:
            numbers = list(range(1, len(source) + 1))
            if [row[0] for row in rows] != numbers or list(source) != numbers:
                errors.append(f"{label} 题号、顺序或题数与原卷不一致")
            pid = f"P{year}-{region}"
            locations[pid] = [rec["line"] for rec in source.values()]
            # The letters at the end of an experiment solution sometimes refer only
            # to its last subquestion. Only entire MCQs receive an answer key.
            choices[pid] = []
            for num, rec in source.items():
                if "选" not in rec["type"]:
                    continue
                if num != len(choices[pid]) + 1:
                    errors.append(f"{pid} 选择题编号不连续，请改用显式题号映射")
                multi = rec["type"] == "多选题" or (year, area, num) == (2023, "天津", 8)
                if multi != (len(rec["answer"]) > 1):
                    errors.append(f"{pid}-{num} 题型与答案冲突")
                choices[pid].append(rec["answer"])
        total = 0
        for row in rows:
            num, score, _, _, _, method, *flag = row
            key = f"{label} 第 {num} 题"
            if (year, area, num) in seen:
                errors.append(f"{key} 重复收录")
            seen.add((year, area, num))
            rec = source.get(num)
            if not rec:
                errors.append(f"{key} 原卷无此题号")
                continue
            target = expected + (f"#L{rec['line']}" if extra else "")
            if unquote(url) != target:
                errors.append(f"{key} 来源定位应为 {target}")
            if score != int(rec["score"]):
                errors.append(f"{key} 标注 {score} 分，原卷 {rec['score']} 分")
            if "选" in rec["type"]:
                answer = rec["answer"]
                match = re.search(r"选\s*([A-D]+)[。.]?\s*$", method)
                if not match or match[1] != answer:
                    errors.append(f"{key} 原卷选择题答案为 {answer}，核对速解末尾的选项")
                counts["choice"] += 1
            elective = year == 2022 and area in ELECTIVES and num in (15, 16)
            if flag != (["选考"] if elective else []):
                errors.append(f"{key} 选考标记有误")
            total += score / 2 if elective else score
            counts["extra" if extra else "full"] += 1
        if not extra and total != 100:
            errors.append(f"{label} 折算后为 {total:g} 分，应为 100 分")
    for year, area in sorted(REQUIRED - full):
        errors.append(f"缺少整卷 {year} {area}")
    for year, area, num in sorted(EXTRAS - seen):
        errors.append(f"缺少补充题 {year} {area} {num}")
    if not errors and args.write_lines:
        entries = [f"  {json.dumps(key, ensure_ascii=False)}: {values}"
                   for key, values in sorted(locations.items())]
        answers = [f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v)}" for k, v in sorted(choices.items())]
        LOCATIONS.write_text("const paperLines = {\n" + ",\n".join(entries) + "\n}\n"
                             + "const physicsChoices = {\n" + ",\n".join(answers) + "\n}\n", encoding="utf-8")
    if not errors:
        source = LOCATIONS.read_text(encoding="utf-8")
        # 在 JS 环境读回，可兼容调整缩进、引号或尾逗号后的数据文件。
        actual = json.loads(subprocess.check_output(
            ["node", "-e", source + "\nconsole.log(JSON.stringify(paperLines))"]))
        actual_keys = json.loads(subprocess.check_output(
            ["node", "-e", source + "\nconsole.log(JSON.stringify(physicsChoices))"]))
        if actual_keys != choices:
            errors.append("选择题目录或答案有变化，请核查后运行 --write-lines")
        for key in sorted(set(locations) | set(actual)):
            if locations.get(key) != actual.get(key):
                errors.append(f"locations.js {key} 行号应为 {locations.get(key)}，当前为 {actual.get(key)}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"验证通过。物理 {len(full)} 套整卷共 {counts['full']} 题，另有 {counts['extra']} 道补充例题。"
          f"已比对 {counts['choice']} 道选择题答案。")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, subprocess.CalledProcessError) as err:
        print(f"物理卷校验失败，{err}", file=sys.stderr)
        sys.exit(1)
