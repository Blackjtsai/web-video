# ============================================================
# 檔案名稱：make-pdf.py
# 中文名稱：行程回憶錄 PDF 產生器
# 功能說明：由各章 data.ts 產出 public/ 下的下載用 PDF（需 playwright）
# 所屬模組：scripts
# 建立日期：2027-01-01
# 修改日期：2027-01-01
# 開發者　：Claude
# ============================================================
import html, json, re, tempfile, urllib.parse
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public" / "2025北海道滑雪回憶錄.pdf"
E = html.escape


def load(folder):
    """讀取章節 data.ts 內的 JSON 字面值，回傳 (meta, steps)。"""
    text = (ROOT / "src/chapters" / folder / "data.ts").read_text(encoding="utf-8")
    m = re.search(r"meta: ChapterMeta = (.*?);\n\nexport const steps: Step\[\] = (.*);\n", text, re.S)
    clean = lambda s: json.loads(re.sub(r",(\s*[\]}])", r"\1", s))
    return clean(m.group(1)), clean(m.group(2))


def img(name):
    """手機版圖片的 file:// 網址。"""
    return (ROOT / "public/images-mobile" / f"{name}.jpg").as_uri()


def place(label, q):
    """可點擊的 Google Maps 地點連結。"""
    url = "https://www.google.com/maps/search/?api=1&query=" + urllib.parse.quote(q)
    return f'<a href="{url}">{E(label)}</a>'


def route_url(route):
    """整日開車路線網址。"""
    p = {"api": "1", "travelmode": "driving", "origin": route[0][1], "destination": route[-1][1]}
    if len(route) > 2:
        p["waypoints"] = "|".join(r[1] for r in route[1:-1])
    return "https://www.google.com/maps/dir/?" + urllib.parse.urlencode(p)


def day_page(folder):
    """單日頁面：路線、時間表、最多三張照片。"""
    meta, steps = load(folder)
    rows = "".join(
        f'<tr><td class="t">{E(s["time"])}</td><td><b>{E(s["title"])}</b><br>{E(s["note"])}</td></tr>' for s in steps)
    photos = [s["photos"][0] for s in steps if s["photos"]][-3:]
    hotel = f'<p>🏨 住宿：{place(*meta["hotel"])}</p>' if meta["hotel"] else ""
    return f'''<section><div class="tag">{E(meta["dtag"])}</div><h2>{E(meta["dtitle"])}</h2>
<p class="route"><a href="{E(route_url(meta["route"]))}">🗺️ 開啟當日 Google Maps 路線</a></p>
<p>{" → ".join(place(*r) for r in meta["route"])}</p><table>{rows}</table>{hotel}
<div class="ph">{"".join(f'<img src="{img(n)}">' for n in photos)}</div></section>'''


days = "".join(day_page(f"0{i + 1}-day{i}") for i in range(1, 7))
page = f'''<!doctype html><meta charset="utf-8"><style>
@page {{ size: A4; margin: 14mm; }}
body {{ font-family: "PingFang TC", "Noto Sans TC", sans-serif; color: #14253a; font-size: 12px; margin: 0; }}
section {{ break-after: page; }} section:last-child {{ break-after: auto; }}
.full {{ display: block; margin: 0 auto; max-width: 100%; height: 262mm; object-fit: contain; }}
.tag {{ color: #1470a8; font-weight: 700; letter-spacing: .15em; }}
h2 {{ font-size: 22px; margin: 4px 0 10px; }} a {{ color: #1470a8; }}
.route a {{ font-size: 14px; font-weight: 700; }}
table {{ width: 100%; border-collapse: collapse; }}
td {{ border-bottom: 1px solid #cfe0ee; padding: 7px 4px; vertical-align: top; line-height: 1.5; }}
td.t {{ width: 70px; font-weight: 700; color: #1470a8; }}
.ph {{ display: flex; gap: 8px; margin-top: 12px; }}
.ph img {{ flex: 1; min-width: 0; height: 62mm; object-fit: cover; border-radius: 6px; }}
</style><section><img class="full" src="{img("cover")}"></section><section><img class="full" src="{img("map")}"></section>{days}'''

with tempfile.TemporaryDirectory() as tmp:
    src = Path(tmp) / "pdf.html"
    src.write_text(page, encoding="utf-8")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        tab = browser.new_page()
        tab.goto(src.as_uri(), wait_until="networkidle")
        tab.pdf(path=str(PDF), prefer_css_page_size=True, print_background=True)
        browser.close()
print(PDF.name, PDF.stat().st_size // 1024, "KB")
