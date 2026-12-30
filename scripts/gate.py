#!/usr/bin/env python3
"""发布前检查（Gate）。只用 Python 标准库。

本地运行：python3 scripts/gate.py
GitHub Actions 在每个 Pull Request 和每次推送 main 时自动运行。
任何一条不通过就返回非 0，PR 上会显示红叉，不应合并。
"""
import json, re, subprocess, sys
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
errors = []

def err(msg):
    errors.append(msg)

def read(p):
    return p.read_text(encoding="utf-8", errors="ignore")

def strip_data(text):
    # 去掉 data: 内嵌图片，避免 base64 误报
    return re.sub(r'data:[^"\']+', "", text)

def links(text):
    return [h for h in re.findall(r'(?:href|src)="([^"]*)"', text) if not h.startswith("data:")]

root_pages = sorted(ROOT.glob("*.html"))
notes_pages = sorted((ROOT / "notes").glob("*.html")) + sorted((ROOT / "notes" / "en").glob("*.html"))
coach = ROOT / "coach.html"
portfolio = [p for p in root_pages if p.name != "coach.html"]

# 1. 全站不让搜索引擎收录
robots = ROOT / "robots.txt"
if not robots.exists() or "Disallow: /" not in read(robots):
    err("robots.txt 必须保留 Disallow: /")
for p in root_pages + notes_pages:
    t = read(p)
    if p.name == "resume.html":
        continue
    if 'name="robots"' not in t or "noindex" not in t:
        err(f"{p.relative_to(ROOT)} 缺少 noindex")

# 2. 三条线互不引用：作品集 / 辅导页 / notes
def bad_targets(page, targets, forbidden):
    for h in targets:
        hl = h.lower()
        for f in forbidden:
            if f in hl:
                err(f"{page.relative_to(ROOT)} 不能链接到 {f}（发现 {h}）")

for p in portfolio:
    bad_targets(p, links(read(p)), ["coach.html", "notes/"])
bad_targets(coach, links(read(coach)), ["notes/", "index.html", "works.html", "osl.html",
            "pingan.html", "xcoin.html", "lexin.html", "early.html", "team.html", "resume.html"])
for p in notes_pages:
    for h in links(read(p)):
        if re.match(r'^(https?:|//)', h) or "coach" in h:
            if "coach" in h or "tiachen-design.github.io" in h:
                err(f"{p.relative_to(ROOT)} 只能链接 notes/ 内部页面（发现 {h}）")
            continue
        if h.startswith(("#", "mailto:")):
            continue
        t = (p.parent / unquote(urlparse(h).path)).resolve()
        if not str(t).startswith(str((ROOT / "notes").resolve())):
            err(f"{p.relative_to(ROOT)} 只能链接 notes/ 内部页面（发现 {h}）")

# 3. 公开页面不出现手机号、微信号
for p in root_pages + notes_pages:
    t = strip_data(read(p))
    if re.search(r'(?<!\d)1[3-9]\d{9}(?!\d)', t):
        err(f"{p.relative_to(ROOT)} 疑似出现手机号")
    if re.search(r'微信号|wxid_|WeChat\s*ID', t, re.I):
        err(f"{p.relative_to(ROOT)} 疑似出现微信号")

# 4. 辅导页保持匿名
ct = strip_data(read(coach))
for w in ["陈田华", "平安", "OSL", "乐信", "XCoin", "乐视"]:
    if w in ct:
        err(f"coach.html 不能出现「{w}」（辅导页要匿名、不写具体公司）")

# 5. notes 不出现公司名和辅导内容
for p in notes_pages + [ROOT / "notes" / "notes.js"]:
    t = read(p)
    for w in ["平安", "OSL", "乐信", "XCoin", "乐视", "陈田华", "学员", "求职辅导", "求职顾问", "Ping An", "PingAn", "Lexin"]:
        if w in t:
            err(f"{p.relative_to(ROOT)} 不能出现「{w}」")

# 6. notes 目录和页面一致，notes.js 语法正确
js = ROOT / "notes" / "notes.js"
for var, sub in (("NOTES", ""), ("NOTES_EN", "en/")):
    m = re.search(r"window\." + var + r"=(\{.*?\]\});", read(js), re.S)
    if not m:
        err(f"notes.js 里找不到 window.{var}")
        continue
    try:
        data = json.loads(m.group(1))
    except Exception as e:
        err(f"notes.js 的 {var} 不是合法 JSON：{e}")
        continue
    slugs = [i[1] for part in data["parts"] for i in part["items"]]
    folder = ROOT / "notes" / sub
    for s in slugs + ["index"]:
        if not (folder / f"{s}.html").exists():
            err(f"{var} 目录里有 {s}，但 notes/{sub}{s}.html 不存在")
    for p in sorted(folder.glob("*.html")):
        if p.stem != "index" and p.stem not in slugs:
            err(f"notes/{sub}{p.name} 不在 {var} 目录里")
# 6b. 正式站公开的页面（PUB）必须已写完
mp = re.search(r"const PUB=\[([^\]]*)\]", read(js))
if not mp:
    err("notes.js 里找不到 PUB 公开名单")
else:
    pub = re.findall(r"'([^']*)'", mp.group(1))
    m = re.search(r"window\.NOTES=(\{.*?\]\});", read(js), re.S)
    if m:
        done = {i[1]: i[4] for part in json.loads(m.group(1))["parts"] for i in part["items"]}
        for s_ in pub:
            if s_ and not done.get(s_):
                err(f"PUB 里的 {s_} 在目录里没有标为写完（第 5 个字段不是 true）")
try:
    r = subprocess.run(["node", "--check", str(js)], capture_output=True, text=True)
    if r.returncode != 0:
        err("notes.js 语法错误：" + r.stderr.strip()[:300])
except FileNotFoundError:
    print("（没有 node，跳过 notes.js 语法检查）")

# 7. 站内相对链接指向的文件要存在
for p in root_pages + notes_pages:
    for h in links(read(p)):
        if not h or "${" in h or re.match(r'^(https?:|mailto:|tel:|#|javascript:|//)', h):
            continue
        path = unquote(urlparse(h).path)
        if not path:
            continue
        target = (p.parent / path).resolve()
        if not target.exists():
            err(f"{p.relative_to(ROOT)} 的链接 {h} 指向的文件不存在")

if errors:
    print(f"Gate 未通过，共 {len(errors)} 条：")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("Gate 通过 ✓")
