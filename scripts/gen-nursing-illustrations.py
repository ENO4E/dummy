#!/usr/bin/env python3
"""訪問看護デモ用の暖色系イラスト(SVG)を生成して public/images/nursing/ に書き出す。

写真が用意できるまでの仮の画像。人物・家具などの部品を組み合わせて場面を描く。
実行: python3 scripts/gen-nursing-illustrations.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "nursing"
W, H = 800, 600

# 暖色のパレット
SKIN = ["#f6c9a8", "#eab48f", "#d99a72", "#f3d2b8"]
HAIR = ["#3b2418", "#5a3a24", "#2a1a12", "#8a5a3a", "#d8d2cc", "#b9b2ab"]
SCRUB = "#d9643a"      # 看護師の制服(テラコッタ)
SCRUB2 = "#e8915c"     # リハビリ職の制服(オレンジ)
INK = "#4a3026"


def person(x, y, s=1.0, skin=0, hair=0, top=SCRUB, bottom="#6b4a3a", seated=False,
           arm="down", hairstyle="short", cap=False, smile=True, face_left=False):
    """足元が (x, y) の人物。s は大きさ。arm: down / up / forward / wave"""
    sk, hr = SKIN[skin], HAIR[hair]
    g = [f'<g transform="translate({x},{y}) scale({s})">']
    if seated:
        # 座った脚(太もも水平・すね垂直)
        d = -1 if face_left else 1
        g.append(f'<path d="M -22 -70 h {44} v 0 l {d*40} 0 v 70 h -18 v -52 h -66 z" fill="{bottom}"/>')
        g.append(f'<rect x="{d*40 - (18 if d > 0 else 0) - 4}" y="-6" width="26" height="8" rx="4" fill="{INK}"/>')
        body_y = -70
    else:
        g.append(f'<rect x="-20" y="-80" width="17" height="80" rx="8" fill="{bottom}"/>')
        g.append(f'<rect x="3" y="-80" width="17" height="80" rx="8" fill="{bottom}"/>')
        g.append(f'<ellipse cx="-12" cy="-2" rx="13" ry="6" fill="{INK}"/>')
        g.append(f'<ellipse cx="12" cy="-2" rx="13" ry="6" fill="{INK}"/>')
        body_y = -76
    # 胴体
    g.append(f'<path d="M -30 {body_y} Q -32 {body_y-60} -18 {body_y-80} H 18 Q 32 {body_y-60} 30 {body_y} Z" fill="{top}"/>')
    # 襟
    g.append(f'<path d="M -10 {body_y-80} L 0 {body_y-66} L 10 {body_y-80}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>')
    # 腕
    sy = body_y - 70
    arms = {
        "down": [(-26, sy, -34, sy + 62), (26, sy, 34, sy + 62)],
        "up": [(-26, sy, -50, sy - 50), (26, sy, 50, sy - 50)],
        "forward": [(-26, sy, -8, sy + 46), (26, sy, 62, sy + 34)],
        "wave": [(-26, sy, -34, sy + 62), (26, sy, 56, sy - 46)],
        "hold": [(-26, sy, 4, sy + 40), (26, sy, 8, sy + 40)],
        "reach": [(-26, sy, -70, sy + 26), (26, sy, 34, sy + 62)],
    }[arm]
    for x1, y1, x2, y2 in arms:
        g.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{top}" stroke-width="16" stroke-linecap="round"/>')
        g.append(f'<circle cx="{x2}" cy="{y2}" r="8" fill="{sk}"/>')
    # 首と頭
    hy = body_y - 112
    g.append(f'<rect x="-7" y="{body_y-90}" width="14" height="14" fill="{sk}"/>')
    g.append(f'<circle cx="0" cy="{hy}" r="27" fill="{sk}"/>')
    # 髪
    if hairstyle == "short":
        g.append(f'<path d="M -28 {hy+2} Q -30 {hy-34} 0 {hy-30} Q 30 {hy-34} 28 {hy+2} Q 20 {hy-14} 0 {hy-14} Q -20 {hy-14} -28 {hy+2} Z" fill="{hr}"/>')
    elif hairstyle == "bun":
        g.append(f'<circle cx="0" cy="{hy-32}" r="12" fill="{hr}"/>')
        g.append(f'<path d="M -28 {hy+4} Q -30 {hy-34} 0 {hy-30} Q 30 {hy-34} 28 {hy+4} Q 22 {hy-12} 0 {hy-16} Q -22 {hy-12} -28 {hy+4} Z" fill="{hr}"/>')
    elif hairstyle == "long":
        g.append(f'<path d="M -30 {hy+30} Q -36 {hy-36} 0 {hy-31} Q 36 {hy-36} 30 {hy+30} L 22 {hy+30} Q 24 {hy-10} 0 {hy-14} Q -24 {hy-10} -22 {hy+30} Z" fill="{hr}"/>')
    elif hairstyle == "bald":
        g.append(f'<path d="M -27 {hy} Q -28 {hy-12} -20 {hy-16}" fill="none" stroke="{hr}" stroke-width="7" stroke-linecap="round"/>')
        g.append(f'<path d="M 27 {hy} Q 28 {hy-12} 20 {hy-16}" fill="none" stroke="{hr}" stroke-width="7" stroke-linecap="round"/>')
    elif hairstyle == "kid":
        g.append(f'<path d="M -27 {hy} Q -26 {hy-32} 0 {hy-29} Q 26 {hy-32} 27 {hy} Q 10 {hy-18} -6 {hy-14} Q -18 {hy-12} -27 {hy} Z" fill="{hr}"/>')
    if cap:
        g.append(f'<path d="M -20 {hy-24} Q 0 {hy-40} 20 {hy-24} L 16 {hy-16} H -16 Z" fill="#fff"/>')
        g.append(f'<path d="M -3 {hy-26} h 6 M 0 {hy-29} v 6" stroke="{SCRUB}" stroke-width="2.5"/>')
    # 顔
    ex = -4 if face_left else 4
    g.append(f'<circle cx="{-9+ex}" cy="{hy+2}" r="2.6" fill="{INK}"/><circle cx="{9+ex}" cy="{hy+2}" r="2.6" fill="{INK}"/>')
    if smile:
        g.append(f'<path d="M {-7+ex} {hy+11} Q {ex} {hy+17} {7+ex} {hy+11}" fill="none" stroke="{INK}" stroke-width="2.4" stroke-linecap="round"/>')
    g.append(f'<circle cx="{-16+ex}" cy="{hy+10}" r="4" fill="#f08a6a" opacity=".35"/><circle cx="{16+ex}" cy="{hy+10}" r="4" fill="#f08a6a" opacity=".35"/>')
    g.append("</g>")
    return "".join(g)


def plant(x, y, s=1.0):
    return (f'<g transform="translate({x},{y}) scale({s})">'
            f'<path d="M -22 0 L -18 -40 H 18 L 22 0 Z" fill="#c9774a"/>'
            f'<path d="M 0 -40 C -40 -70 -30 -120 -6 -130 C -10 -100 0 -70 0 -40" fill="#9a8a3a"/>'
            f'<path d="M 0 -40 C 40 -70 36 -110 14 -124 C 14 -96 6 -70 0 -40" fill="#b5a04a"/>'
            f'<path d="M 0 -40 C -6 -80 4 -110 0 -150 C 12 -110 10 -80 0 -40" fill="#8a7a30"/>'
            "</g>")


def window(x, y, w, h, sky="#ffe2b8", night=False):
    sky = "#f6a26b" if night else sky
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="#fff8ee"/>'
            f'<rect x="{x+10}" y="{y+10}" width="{w-20}" height="{h-20}" rx="4" fill="{sky}"/>'
            f'<circle cx="{x+w*0.7}" cy="{y+h*0.4}" r="{min(w,h)*0.13}" fill="#fff3d6" opacity=".9"/>'
            f'<line x1="{x+w/2}" y1="{y+10}" x2="{x+w/2}" y2="{y+h-10}" stroke="#fff8ee" stroke-width="8"/>'
            f'<line x1="{x+10}" y1="{y+h/2}" x2="{x+w-10}" y2="{y+h/2}" stroke="#fff8ee" stroke-width="8"/>')


def room(wall="#fbe7d3", floor="#e9c39f"):
    return (f'<rect width="{W}" height="{H}" fill="{wall}"/>'
            f'<rect y="440" width="{W}" height="160" fill="{floor}"/>'
            f'<rect y="436" width="{W}" height="10" fill="#d9a77c"/>')


def sofa(x, y, w=300, color="#c98b6b"):
    return (f'<rect x="{x}" y="{y-120}" width="{w}" height="80" rx="24" fill="{color}"/>'
            f'<rect x="{x-20}" y="{y-70}" width="{w+40}" height="60" rx="20" fill="{color}"/>'
            f'<rect x="{x-30}" y="{y-100}" width="40" height="90" rx="18" fill="#b8775a"/>'
            f'<rect x="{x+w-10}" y="{y-100}" width="40" height="90" rx="18" fill="#b8775a"/>'
            f'<rect x="{x}" y="{y-10}" width="12" height="14" fill="#8a5a3a"/><rect x="{x+w-12}" y="{y-10}" width="12" height="14" fill="#8a5a3a"/>')


def table(x, y, w=240, h=90, color="#b8794e"):
    return (f'<rect x="{x}" y="{y-h}" width="{w}" height="16" rx="6" fill="{color}"/>'
            f'<rect x="{x+16}" y="{y-h+16}" width="12" height="{h-16}" fill="#8a5a3a"/>'
            f'<rect x="{x+w-28}" y="{y-h+16}" width="12" height="{h-16}" fill="#8a5a3a"/>')


def cup(x, y, c="#fff"):
    return (f'<path d="M {x-12} {y-22} h 24 l -3 22 h -18 z" fill="{c}"/>'
            f'<path d="M {x+12} {y-16} q 10 2 0 12" fill="none" stroke="{c}" stroke-width="4"/>'
            f'<path d="M {x-4} {y-30} q 4 -6 0 -12 M {x+4} {y-30} q 4 -6 0 -12" stroke="#e2c3a8" stroke-width="3" fill="none" stroke-linecap="round"/>')


def heart(x, y, s=1.0, c="#f08a6a"):
    return (f'<path transform="translate({x},{y}) scale({s})" d="M 0 10 C -24 -6 -14 -26 0 -14 C 14 -26 24 -6 0 10 Z" fill="{c}"/>')


def svg(body, bg=None):
    bgrect = f'<rect width="{W}" height="{H}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
            f'{bgrect}{body}</svg>\n')


scenes = {}

# 1. ご自宅での訪問(血圧を測る)
scenes["visit"] = svg(
    room() + window(90, 120, 200, 200) + plant(700, 440, 1.1) + sofa(360, 440, 260)
    + person(470, 440, 1.05, skin=3, hair=4, top="#a8c0a0", bottom="#7a6a5a", seated=True, arm="reach", hairstyle="bald", face_left=True)
    + person(330, 470, 1.1, skin=0, hair=0, cap=True, arm="forward", hairstyle="bun")
    + '<rect x="372" y="300" width="30" height="20" rx="4" fill="#6a8aa0"/>'
    + '<path d="M 390 310 q 20 30 -6 52" fill="none" stroke="#4a3026" stroke-width="3"/>'
    + heart(600, 200, 1.2) + heart(640, 160, 0.8, "#f6b37a"))

# 2. 自転車で訪問へ
scenes["bicycle"] = svg(
    '<rect width="800" height="600" fill="#ffe1bd"/>'
    '<circle cx="640" cy="150" r="70" fill="#ffc46b"/>'
    '<path d="M 0 360 L 80 300 L 140 330 L 200 260 L 280 310 L 360 250 L 460 320 L 540 270 L 640 330 L 720 280 L 800 320 V 460 H 0 Z" fill="#f5c093"/>'
    + "".join(f'<g transform="translate({hx},{350})"><rect x="0" y="-90" width="110" height="100" fill="{hc}"/><path d="M -12 -86 L 55 -150 L 122 -86 Z" fill="{rc}"/><rect x="40" y="-40" width="30" height="50" fill="#fff3e0"/><rect x="12" y="-74" width="24" height="22" fill="#fff3e0"/><rect x="74" y="-74" width="24" height="22" fill="#fff3e0"/></g>'
              for hx, hc, rc in [(40, "#f3d9bd", "#c8603a"), (230, "#fbe7d3", "#b5562f"), (560, "#f3d9bd", "#d9743f")])
    + '<rect y="460" width="800" height="140" fill="#d9a77c"/><rect y="500" width="800" height="8" fill="#fff3e0" opacity=".7"/>'
    + '<g transform="translate(400,520)">'
      '<circle cx="-80" cy="0" r="48" fill="none" stroke="#4a3026" stroke-width="8"/>'
      '<circle cx="80" cy="0" r="48" fill="none" stroke="#4a3026" stroke-width="8"/>'
      '<path d="M -80 0 L -20 -70 L 50 -70 L 80 0 M -20 -70 L 0 0 L 50 -70 M 50 -70 L 40 -100 H 64" fill="none" stroke="#d9643a" stroke-width="9" stroke-linejoin="round"/>'
      '<rect x="-48" y="-84" width="44" height="12" rx="6" fill="#4a3026"/>'
      '<rect x="-150" y="-80" width="56" height="40" rx="8" fill="#b5562f"/></g>'
    + person(378, 512, 1.0, skin=1, hair=1, arm="forward", hairstyle="short", seated=True)
)

# 3. ご家族と談笑
scenes["family"] = svg(
    room("#fde4cc") + window(560, 90, 180, 180) + table(230, 470, 340, 100)
    + cup(300, 372) + cup(400, 372, "#ffe2c4") + cup(500, 372)
    + person(190, 470, 1.0, skin=3, hair=5, top="#e8b04a", bottom="#7a6a5a", seated=True, arm="forward", hairstyle="bun")
    + person(620, 470, 1.0, skin=2, hair=2, top="#a8c0a0", bottom="#5a4a3a", seated=True, arm="forward", hairstyle="short", face_left=True)
    + person(400, 360, 0.9, skin=0, hair=0, cap=True, arm="hold", hairstyle="bun")
    + heart(400, 110, 1.4))

# 4. リハビリ(手すりで歩く練習)
scenes["rehab"] = svg(
    room("#fbe2cf") + window(80, 110, 170, 200)
    + '<rect x="250" y="300" width="420" height="12" rx="6" fill="#8a5a3a"/>'
    + '<rect x="270" y="300" width="10" height="140" fill="#8a5a3a"/><rect x="640" y="300" width="10" height="140" fill="#8a5a3a"/>'
    + person(430, 470, 1.05, skin=3, hair=4, top="#d9b48a", bottom="#7a6a5a", arm="reach", hairstyle="bald")
    + person(540, 470, 1.05, skin=1, hair=1, top=SCRUB2, arm="reach", hairstyle="short", face_left=True)
    + plant(720, 440, 1.0) + heart(250, 190, 1.0, "#f6b37a"))

# 5. 朝のミーティング
scenes["meeting"] = svg(
    room("#fdebd8", "#e3b994")
    + '<rect x="250" y="70" width="300" height="170" rx="10" fill="#fff"/><rect x="240" y="60" width="320" height="190" rx="12" fill="none" stroke="#c9a07a" stroke-width="10"/>'
    + '<path d="M 280 110 h 160 M 280 140 h 220 M 280 170 h 120" stroke="#e8915c" stroke-width="8" stroke-linecap="round"/>'
    + '<circle cx="510" cy="200" r="18" fill="#f6b37a"/>'
    + table(170, 500, 460, 120)
    + person(150, 500, 0.95, skin=0, hair=0, seated=True, arm="forward", hairstyle="bun", cap=True)
    + person(650, 500, 0.95, skin=2, hair=3, top=SCRUB2, seated=True, arm="forward", hairstyle="short", face_left=True)
    + person(330, 400, 0.85, skin=1, hair=1, arm="hold", hairstyle="long")
    + person(470, 400, 0.85, skin=3, hair=2, top="#b5562f", arm="wave", hairstyle="short")
    + cup(250, 380) + cup(560, 380))

# 6. スタッフの集合写真
scenes["team"] = svg(
    '<rect width="800" height="600" fill="#ffe8d0"/>'
    '<circle cx="400" cy="300" r="260" fill="#ffd6ad"/>'
    + person(180, 560, 1.0, skin=2, hair=3, top=SCRUB2, arm="down", hairstyle="short")
    + person(300, 560, 1.05, skin=0, hair=0, arm="wave", hairstyle="bun", cap=True)
    + person(420, 560, 1.1, skin=1, hair=2, top="#b5562f", arm="up", hairstyle="short")
    + person(540, 560, 1.05, skin=3, hair=1, arm="down", hairstyle="long")
    + person(650, 560, 1.0, skin=1, hair=0, top="#e8b04a", arm="wave", hairstyle="bun")
    + heart(120, 140, 1.2) + heart(690, 120, 1.0, "#f6b37a") + heart(400, 70, 0.9))

# 7. 訪問カバンの中身
scenes["bag"] = svg(
    '<rect width="800" height="600" fill="#fbe3cc"/>'
    '<rect x="220" y="230" width="360" height="250" rx="40" fill="#b5562f"/>'
    '<path d="M 320 230 v -50 q 0 -30 30 -30 h 100 q 30 0 30 30 v 50" fill="none" stroke="#8a3f22" stroke-width="18"/>'
    '<rect x="220" y="300" width="360" height="20" fill="#8a3f22"/><rect x="380" y="290" width="40" height="40" rx="6" fill="#f6b37a"/>'
    '<path d="M 395 300 h 10 v 8 h 8 v 10 h -8 v 8 h -10 v -8 h -8 v -10 h 8 z" fill="#fff"/>'
    # 聴診器
    '<path d="M 120 470 q -40 -120 20 -160 M 200 470 q 40 -120 -20 -160" fill="none" stroke="#4a3026" stroke-width="8" stroke-linecap="round"/>'
    '<path d="M 160 470 v 40 q 0 40 40 40" fill="none" stroke="#4a3026" stroke-width="8"/><circle cx="210" cy="550" r="18" fill="#c9a07a" stroke="#4a3026" stroke-width="6"/>'
    # タブレット
    '<rect x="600" y="340" width="130" height="180" rx="16" fill="#4a3026"/><rect x="612" y="354" width="106" height="150" rx="6" fill="#ffe7cc"/>'
    '<path d="M 626 380 h 70 M 626 400 h 50 M 626 420 h 64" stroke="#e8915c" stroke-width="6" stroke-linecap="round"/>'
    # 体温計・ばんそうこう
    '<rect x="460" y="500" width="120" height="18" rx="9" fill="#fff" transform="rotate(-12 520 509)"/>'
    '<rect x="270" y="500" width="90" height="34" rx="17" fill="#f6c9a8" transform="rotate(10 315 517)"/>'
    + heart(640, 200, 1.3))

# 8. お子さんとのケア
scenes["child"] = svg(
    room("#fff0d6", "#f2cfa2") + window(560, 90, 170, 170)
    + '<rect x="120" y="470" width="560" height="40" rx="20" fill="#f6b37a" opacity=".6"/>'
    + person(330, 480, 1.05, skin=0, hair=0, cap=True, arm="forward", hairstyle="bun")
    + person(470, 480, 0.65, skin=3, hair=1, top="#ffc46b", bottom="#e8915c", arm="up", hairstyle="kid", face_left=True)
    + '<rect x="560" y="420" width="50" height="50" rx="8" fill="#e8915c"/><rect x="580" y="380" width="40" height="40" rx="8" fill="#ffc46b"/>'
    + '<circle cx="200" cy="450" r="26" fill="#d9643a"/><path d="M 176 450 h 48 M 200 426 v 48" stroke="#fff" stroke-width="4" opacity=".6"/>'
    + '<path d="M 170 120 l 12 24 26 4 -19 18 5 26 -24 -12 -24 12 5 -26 -19 -18 26 -4 z" fill="#ffc46b"/>' + heart(420, 160, 1.1))

# 9. タブレットで記録
scenes["tablet"] = svg(
    room("#fde6d2") + window(500, 100, 220, 200) + plant(90, 440, 1.0)
    + table(380, 470, 260, 90)
    + person(300, 470, 1.15, skin=1, hair=0, cap=True, arm="hold", hairstyle="bun")
    + '<rect x="282" y="290" width="70" height="92" rx="10" fill="#4a3026" transform="rotate(-8 317 336)"/>'
    + '<rect x="290" y="298" width="54" height="76" rx="4" fill="#ffe7cc" transform="rotate(-8 317 336)"/>'
    + cup(470, 380) + heart(620, 360, 0.9, "#f6b37a"))

# 10. 夕暮れの訪問(後ろ姿・歩く)
scenes["evening"] = svg(
    '<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a1e"/><stop offset=".55" stop-color="#c8603a"/><stop offset="1" stop-color="#f6a26b"/></linearGradient></defs>'
    '<rect width="800" height="600" fill="url(#dusk)"/>'
    '<circle cx="400" cy="380" r="90" fill="#ffc46b" opacity=".9"/>'
    + "".join(f'<g transform="translate({hx},460)"><rect x="0" y="-{hh}" width="{hw}" height="{hh}" fill="#3a2218"/><path d="M -10 -{hh-4} L {hw/2} -{hh+50} L {hw+10} -{hh-4} Z" fill="#2e1a12"/>'
              + "".join(f'<rect x="{wx}" y="-{hh-26}" width="20" height="20" fill="#ffd27a"/>' for wx in range(14, int(hw) - 20, 34)) + "</g>"
              for hx, hw, hh in [(20, 140, 130), (190, 110, 100), (520, 120, 120), (660, 130, 150)])
    + '<rect y="460" width="800" height="140" fill="#2e1a12"/><path d="M 340 600 L 390 460 H 410 L 460 600 Z" fill="#5a3426" opacity=".8"/>'
    + person(400, 540, 0.9, skin=1, hair=0, top="#b5562f", bottom="#3a2218", arm="down", hairstyle="bun", smile=False))

# 11. 休憩スペース
scenes["lounge"] = svg(
    room("#fdecd9", "#e6bf98") + window(470, 90, 260, 210) + plant(110, 440, 1.2)
    + sofa(200, 460, 220, "#e8915c")
    + person(260, 460, 0.95, skin=0, hair=1, top=SCRUB, seated=True, arm="hold", hairstyle="long")
    + person(380, 460, 0.95, skin=2, hair=2, top=SCRUB2, seated=True, arm="forward", hairstyle="short", face_left=True)
    + table(500, 500, 180, 70) + cup(560, 424) + cup(620, 424, "#ffe2c4")
    + '<circle cx="600" cy="170" r="0"/>' + heart(330, 170, 1.0))

# 12〜14. スタッフのポートレート
for i, (sk, hr, hs, top) in enumerate([(0, 0, "bun", SCRUB), (2, 3, "short", SCRUB2), (1, 1, "long", SCRUB)], 1):
    scenes[f"portrait{i}"] = svg(
        f'<rect width="800" height="600" fill="{["#ffe1c2", "#fde3df", "#fff0d0"][i-1]}"/>'
        f'<circle cx="400" cy="260" r="200" fill="{["#ffd0a3", "#f6c0b4", "#ffe0a0"][i-1]}"/>'
        + person(400, 700, 2.0, skin=sk, hair=hr, top=top, arm="down", hairstyle=hs, cap=(i != 2))
        + heart(620, 120, 1.2, "#f08a6a"))

OUT.mkdir(parents=True, exist_ok=True)
for name, data in scenes.items():
    (OUT / f"{name}.svg").write_text(data, encoding="utf-8")
    print("wrote", name)
