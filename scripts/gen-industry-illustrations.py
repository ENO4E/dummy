#!/usr/bin/env python3
"""会計事務所・建設工事のデモ用イラスト(SVG)を生成して public/images/{accounting,construction}/ に書き出す。

写真が用意できるまでの仮の画像。人物などの部品は gen-nursing-illustrations.py のものを使う。
実行: python3 scripts/gen-industry-illustrations.py
"""
import importlib.util
import sys

sys.dont_write_bytecode = True
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("nurse", HERE / "gen-nursing-illustrations.py")
n = importlib.util.module_from_spec(spec)
# 生成処理(ファイル書き出し)まで走るので、書き出し先だけ確認して部品を使う
spec.loader.exec_module(n)
person, table, cup, plant, window, svg, heart = n.person, n.table, n.cup, n.plant, n.window, n.svg, n.heart

ROOT = HERE.parent / "public" / "images"
INK = "#2f3a40"


def helmet(x, y, s=1.0, c="#f5b301", seated=False):
    """person(x, y, s) の頭にヘルメットをかぶせる"""
    hy = (-70 if seated else -76) - 112
    return (f'<g transform="translate({x},{y}) scale({s})">'
            f'<path d="M -31 {hy-2} Q -30 {hy-40} 0 {hy-40} Q 30 {hy-40} 31 {hy-2} Z" fill="{c}"/>'
            f'<rect x="-36" y="{hy-6}" width="72" height="9" rx="4" fill="{c}"/>'
            f'<path d="M 0 {hy-40} V {hy-6}" stroke="#fff" stroke-width="4" opacity=".5"/></g>')


def office(wall="#eef1f4", floor="#d5dbe1"):
    return (f'<rect width="800" height="600" fill="{wall}"/><rect y="440" width="800" height="160" fill="{floor}"/>'
            f'<rect y="436" width="800" height="8" fill="#b8c1ca"/>')


def papers(x, y):
    return (f'<rect x="{x}" y="{y-14}" width="70" height="12" rx="2" fill="#fff" transform="rotate(-6 {x+35} {y-8})"/>'
            f'<rect x="{x+20}" y="{y-12}" width="70" height="10" rx="2" fill="#fbfbf7"/>')


def laptop(x, y, c="#3a4650"):
    return (f'<rect x="{x}" y="{y-64}" width="96" height="62" rx="6" fill="{c}"/><rect x="{x+6}" y="{y-58}" width="84" height="50" rx="3" fill="#cfe3ef"/>'
            f'<path d="M {x+16} {y-40} h 40 M {x+16} {y-28} h 56" stroke="#5c8fb0" stroke-width="5" stroke-linecap="round"/>'
            f'<rect x="{x-10}" y="{y-4}" width="116" height="8" rx="4" fill="{c}"/>')


