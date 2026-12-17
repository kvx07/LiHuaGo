"""Check and compact the public chemistry paper references.

The CSV contains manually checked answers and links, not copies of the exams.
Run --write when editing that ledger. --cache additionally verifies the referenced
files against local copies. Fetching public copies is always opt-in.
"""
from __future__ import annotations

import argparse
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
from time import sleep
from urllib.parse import quote, unquote
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://4m2mk8cmzus5x.doubao.link/app/app_17haxc9sspu/"
PATH = "assets/y2426/"
LEDGER = ROOT / "data/chemistry-sources.csv"
OUTPUT = ROOT / "docs/data/papers/chem-sources.js"
KINDS = (("imgQ", "pages_q", "q"), ("img", "pages", "p"), ("imgA", "pages_a", "as"))


def dimensions(data):
    # Verify expected display geometry without decoding or redistributing the scan.
    kind = data[12:16]
    if kind == b"VP8 ":
        return [int.from_bytes(data[i:i+2], "little") & 16383 for i in (26, 28)]
    if kind == b"VP8L":
        value = int.from_bytes(data[21:25], "little")
        return [1 + ((value >> shift) & 16383) for shift in (0, 14)]
    if kind == b"VP8X":
        return [int.from_bytes(data[i:i+3], "little") + 1 for i in (24, 27)]
    raise ValueError("无法确认题图的尺寸")


def check_file(cache, path, kind, expected, fetch):
    name = f"{kind}-{sha256(path.encode()).hexdigest()[:16]}.webp"
    local = cache / name
    if not local.exists() and fetch:
        sleep(0.6)
        with urlopen(BASE + quote(path), timeout=30) as res:
            content = res.read(5000000)
        if sha256(content).hexdigest() != expected:
            raise ValueError(f"公开文件版本已变更 {path}")
        local.write_bytes(content)
    data = local.read_bytes()
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP" or sha256(data).hexdigest() != expected:
        raise ValueError(f"文件摘要不符 {path}")
    return dimensions(data)


def inspect(args):
    identifiers, addresses, sources, geometry = set(), {}, {}, {}
    stems, notes, answers = [], {}, 0
    with LEDGER.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.reader(f)
        next(reader)
        for line, row in enumerate(reader, 2):
            if len(row) != 16:
                raise ValueError(f"第 {line} 行应为 16 列")
            paper, num, answer, scored, prior, note, *refs = row
            key = f"{paper}-{num}"
            if not re.fullmatch(r"C202[2-6]-[^/ ]+-[1-9]\d?", key) or key in identifiers:
                raise ValueError(f"编号错误或重复 {key}")
            identifiers.add(key)
            if not re.fullmatch(r"A?B?C?D?", answer) or scored not in ("0", "1") or (scored == "1" and not answer):
                raise ValueError(f"选项错误 {key}")
            if prior and (not prior.isdecimal() or int(prior) >= int(num)):
                raise ValueError(f"同题组编号错误 {key}")
            parts = []
            pages, hashes = refs[6].split(), refs[7].split()
            mask, lead = refs[8:10]
            if mask:
                match = re.fullmatch(r"(\d+)x(\d+):(\d+)", mask)
                if not match or not refs[0]:
                    raise ValueError(f"题区尺寸格式有误 {key}")
                mask = list(map(int, match.groups()))
                if not (100 <= mask[0] and 20 <= mask[2] < mask[1]):
                    raise ValueError(f"题区尺寸超出题图 {key}")
            if len(pages) != len(hashes) or len(pages) > 6:
                raise ValueError(f"续页与文件摘要不对应 {key}")
            refs = refs[:6] + [s for pair in zip(pages, hashes) for s in pair]
            for index, (kind, folder, suffix) in enumerate(KINDS + (KINDS[1],) * len(pages)):
                url, digest = refs[index * 2:index * 2 + 2]
                if not url and not digest and index != 1:
                    parts.append(None)
                    continue
                path = unquote(url.removeprefix(BASE))
                if (not url.startswith(BASE) or BASE + quote(path) != url
                        or not re.fullmatch("[a-f0-9]{64}", digest)):
                    raise ValueError(f"链接或摘要有误 {key} {url}")
                match = re.fullmatch(PATH + folder + r"/([^/]+__)([" + suffix + r"])(\d+)\.webp", path)
                # The 2023 Shanghai scans print 22, 23, 24. Their filenames use
                # the indices of the first subquestions in those three groups.
                crop_num = {"C2023-上海-22": "26", "C2023-上海-23": "32", "C2023-上海-24": "38"}.get(key, num)
                if not match or (index == 0 and match[3] != crop_num):
                    raise ValueError(f"出处错位 {key} {url}")
                if url in addresses and addresses[url] != digest:
                    raise ValueError(f"同一链接存在不同的文件摘要 {key} {path}")
                if url not in addresses and args.cache:
                    geometry[url] = check_file(args.cache, path, kind, digest, args.fetch_missing)
                if index == 0 and mask and args.cache and geometry[url] != mask[:2]:
                    raise ValueError(f"显示范围与题图尺寸不一致 {key}")
                addresses[url] = digest
                before, number = url[:-len(match[3])-5], int(match[3])
                if before not in stems:
                    stems.append(before)
                slot = stems.index(before)
                if index < 3:
                    parts.append([slot, number])
                elif parts[1] != [slot, number - (index - 2)]:
                    raise ValueError(f"续页必须来自同一份试卷并与前页连续 {key}")
            if note:
                notes[key] = note
            answers += int(scored)
            # null start is reserved for the unused question number zero.
            table = sources.setdefault(paper, [None])
            number = int(num)
            if number >= len(table):
                table.extend([None] * (number + 1 - len(table)))
            table[number] = [*parts, answer, int(scored), int(prior or 0)]
            if pages or mask or lead:
                table[number].append(len(pages))
            if mask or lead:
                table[number].append(mask or None)
            if lead:
                table[number].append(lead)

    def row_js(value):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

    chunks = ["'use strict'", "// Generated by tools/check_chemistry.py from data/chemistry-sources.csv.",
              "// prettier-ignore", "const chemistryFiles = ["]
    chunks.extend("  " + row_js(stem) + "," for stem in stems)
    chunks.extend(["]", "// prettier-ignore", "const chemistryLedger = {"])
    chunks.extend(f"  {row_js(pid)}: {row_js(data)}," for pid, data in sources.items())
    chunks.extend(["}", "// prettier-ignore", "const chemistryNotes = {"])
    chunks.extend(f"  {row_js(key)}: {row_js(note)}," for key, note in notes.items())
    chunks.append("}\n")
    contents = "\n".join(chunks)
    if args.write:
        OUTPUT.write_text(contents, encoding="utf-8")
    elif contents != OUTPUT.read_text(encoding="utf-8"):
        raise SystemExit("请运行 python3 tools/check_chemistry.py --write 更新化学题源表")
    source = "文件" if args.cache else "链接"
    print(f"化学题源核对通过，共 {len(sources)} 份材料，{len(identifiers)} 题，"
          f"{len(addresses)} 个{source}，{answers} 道选择题纳入自测。")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--cache", type=Path)
    parser.add_argument("--fetch-missing", action="store_true")
    options = parser.parse_args()
    if options.fetch_missing and not options.cache:
        parser.error("--fetch-missing requires --cache")
    if options.cache:
        options.cache.mkdir(exist_ok=True, parents=True)
    inspect(options)
