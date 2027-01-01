# ============================================================
# 檔案名稱：fetch-route-geo.py
# 中文名稱：路線道路折線抓取
# 功能說明：讀 route-plan.json，向 OSRM 抓道路形狀，產出 src/registry/routeGeo.ts
# 所屬模組：templates/route-nav
# 建立日期：2027-01-02
# 修改日期：2027-01-02
# 開發者　：Claude
# ============================================================
"""用法（在專案 src/ 下）：python3 scripts/fetch-route-geo.py route-plan.json

route-plan.json = {"places": {"代號": [經度, 緯度]}, "days": [["代號", "代號"]], "straight": [["代號", "代號"]]}
straight 列出火車／船等非開車路段：不查詢，畫直線。
只送公開地點座標給 OSRM；住家等私人位置不要放進來。
"""
import json, subprocess, sys, time
from pathlib import Path


def simplify(pts, eps=0.0025):
    """Douglas-Peucker 簡化折線。"""
    if len(pts) < 3:
        return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    dx, dy = bx - ax, by - ay
    length = (dx * dx + dy * dy) ** 0.5

    def dist(p):
        if not length:
            return ((p[0] - ax) ** 2 + (p[1] - ay) ** 2) ** 0.5
        return abs(dy * (p[0] - ax) - dx * (p[1] - ay)) / length

    i = max(range(1, len(pts) - 1), key=lambda n: dist(pts[n]))
    if dist(pts[i]) <= eps:
        return [pts[0], pts[-1]]
    return simplify(pts[: i + 1], eps)[:-1] + simplify(pts[i:], eps)


def main():
    """逐段查詢並寫出 routeGeo.ts；查詢失敗直接中止，不寫半套檔案。"""
    plan = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    places, legs = plan["places"], {}
    straight = {tuple(x) for x in plan.get("straight", [])}
    for day in plan["days"]:
        for a, b in zip(day, day[1:]):
            if (a, b) in straight:
                legs[f"{a}-{b}"] = [places[a], places[b]]
                continue
            url = ("https://router.project-osrm.org/route/v1/driving/"
                   f"{places[a][0]},{places[a][1]};{places[b][0]},{places[b][1]}?overview=full&geometries=geojson")
            out = subprocess.check_output(["curl", "-sS", "--fail", "-m", "30", "-A", "route-sketch", url])
            route = json.loads(out)["routes"][0]
            legs[f"{a}-{b}"] = [[round(x, 4), round(y, 4)] for x, y in simplify(route["geometry"]["coordinates"])]
            print(f"{a}-{b}: {route['distance'] / 1000:.0f} km")
            time.sleep(1.1)
    Path("src/registry/routeGeo.ts").write_text(
        "// 由 scripts/fetch-route-geo.py 產出（OSRM／OpenStreetMap），勿手改\n"
        f"export const GEO_PLACES: Record<string, [number, number]> = {json.dumps(places)};\n"
        f"export const GEO_LEGS: Record<string, [number, number][]> = {json.dumps(legs)};\n",
        encoding="utf-8")


if __name__ == "__main__":
    main()