def building(x, base, w, h, c, win="#dfe9f1"):
    rows = "".join(f'<rect x="{x+12+cx*28}" y="{base-h+16+r*30}" width="16" height="18" fill="{win}"/>'
                   for r in range(int((h-30)//30)) for cx in range(int((w-16)//28)))
    return f'<rect x="{x}" y="{base-h}" width="{w}" height="{h}" fill="{c}"/>{rows}'


acc = {}
# 1. 相談(机をはさんで)
acc["consult"] = svg(office() + window(560, 80, 180, 170, sky="#d7e8f3") + plant(90, 440, 1.0)
    + table(230, 480, 340, 100, "#9b7a5a") + papers(300, 380) + laptop(440, 382)
    + person(200, 480, 1.0, skin=1, hair=1, top="#2f4a5e", bottom="#2a333a", seated=True, arm="forward", hairstyle="short")
    + person(600, 480, 1.0, skin=0, hair=2, top="#c8794a", bottom="#3a3a3a", seated=True, arm="forward", hairstyle="long", face_left=True))
# 2. 事務所のチーム
acc["team"] = svg('<rect width="800" height="600" fill="#e9eef2"/><circle cx="400" cy="300" r="250" fill="#d6e2ea"/>'
    + person(200, 560, 1.0, skin=2, hair=3, top="#5d7a8c", arm="down", hairstyle="short")
    + person(320, 560, 1.05, skin=0, hair=0, top="#2f4a5e", arm="wave", hairstyle="bun")
    + person(440, 560, 1.1, skin=1, hair=2, top="#1f2f3a", arm="down", hairstyle="short")
    + person(560, 560, 1.0, skin=3, hair=1, top="#a8b8c4", arm="up", hairstyle="long")
    + person(660, 560, 0.95, skin=1, hair=4, top="#7a8f9c", arm="down", hairstyle="bald"))
# 3. 書類と電卓
acc["desk"] = svg('<rect width="800" height="600" fill="#f1ede6"/>'
    '<rect x="120" y="150" width="300" height="380" rx="10" fill="#fff" transform="rotate(-8 270 340)"/>'
    + "".join(f'<path d="M 170 {230+i*40} h 200" stroke="#c9d3db" stroke-width="10" stroke-linecap="round" transform="rotate(-8 270 340)"/>' for i in range(7))
    + '<rect x="460" y="190" width="200" height="290" rx="24" fill="#2f3a40"/><rect x="484" y="216" width="152" height="60" rx="8" fill="#cfe3d9"/>'
    + "".join(f'<rect x="{484+c*40}" y="{296+r*44}" width="32" height="32" rx="8" fill="{"#e0864a" if c == 3 else "#56656e"}"/>' for r in range(4) for c in range(4))
    + '<rect x="200" y="470" width="260" height="22" rx="11" fill="#2f4a5e" transform="rotate(20 330 481)"/>')
# 4. パソコンで作業
acc["laptop"] = svg(office("#f3f0ea", "#dcd3c6") + window(80, 90, 200, 200, sky="#f6dcc0") + table(300, 480, 380, 100, "#8a6a4a")
    + laptop(420, 380) + cup(620, 380, "#fff")
    + person(470, 480, 1.05, skin=0, hair=0, top="#e6e1d8", bottom="#3a3a3a", seated=True, arm="forward", hairstyle="long", face_left=True))
# 5. 街とビル
acc["city"] = svg('<rect width="800" height="600" fill="#dde8f0"/><circle cx="640" cy="140" r="60" fill="#fff3d6"/>'
    + building(40, 520, 140, 300, "#9fb3c2") + building(200, 520, 120, 380, "#7f95a6") + building(340, 520, 170, 260, "#b9c7d2")
    + building(530, 520, 110, 340, "#8ba1b2") + building(660, 520, 120, 220, "#a9bac8")
    + '<rect y="520" width="800" height="80" fill="#5e6e7a"/><path d="M 0 560 H 800" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>')
# 6. セミナー
acc["seminar"] = svg(office("#eef1f4") + '<rect x="220" y="70" width="360" height="200" rx="8" fill="#fff"/><path d="M 260 220 l 70 -60 60 30 90 -90" fill="none" stroke="#e0864a" stroke-width="10" stroke-linecap="round"/>'
    + "".join(f'<rect x="{262+i*60}" y="{230-h}" width="30" height="{h}" fill="#9fb3c2" opacity=".6"/>' for i, h in enumerate([40, 70, 60, 110, 140]))
    + person(150, 460, 1.0, skin=1, hair=1, top="#2f4a5e", arm="wave", hairstyle="short")
    + person(300, 560, 0.9, skin=0, hair=2, top="#7a8f9c", seated=True, arm="forward", hairstyle="long", face_left=True)
    + person(470, 560, 0.9, skin=2, hair=3, top="#c8794a", seated=True, arm="forward", hairstyle="short", face_left=True)
    + person(640, 560, 0.9, skin=3, hair=4, top="#5d7a8c", seated=True, arm="forward", hairstyle="bald", face_left=True))
# 7. 握手(契約・パートナー)
acc["handshake"] = svg('<rect width="800" height="600" fill="#f2ece4"/><circle cx="400" cy="300" r="230" fill="#e8dccd"/>'
    + person(300, 560, 1.4, skin=1, hair=1, top="#2f4a5e", arm="forward", hairstyle="short")
    + person(520, 560, 1.4, skin=3, hair=4, top="#8a6a4a", arm="reach", hairstyle="bald", face_left=True))

con = {}
SKY = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd7ea"/><stop offset="1" stop-color="#eef4f7"/></linearGradient></defs><rect width="800" height="600" fill="url(#sky)"/>'


def crane(x, base, h=420):
    lat = "".join(f'<path d="M {x} {base-i*30} L {x+30} {base-(i+1)*30} M {x+30} {base-i*30} L {x} {base-(i+1)*30}" stroke="#e0a000" stroke-width="3"/>' for i in range(int(h // 30)))
    return (f'<rect x="{x}" y="{base-h}" width="30" height="{h}" fill="none" stroke="#f5b301" stroke-width="6"/>{lat}'
            f'<rect x="{x-140}" y="{base-h-14}" width="420" height="16" fill="#f5b301"/>'
            f'<rect x="{x-140}" y="{base-h+2}" width="60" height="40" fill="#555"/>'
            f'<rect x="{x+8}" y="{base-h-60}" width="14" height="46" fill="#f5b301"/><path d="M {x+15} {base-h-60} L {x-130} {base-h-14} M {x+15} {base-h-60} L {x+270} {base-h-14}" stroke="#888" stroke-width="3"/>'
            f'<line x1="{x+220}" y1="{base-h+2}" x2="{x+220}" y2="{base-h+150}" stroke="#555" stroke-width="3"/>'
            f'<rect x="{x+180}" y="{base-h+150}" width="80" height="20" fill="#9a6b3f"/>')


# 1. ビルの建設現場(クレーン)
con["site"] = svg(SKY + crane(470, 520)
    + '<g>' + "".join(f'<rect x="120" y="{520-(i+1)*60}" width="300" height="8" fill="#8f9aa3"/>' for i in range(5))
    + "".join(f'<rect x="{120+c*96}" y="220" width="12" height="300" fill="#7c8790"/>' for c in range(4)) + '</g>'
    + '<rect x="120" y="230" width="300" height="290" fill="none" stroke="#5f6b74" stroke-width="2" stroke-dasharray="6 8"/>'
    + '<rect y="520" width="800" height="80" fill="#b89a74"/>'
    + "".join(f'<path d="M {x} 520 l 14 -40 l 14 40 z" fill="#ff6a1a"/><rect x="{x+4}" y="500" width="20" height="6" fill="#fff"/>' for x in (60, 660, 720)))
# 2. 作業員(ヘルメット)
con["worker"] = svg('<rect width="800" height="600" fill="#f4efe6"/><circle cx="400" cy="270" r="210" fill="#f7d77a"/>'
    + person(400, 700, 2.0, skin=1, hair=1, top="#3d5a73", bottom="#2a333a", arm="down", hairstyle="short") + helmet(400, 700, 2.0)
    + '<path d="M 340 412 h 120" stroke="#cfd8df" stroke-width="10" opacity=".9"/>')
# 3. 木造住宅の骨組み
con["frame"] = svg(SKY + '<rect y="500" width="800" height="100" fill="#c9a77e"/>'
    + '<g stroke="#c8915a" stroke-width="14" stroke-linecap="square" fill="none">'
      '<path d="M 180 500 V 300 H 620 V 500 M 180 400 H 620 M 290 300 V 500 M 400 300 V 500 M 510 300 V 500"/>'
      '<path d="M 150 310 L 400 150 L 650 310 M 400 150 V 300 M 270 230 V 300 M 530 230 V 300"/></g>'
    + person(110, 500, 0.9, skin=2, hair=2, top="#3d5a73", arm="wave", hairstyle="short") + helmet(110, 500, 0.9, "#ffffff")
    + person(700, 500, 0.9, skin=0, hair=1, top="#5a6f80", arm="hold", hairstyle="short", face_left=True) + helmet(700, 500, 0.9))
# 4. 図面を見ながら打ち合わせ
con["blueprint"] = svg('<rect width="800" height="600" fill="#e9eef1"/>' + table(170, 500, 460, 110, "#8a6a4a")
    + '<rect x="210" y="372" width="380" height="20" fill="#2f5d8a"/>'
    + '<path d="M 230 380 h 120 M 380 380 h 80 M 490 380 h 80" stroke="#cfe3ef" stroke-width="3"/>'
    + person(170, 500, 1.0, skin=1, hair=1, top="#3d5a73", arm="forward", hairstyle="short") + helmet(170, 500, 1.0)
    + person(400, 390, 0.9, skin=0, hair=2, top="#e6e1d8", arm="hold", hairstyle="long")
    + person(630, 500, 1.0, skin=3, hair=4, top="#6d7f8c", arm="reach", hairstyle="bald", face_left=True) + helmet(630, 500, 1.0, "#ffffff")
    + '<rect x="560" y="140" width="150" height="190" rx="6" fill="#2f5d8a"/>'
    + '<path d="M 580 300 V 190 l 55 -30 55 30 V 300 Z" fill="none" stroke="#cfe3ef" stroke-width="3"/><path d="M 615 300 v -50 h 40 v 50" fill="none" stroke="#cfe3ef" stroke-width="3"/>')
# 5. 完成した住宅
con["house"] = svg('<rect width="800" height="600" fill="#f6e9d6"/><circle cx="620" cy="140" r="70" fill="#ffd27a"/>'
    + '<rect y="470" width="800" height="130" fill="#a7c08a"/><rect x="330" y="470" width="140" height="130" fill="#d9c7ae"/>'
    + '<rect x="200" y="260" width="400" height="210" fill="#fbf7f0"/><path d="M 170 270 L 400 120 L 630 270 Z" fill="#5b4636"/>'
    + '<rect x="250" y="310" width="90" height="70" fill="#a9cde0"/><rect x="460" y="310" width="90" height="70" fill="#a9cde0"/>'
    + '<path d="M 295 310 v 70 M 505 310 v 70" stroke="#fbf7f0" stroke-width="6"/>'
    + '<rect x="370" y="360" width="60" height="110" fill="#8a5a3a"/>' + plant(150, 470, 1.0) + plant(660, 470, 1.1))
# 6. リフォーム(室内)
con["renovation"] = svg('<rect width="800" height="600" fill="#f1ebe2"/><rect y="450" width="800" height="150" fill="#cfae86"/>'
    + "".join(f'<rect x="{i*80}" y="450" width="78" height="150" fill="{"#c8a47a" if i % 2 else "#d6b68e"}"/>' for i in range(10))
    + '<rect x="80" y="110" width="250" height="280" fill="#e6dccd"/><rect x="330" y="110" width="40" height="280" fill="#fff" opacity=".6"/>'
    + window(470, 120, 220, 200, sky="#cfe4ef")
    + '<rect x="240" y="250" width="14" height="200" fill="#8a6a4a" transform="rotate(12 247 350)"/><rect x="300" y="250" width="14" height="200" fill="#8a6a4a" transform="rotate(-12 307 350)"/>'
    + '<rect x="230" y="300" width="90" height="10" fill="#8a6a4a"/><rect x="225" y="360" width="100" height="10" fill="#8a6a4a"/>'
    + person(450, 480, 1.05, skin=1, hair=1, top="#3d5a73", arm="up", hairstyle="short") + helmet(450, 480, 1.05, "#ffffff")
    + '<rect x="380" y="140" width="70" height="20" rx="4" fill="#ff6a1a"/>')
# 7. 道路・土木
con["civil"] = svg(SKY + '<path d="M 0 380 Q 200 330 400 360 T 800 340 V 600 H 0 Z" fill="#b9c99a"/>'
    + '<path d="M 300 600 L 380 360 H 420 L 520 600 Z" fill="#555c62"/><path d="M 400 380 V 600" stroke="#fff" stroke-width="6" stroke-dasharray="26 22"/>'
    + '<g transform="translate(560,470)"><rect x="0" y="-60" width="150" height="60" rx="8" fill="#f5b301"/><rect x="90" y="-110" width="60" height="54" rx="6" fill="#f5b301"/>'
      '<rect x="100" y="-100" width="40" height="30" fill="#cfe3ef"/><circle cx="30" cy="10" r="24" fill="#333"/><circle cx="120" cy="10" r="24" fill="#333"/>'
      '<path d="M 0 -40 L -70 -110 L -110 -60" fill="none" stroke="#e0a000" stroke-width="14" stroke-linejoin="round"/><path d="M -120 -70 h 40 l -10 30 h -26 z" fill="#555"/></g>'
    + "".join(f'<path d="M {x} 600 l 14 -40 l 14 40 z" fill="#ff6a1a"/>' for x in (240, 270, 540)))
# 8. チーム
con["team"] = svg('<rect width="800" height="600" fill="#eef1f3"/><circle cx="400" cy="300" r="250" fill="#f7d77a" opacity=".6"/>'
    + "".join(person(x, 560, sc, skin=sk, hair=hr, top=tp, arm=ar, hairstyle=hs) + helmet(x, 560, sc, hc)
              for x, sc, sk, hr, tp, ar, hs, hc in [
                  (180, 1.0, 2, 3, "#3d5a73", "down", "short", "#f5b301"), (300, 1.05, 0, 0, "#5a6f80", "wave", "bun", "#ffffff"),
                  (420, 1.1, 1, 2, "#2f4050", "up", "short", "#f5b301"), (540, 1.05, 3, 1, "#3d5a73", "down", "long", "#ff6a1a"),
                  (650, 1.0, 1, 4, "#6d7f8c", "wave", "bald", "#f5b301")]))

for folder, scenes in (("accounting", acc), ("construction", con)):
    out = ROOT / folder
    out.mkdir(parents=True, exist_ok=True)
    for name, data in scenes.items():
        (out / f"{name}.svg").write_text(data, encoding="utf-8")
        print("wrote", folder, name)


# ===== 寒色系への色の置き換え =====
# 建設工事は全案クール系、訪問看護は B・E 案だけクール系(若者向け)にするため、色を置き換えた版を作る。
# 肌・髪の色は置き換えない。
import re


def recolor(data, table):
    t = {k.lower(): v for k, v in table.items()}
    return re.sub(r"#[0-9a-fA-F]{6}", lambda m: t.get(m.group(0).lower(), m.group(0)), data)


CON_COOL = {
    "#f5b301": "#e8eef4", "#e0a000": "#5b7c99", "#ff6a1a": "#38bdf8", "#f7d77a": "#cfe3f3",
    "#c8915a": "#8aa4bc", "#f6e9d6": "#eaf0f5", "#f4efe6": "#eef2f6", "#f1ebe2": "#edf1f5", "#ffd27a": "#e6f1fa",
    "#c9a77e": "#a9b6c2", "#b89a74": "#9aa8b5", "#cfae86": "#c2ccd5", "#c8a47a": "#b8c3cd", "#d6b68e": "#cbd4dc",
    "#a7c08a": "#9cc3b5", "#b9c99a": "#a9c9c0", "#9a6b3f": "#6b7c8c", "#8a6a4a": "#5d6d7c", "#5b4636": "#3d4f60",
    "#8a5a3a": "#4a5d70", "#d9c7ae": "#cdd6de", "#fbf7f0": "#f7fafc", "#e6dccd": "#dde5ec", "#e6e1d8": "#e3e9ee",
    "#c9774a": "#7f97ab", "#b5a04a": "#7fb0a0", "#9a8a3a": "#5f9484", "#8a7a30": "#4f8070",
}
NURSE_COOL = {
    "#4a3026": "#26323d", "#d9643a": "#2b7a9e", "#e8915c": "#4fb3bf", "#b5562f": "#2c5d7c", "#8a3f22": "#1f4257",
    "#c8603a": "#3a6f94", "#d9743f": "#4a8fb8", "#6b4a3a": "#3a4652", "#fff8ee": "#f5f9fc", "#fff3e0": "#eef6fb",
    "#ffd27a": "#bfe3f0", "#e2c3a8": "#c3d2dd", "#d9a77c": "#a9bccb", "#ffc46b": "#8fd3e0", "#f6b37a": "#8cc8e0",
    "#fff3d6": "#eef8fb", "#ffe2b8": "#d6ecf7", "#3a2218": "#1c2a36", "#2e1a12": "#15202a", "#ffe2c4": "#dcecf5",
    "#e9c39f": "#c7d6e1", "#b8794e": "#7f93a3", "#b8775a": "#5f7f99", "#c98b6b": "#7fa0b8", "#d9b48a": "#b9c7d2",
    "#ffe7cc": "#e3f1f8", "#fbe7d3": "#e8f1f7", "#f3d9bd": "#dde8f0", "#c9a07a": "#9fb2c2", "#fff0d6": "#eaf5f9",
    "#fff0d0": "#e9f6f4", "#ffe8d0": "#e6f0f7", "#ffe1c2": "#dcebf6", "#ffe1bd": "#d8eaf6", "#ffe0a0": "#c9ecef",
    "#ffd6ad": "#cfe3f2", "#ffd0a3": "#c5def0", "#fdecd9": "#eaf2f8", "#fdebd8": "#e9f1f7", "#fde6d2": "#e6eff6",
    "#fde4cc": "#e3eef6", "#fde3df": "#e6ecf7", "#fbe3cc": "#e2edf5", "#fbe2cf": "#e3edf5", "#f6c0b4": "#c8d6ef",
    "#f6a26b": "#7fb8dc", "#f5c093": "#b4cfe2", "#f2cfa2": "#c4d8e4", "#e6bf98": "#b8cbd9", "#e3b994": "#b3c8d8",
    "#4a2a1e": "#1c2c3c", "#5a3426": "#2a3a4a", "#c9774a": "#7f97ab",
}

for f in (ROOT / "construction").glob("*.svg"):
    f.write_text(recolor(f.read_text(encoding="utf-8"), CON_COOL), encoding="utf-8")
cool = ROOT / "nursing-cool"
cool.mkdir(exist_ok=True)
for f in (ROOT / "nursing").glob("*.svg"):
    (cool / f.name).write_text(recolor(f.read_text(encoding="utf-8"), NURSE_COOL), encoding="utf-8")
print("wrote cool versions")
