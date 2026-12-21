"""写実寄りの人物イラスト（SVG）を作る。訪問看護 F〜J 案で使う。

- 出力: public/images/nursing-real/*.svg
- 人物はすべて架空。実在の人物・写真は使っていない
- 肌・髪・服にグラデーションの陰影、目に虹彩とハイライト、背景はぼかして写真の被写界深度に寄せる
"""
import os
import sys

sys.dont_write_bytecode = True
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images", "nursing-real")

_uid = [0]


def uid(p):
    _uid[0] += 1
    return f"{p}{_uid[0]}"


def mix(a, b, t):
    a = a.lstrip("#"); b = b.lstrip("#")
    ca = [int(a[i:i + 2], 16) for i in (0, 2, 4)]
    cb = [int(b[i:i + 2], 16) for i in (0, 2, 4)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(ca, cb))


SKIN = {
    "light": "#f2cfb3",
    "fair": "#eac0a0",
    "tan": "#d8a47f",
    "deep": "#b57b57",
}


class Person:
    """胸から上の人物。座標は頭の中心 (cx, cy)、s は頭の幅の倍率。"""

    def __init__(self, cx, cy, s=1.0, skin="fair", hair="#2b1d16", style="bob", gender="f",
                 age=30, top="#5a8fb0", top_kind="scrub", tilt=0, look=0, smile=0.6,
                 glasses=False, stethoscope=False, badge=True, gray=0.0, flip=False):
        self.__dict__.update(locals())
        del self.__dict__["self"]

    def svg(self, defs):
        cx, cy, s = self.cx, self.cy, self.s
        sk = SKIN[self.skin]
        sk_hi = mix(sk, "#fff4ea", 0.35)
        sk_lo = mix(sk, "#7a4630", 0.35)
        hair = mix(self.hair, "#d9d4cf", self.gray)
        hair_hi = mix(hair, "#ffffff", 0.28)
        hair_lo = mix(hair, "#000000", 0.35)
        top = self.top
        top_hi = mix(top, "#ffffff", 0.22)
        top_lo = mix(top, "#000000", 0.32)

        g_face, g_neck, g_hair, g_top, g_iris, g_lip, g_cheek = (uid(x) for x in ["face", "neck", "hair", "top", "iris", "lip", "cheek"])
        defs.append(f'''
<radialGradient id="{g_face}" cx="42%" cy="38%" r="68%"><stop offset="0" stop-color="{sk_hi}"/><stop offset=".62" stop-color="{sk}"/><stop offset="1" stop-color="{sk_lo}"/></radialGradient>
<linearGradient id="{g_neck}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sk_lo}"/><stop offset=".55" stop-color="{sk}"/></linearGradient>
<linearGradient id="{g_hair}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{hair_hi}"/><stop offset=".45" stop-color="{hair}"/><stop offset="1" stop-color="{hair_lo}"/></linearGradient>
<linearGradient id="{g_top}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{top_hi}"/><stop offset=".6" stop-color="{top}"/><stop offset="1" stop-color="{top_lo}"/></linearGradient>
<radialGradient id="{g_iris}" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#1a110c"/><stop offset=".45" stop-color="#3b2618"/><stop offset=".85" stop-color="#6b4a32"/><stop offset="1" stop-color="#2a1a10"/></radialGradient>
<linearGradient id="{g_lip}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{mix(sk_lo, '#b5524a', .55)}"/><stop offset="1" stop-color="{mix(sk, '#c9675c', .5)}"/></linearGradient>
<radialGradient id="{g_cheek}"><stop offset="0" stop-color="#e8857a" stop-opacity=".32"/><stop offset="1" stop-color="#e8857a" stop-opacity="0"/></radialGradient>''')

        o = []
        tr = f'translate({cx} {cy}) scale({-s if self.flip else s} {s}) rotate({self.tilt})'
        o.append(f'<g transform="{tr}">')
        # 胴体（肩・服）。首が長く見えないよう少し上げる
        o.append('<g transform="translate(0 -24)">')
        sh = 1.08 if self.gender == "m" else 1.0
        o.append(f'<path d="M{-150*sh} 330 C{-148*sh} 230 {-110*sh} 182 -40 165 L40 165 C{110*sh} 182 {148*sh} 230 {150*sh} 330 Z" fill="url(#{g_top})"/>')
        # 服のしわ・陰
        o.append(f'<path d="M-98 330 C-92 270 -86 236 -70 205" stroke="{top_lo}" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>')
        o.append(f'<path d="M100 330 C96 280 90 245 76 210" stroke="{top_lo}" stroke-width="6" fill="none" opacity=".3" stroke-linecap="round"/>')
        # 首
        # 襟
        if self.top_kind == "scrub":
            o.append(f'<path d="M-44 166 L0 222 L44 166 L36 162 L0 206 L-36 162 Z" fill="{top_lo}" opacity=".55"/>')
            o.append(f'<path d="M-40 166 L0 214 L40 166 C20 176 -20 176 -40 166 Z" fill="{mix(sk, sk_lo, .4)}"/>')
        elif self.top_kind == "polo":
            o.append(f'<path d="M-46 160 L-10 186 L-28 214 L-56 176 Z" fill="{top_hi}"/><path d="M46 160 L10 186 L28 214 L56 176 Z" fill="{top_hi}"/>')
            o.append(f'<path d="M-10 186 L0 230 L10 186 Z" fill="{top_lo}" opacity=".6"/>')
        elif self.top_kind == "cardigan":
            o.append(f'<path d="M-44 164 C-20 178 20 178 44 164 L30 330 L-30 330 Z" fill="#f4efe8"/>')
            o.append(f'<path d="M-44 164 L-18 330" stroke="{top_lo}" stroke-width="5" opacity=".5"/><path d="M44 164 L18 330" stroke="{top_lo}" stroke-width="5" opacity=".5"/>')
        # 聴診器（胴体の座標）
        if self.stethoscope:
            o.append('<path d="M-58 168 C-70 230 -40 270 -6 276 C20 280 44 262 56 228 C62 206 60 186 52 168" stroke="#2d3238" stroke-width="7" fill="none" stroke-linecap="round"/>')
            o.append('<circle cx="-6" cy="280" r="13" fill="#c9ced4" stroke="#7d848c" stroke-width="3"/><circle cx="-6" cy="280" r="6" fill="#9aa1a9"/>')
        # 名札
        if self.badge:
            o.append(f'<rect x="56" y="236" width="44" height="30" rx="4" fill="#fbfbf8" stroke="{top_lo}" stroke-width="1.5" transform="rotate(-4 78 251)"/>')
            o.append('<rect x="62" y="244" width="30" height="4" rx="2" fill="#9aa3ab" transform="rotate(-4 78 251)"/><rect x="62" y="252" width="20" height="3" rx="1.5" fill="#c2c8ce" transform="rotate(-4 78 251)"/>')
        o.append('</g>')
        # 首（胴体の上に重ね、襟ぐりの位置で終える）
        o.append(f'<path d="M-34 88 C-34 118 -36 132 -40 146 C-20 156 20 156 40 146 C36 132 34 118 34 88 Z" fill="url(#{g_neck})"/>')
        o.append(f'<path d="M-40 146 C-20 156 20 156 40 146 C30 150 -30 150 -40 146 Z" fill="{sk_lo}" opacity=".4"/>')
        # 後ろ髪
        style = self.style
        if style in ("long", "bob", "tied"):
            depth = {"long": 210, "bob": 120, "tied": 60}[style]
            o.append(f'<path d="M-82 -20 C-100 40 -100 {depth-30} -80 {depth} C-70 {depth+6} -62 {depth-6} -58 {depth-24} C-54 {depth-60} -50 40 -40 0 L40 0 C50 40 54 {depth-60} 58 {depth-24} C62 {depth-6} 70 {depth+6} 80 {depth} C100 {depth-30} 100 40 82 -20 Z" fill="{hair_lo}"/>')
        # 耳
        for sx in (-1, 1):
            o.append(f'<path d="M{sx*70} 4 C{sx*90} -6 {sx*94} 34 {sx*72} 44 Z" fill="{sk}"/><path d="M{sx*74} 12 C{sx*84} 10 {sx*84} 30 {sx*74} 34" stroke="{sk_lo}" stroke-width="2.5" fill="none" opacity=".6"/>')
        # 顔の輪郭（あご）
        jaw = 112 if self.gender == "m" else 104
        o.append(f'<path d="M-72 -10 C-74 40 -60 {jaw-24} -30 {jaw-6} C-14 {jaw+4} 14 {jaw+4} 30 {jaw-6} C60 {jaw-24} 74 40 72 -10 C72 -70 40 -100 0 -100 C-40 -100 -72 -70 -72 -10 Z" fill="url(#{g_face})"/>')
        # あご下の影
        o.append(f'<path d="M-30 {jaw-6} C-14 {jaw+4} 14 {jaw+4} 30 {jaw-6} C20 {jaw+14} -20 {jaw+14} -30 {jaw-6} Z" fill="{sk_lo}" opacity=".35"/>')
        # 目のくぼみ・鼻筋の柔らかい陰
        fb = uid("soft")
        defs.append(f'<filter id="{fb}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>')
        o.append(f'<g filter="url(#{fb})" opacity=".28"><ellipse cx="-30" cy="2" rx="22" ry="12" fill="{sk_lo}"/><ellipse cx="30" cy="2" rx="22" ry="12" fill="{sk_lo}"/><path d="M-10 0 C-12 20 -14 36 -16 44 L-8 44 C-6 30 -6 14 -4 0 Z" fill="{sk_lo}"/><ellipse cx="-64" cy="30" rx="10" ry="40" fill="{sk_lo}"/><ellipse cx="0" cy="-60" rx="50" ry="18" fill="{sk_lo}" opacity=".6"/></g>')
        o.append(f'<g filter="url(#{fb})" opacity=".35"><ellipse cx="22" cy="-52" rx="26" ry="12" fill="{sk_hi}"/><ellipse cx="44" cy="30" rx="14" ry="10" fill="{sk_hi}"/><ellipse cx="4" cy="86" rx="12" ry="6" fill="{sk_hi}"/></g>')
        # 頬
        o.append(f'<ellipse cx="-40" cy="40" rx="22" ry="14" fill="url(#{g_cheek})"/><ellipse cx="40" cy="40" rx="22" ry="14" fill="url(#{g_cheek})"/>')
        # 目
        lx = self.look * 3
        for sx in (-1, 1):
            ex = sx * 30
            o.append(f'<path d="M{ex-17} 8 C{ex-8} -3 {ex+8} -3 {ex+17} 8 C{ex+8} 14 {ex-8} 14 {ex-17} 8 Z" fill="#fbf7f2"/>')
            o.append(f'<clipPath id="eye{_uid[0]}{sx+1}"><path d="M{ex-17} 8 C{ex-8} -3 {ex+8} -3 {ex+17} 8 C{ex+8} 14 {ex-8} 14 {ex-17} 8 Z"/></clipPath>')
            o.append(f'<g clip-path="url(#eye{_uid[0]}{sx+1})"><circle cx="{ex+lx}" cy="6" r="8.5" fill="url(#{g_iris})"/><circle cx="{ex+lx}" cy="6" r="3.6" fill="#0b0705"/><circle cx="{ex+lx+3}" cy="3" r="2.3" fill="#fff" opacity=".95"/><circle cx="{ex+lx-2.5}" cy="9" r="1" fill="#fff" opacity=".6"/>'
                     f'<path d="M{ex-20} 0 C{ex-8} -6 {ex+8} -6 {ex+20} 0 L{ex+20} 5 C{ex+8} 0 {ex-8} 0 {ex-20} 5 Z" fill="{sk_lo}" opacity=".35"/></g>')
            # まつげ・上まぶた
            o.append(f'<path d="M{ex-18} 8 C{ex-9} -4 {ex+9} -4 {ex+18} 7" stroke="#2a1b14" stroke-width="{3 if self.gender == "f" else 2.2}" fill="none" stroke-linecap="round"/>')
            o.append(f'<path d="M{ex-15} -6 C{ex-6} -12 {ex+6} -12 {ex+15} -5" stroke="{sk_lo}" stroke-width="1.6" fill="none" opacity=".5"/>')
            # 眉
            bw = 3.8 if self.gender == "m" else 3
            o.append(f'<path d="M{ex-20} -20 C{ex-8} {-28 + (2 if sx > 0 else 0)} {ex+8} -28 {ex+20} -21" stroke="{hair_lo}" stroke-width="{bw}" fill="none" stroke-linecap="round" opacity=".85"/>')
            # 年齢のしわ
            if self.age >= 50:
                o.append(f'<path d="M{ex+sx*20} 10 l{sx*7} 5 M{ex+sx*19} 14 l{sx*6} 7" stroke="{sk_lo}" stroke-width="1.4" opacity=".5"/>')
                o.append(f'<path d="M{ex-12} 17 C{ex-4} 21 {ex+4} 21 {ex+12} 17" stroke="{sk_lo}" stroke-width="1.4" fill="none" opacity=".45"/>')
        # 鼻
        o.append(f'<path d="M-4 14 C-6 30 -12 40 -12 46 C-8 52 8 52 12 46" stroke="{sk_lo}" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>')
        o.append(f'<path d="M6 16 C9 30 14 38 14 44" stroke="{sk_hi}" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>')
        o.append(f'<ellipse cx="-7" cy="48" rx="4" ry="2.4" fill="{sk_lo}" opacity=".55"/><ellipse cx="7" cy="48" rx="4" ry="2.4" fill="{sk_lo}" opacity=".55"/>')
        # 口
        sm = self.smile
        if sm > 0.7:
            o.append(f'<path d="M-22 66 C-10 {80+sm*6} 10 {80+sm*6} 22 66 C10 72 -10 72 -22 66 Z" fill="#7a2f2a"/>')
            o.append(f'<path d="M-18 67 C-8 72 8 72 18 67 L16 71 C6 75 -6 75 -16 71 Z" fill="#fbf7f2"/>')
            o.append(f'<path d="M-24 65 C-12 62 12 62 24 65" stroke="url(#{g_lip})" stroke-width="4" fill="none" stroke-linecap="round"/>')
        else:
            o.append(f'<path d="M-20 66 C-8 {68+sm*8} 8 {68+sm*8} 20 66 C8 {74+sm*8} -8 {74+sm*8} -20 66 Z" fill="url(#{g_lip})"/>')
            o.append(f'<path d="M-20 66 C-8 {68+sm*8} 8 {68+sm*8} 20 66" stroke="{mix(sk_lo, "#5a2420", .5)}" stroke-width="1.6" fill="none" opacity=".7"/>')
        o.append(f'<path d="M-24 64 l-4 -3 M24 64 l4 -3" stroke="{sk_lo}" stroke-width="1.6" opacity="{.25 + sm*.3}"/>')
        if self.age >= 50:
            o.append(f'<path d="M-36 46 C-40 60 -34 72 -28 76 M36 46 C40 60 34 72 28 76" stroke="{sk_lo}" stroke-width="1.6" fill="none" opacity=".4"/>')
        # 前髪・髪
        front_d = ""
        if style in ("bob", "long"):
            dl = 118 if style == "bob" else 200
            front_d = (f"M-86 {dl} C-96 60 -102 -40 -82 -80 C-62 -118 62 -118 82 -80 C102 -40 96 60 86 {dl} C80 {dl-6} 74 {dl-30} 72 60 "
                       f"C72 0 66 -34 58 -50 C34 -34 -6 -42 -34 -64 C-52 -44 -68 -10 -72 60 C-74 {dl-30} -80 {dl-6} -86 {dl} Z")
            o.append(f'<path d="{front_d}" fill="url(#{g_hair})"/>')
        elif style == "short_m":
            front_d = "M-76 -6 C-84 -70 -44 -116 4 -112 C52 -110 84 -76 76 -6 C70 -34 60 -52 44 -62 C20 -50 -20 -56 -46 -66 C-62 -54 -70 -34 -76 -6 Z"
            o.append(f'<path d="{front_d}" fill="url(#{g_hair})"/>')
        elif style == "buzz_m":
            o.append(f'<path d="M-74 -12 C-78 -76 -38 -108 2 -106 C44 -104 80 -74 74 -12 C66 -46 46 -72 2 -74 C-42 -72 -66 -46 -74 -12 Z" fill="url(#{g_hair})" opacity=".92"/>')
        elif style == "gray_short":
            front_d = "M-78 4 C-90 -66 -50 -112 0 -110 C52 -112 92 -66 78 4 C74 -22 66 -44 54 -54 C30 -38 -6 -52 -28 -62 C-50 -52 -68 -30 -78 4 Z"
            o.append(f'<path d="{front_d}" fill="url(#{g_hair})"/>')
            o.append(f'<path d="M-60 -40 C-40 -70 10 -86 50 -60" stroke="{hair_hi}" stroke-width="5" fill="none" opacity=".6"/>')
        else:
            front_d = "M-82 10 C-92 -66 -52 -116 0 -114 C54 -116 94 -66 82 10 C78 -20 70 -40 60 -52 C34 -36 -6 -44 -34 -66 C-46 -46 -64 -26 -82 10 Z"
            o.append(f'<path d="{front_d}" fill="url(#{g_hair})"/>')
            if style == "tied":
                o.append(f'<ellipse cx="66" cy="-70" rx="26" ry="24" fill="url(#{g_hair})"/><path d="M50 -84 C64 -96 84 -86 86 -70" stroke="{hair_hi}" stroke-width="4" fill="none" opacity=".6"/>')
        # 髪の毛の流れ（前髪の形で切り抜いた細い線で質感を出す）
        import random
        rnd = random.Random(hash((self.cx, self.cy, style)) & 0xffff)
        if style not in ("buzz_m",) and front_d:
            cp = uid("hc")
            o.append(f'<clipPath id="{cp}"><path d="{front_d}"/></clipPath><g clip-path="url(#{cp})">')
            for i in range(34):
                a = rnd.uniform(-80, 80); b = -112 + abs(a) * .3
                ln = rnd.uniform(40, 120)
                col = hair_hi if i % 3 else hair_lo
                o.append(f'<path d="M{a:.1f} {b:.1f} q{a*.15:.1f} {ln*.5:.1f} {a*.3:.1f} {ln:.1f}" stroke="{col}" stroke-width="{rnd.uniform(.8, 2):.1f}" fill="none" opacity=".4" stroke-linecap="round"/>')
            o.append('</g>')
        # 髪のつや（筋）
        for i, (a, b) in enumerate([]):
            o.append(f'<path d="M{a} {b} C{a+10} {b+20} {a+16} {b+34} {a+14} {b+52}" stroke="{hair_hi}" stroke-width="2.2" fill="none" opacity=".45" stroke-linecap="round"/>')
        if self.glasses:
            o.append('<g fill="none" stroke="#3b3430" stroke-width="3.2"><rect x="-52" y="-6" width="40" height="28" rx="9"/><rect x="12" y="-6" width="40" height="28" rx="9"/><path d="M-12 4 C-4 -1 4 -1 12 4 M-52 4 L-72 0 M52 4 L72 0"/></g>')
            o.append('<path d="M-46 -2 l12 12 M18 -2 l12 12" stroke="#fff" stroke-width="2.5" opacity=".45"/>')
        o.append('</g>')
        return "\n".join(o)


def room(defs, w, h, wall="#efe5d8", floor="#c9a985", window=True, plant=True, light="#fff6e6", blur=7, extra=""):
    """ぼかした室内の背景（写真の被写界深度のように）。"""
    f, gw, gl = uid("bl"), uid("wall"), uid("light")
    defs.append(f'<filter id="{f}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="{blur}"/></filter>')
    defs.append(f'<linearGradient id="{gw}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{mix(wall, "#ffffff", .25)}"/><stop offset="1" stop-color="{mix(wall, "#000000", .08)}"/></linearGradient>')
    defs.append(f'<radialGradient id="{gl}" cx="20%" cy="15%" r="70%"><stop offset="0" stop-color="{light}" stop-opacity=".9"/><stop offset="1" stop-color="{light}" stop-opacity="0"/></radialGradient>')
    o = [f'<rect width="{w}" height="{h}" fill="url(#{gw})"/>', f'<g filter="url(#{f})">']
    if window:
        o.append(f'<rect x="{w*.06}" y="{h*.08}" width="{w*.26}" height="{h*.5}" fill="#fdfcf7"/><rect x="{w*.06}" y="{h*.08}" width="{w*.26}" height="{h*.5}" fill="none" stroke="{mix(wall, "#6b5a48", .4)}" stroke-width="10"/><path d="M{w*.19} {h*.08} V{h*.58} M{w*.06} {h*.33} H{w*.32}" stroke="{mix(wall, "#6b5a48", .4)}" stroke-width="8"/>')
        o.append(f'<rect x="{w*.03}" y="{h*.05}" width="{w*.06}" height="{h*.6}" fill="{mix(wall, "#d9c3a5", .6)}"/>')
    if plant:
        px, py = w * .86, h * .5
        o.append(f'<path d="M{px-30} {py+40} L{px+30} {py+40} L{px+22} {py+110} L{px-22} {py+110} Z" fill="#c98f62"/>')
        for i, (dx, dy, r) in enumerate([(-30, 0, 40), (20, -20, 46), (0, -60, 40), (40, 20, 34), (-40, -40, 30)]):
            o.append(f'<ellipse cx="{px+dx}" cy="{py+dy}" rx="{r}" ry="{r*.7}" fill="{["#6f8f5e", "#557a4b", "#7fa06c", "#4e6e45", "#8aab74"][i]}"/>')
    o.append(f'<rect x="0" y="{h*.74}" width="{w}" height="{h*.26}" fill="{floor}"/>')
    o.append(extra)
    o.append('</g>')
    o.append(f'<rect width="{w}" height="{h}" fill="url(#{gl})"/>')
    return "\n".join(o)


def grain(defs, w, h, op=0.06):
    f = uid("grain")
    defs.append(f'<filter id="{f}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 1 0"/></filter>')
    v = uid("vig")
    defs.append(f'<radialGradient id="{v}" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>')
    return f'<rect width="{w}" height="{h}" filter="url(#{f})" opacity="{op}"/><rect width="{w}" height="{h}" fill="url(#{v})"/>'


def doc(w, h, parts, defs, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">'
            f'<title>{title}（架空の人物・イラスト）</title><defs>{"".join(defs)}</defs>{"".join(parts)}</svg>')


def portrait(name, title, person_kwargs, bg="#e9e2d8", bg2="#cfc4b4", w=800, h=1000):
    defs = []
    g = uid("pbg")
    defs.append(f'<radialGradient id="{g}" cx="35%" cy="30%" r="85%"><stop offset="0" stop-color="{bg}"/><stop offset="1" stop-color="{bg2}"/></radialGradient>')
    sh = uid("sh")
    defs.append(f'<filter id="{sh}"><feGaussianBlur stdDeviation="22"/></filter>')
    parts = [f'<rect width="{w}" height="{h}" fill="url(#{g})"/>',
             f'<ellipse cx="{w/2+40}" cy="{h*.62}" rx="260" ry="320" fill="#000" opacity=".12" filter="url(#{sh})"/>']
    p = Person(w / 2, h * .46, s=2.15, **person_kwargs)
    parts.append(p.svg(defs))
    parts.append(grain(defs, w, h, .05))
    return name, doc(w, h, parts, defs, title)


def scene(name, title, people, w=1600, h=1000, **room_kw):
    defs = []
    parts = [room(defs, w, h, **room_kw)]
    furniture = room_kw.pop("front", "") if False else ""
    for p in people:
        if isinstance(p, str):
            parts.append(p)
        else:
            parts.append(p.svg(defs))
    parts.append(grain(defs, w, h, .05))
    return name, doc(w, h, parts, defs, title)


def table(w, y, color="#a8784f"):
    return (f'<path d="M0 {y} H{w} V{y+260} H0 Z" fill="{color}"/>'
            f'<path d="M0 {y} H{w} V{y+14} H0 Z" fill="{mix(color, "#ffffff", .25)}"/>'
            f'<ellipse cx="{w*.62}" cy="{y+40}" rx="70" ry="16" fill="#000" opacity=".12"/>'
            f'<path d="M{w*.58} {y-60} h84 v52 c0 18 -84 18 -84 0 Z" fill="#f7f3ec"/><path d="M{w*.58+84} {y-48} c26 0 26 30 0 30" stroke="#f7f3ec" stroke-width="8" fill="none"/>'
            f'<rect x="{w*.3}" y="{y-8}" width="180" height="12" rx="3" fill="#f6f6f2" transform="rotate(-3 {w*.3} {y})"/>')


def build():
    os.makedirs(OUT, exist_ok=True)
    files = []
    files.append(portrait("staff-nurse1", "訪問看護師（30代・女性）", dict(skin="fair", hair="#3a2418", style="tied", gender="f", age=32, top="#4f86a6", stethoscope=True, smile=.8, look=-.3),
                          "#e8eef1", "#bfccd4"))
    files.append(portrait("staff-nurse2", "訪問看護師（30代・男性）", dict(skin="tan", hair="#1c1410", style="short_m", gender="m", age=35, top="#3f7f74", stethoscope=True, smile=.75, look=.2),
                          "#eaeee8", "#c3cdbf"))
    files.append(portrait("staff-pt", "理学療法士（40代・女性）", dict(skin="light", hair="#4a3020", style="bob", gender="f", age=42, top="#2f5d8a", top_kind="polo", smile=.85, glasses=True),
                          "#eef0ec", "#c9cfc4"))
    files.append(portrait("staff-manager", "管理者・看護師（50代・女性）", dict(skin="fair", hair="#3a2a22", style="bob", gender="f", age=54, top="#7a6a90", stethoscope=False, smile=.7, gray=.35, look=.3),
                          "#f1ebe4", "#d5c6b6"))
    files.append(portrait("client-grandma", "ご利用者（80代・女性）", dict(skin="light", hair="#9b948c", style="gray_short", gender="f", age=84, top="#b58c7a", top_kind="cardigan", badge=False, smile=.9, gray=.75),
                          "#f3ece2", "#d8c8b3"))
    files.append(portrait("client-grandpa", "ご利用者（80代・男性）", dict(skin="fair", hair="#8c867f", style="buzz_m", gender="m", age=82, top="#6d7b6a", top_kind="cardigan", badge=False, smile=.65, gray=.8, glasses=True),
                          "#efe9df", "#cfc3b0"))

    # 訪問の場面：看護師とご利用者が向き合う
    files.append(scene("scene-visit", "ご自宅で血圧を測る看護師とご利用者", [
        Person(1060, 390, s=1.55, skin="light", hair="#9b948c", style="gray_short", age=84, top="#b58c7a", top_kind="cardigan", badge=False, smile=.85, gray=.75, look=-1, flip=True),
        Person(520, 430, s=1.6, skin="fair", hair="#3a2418", style="tied", age=32, top="#4f86a6", stethoscope=True, smile=.75, look=1, tilt=4),
        table(1600, 760),
    ], wall="#efe3d2", floor="#bf9a76"))
    # 相談の場面：看護師とご家族
    files.append(scene("scene-consult", "ご家族と今後のケアを相談する看護師", [
        Person(400, 400, s=1.45, skin="tan", hair="#2b1d16", style="long", age=46, top="#c9a27a", top_kind="cardigan", badge=False, smile=.55, look=1),
        Person(1180, 410, s=1.5, skin="fair", hair="#3a2a22", style="bob", age=54, top="#7a6a90", smile=.7, gray=.35, look=-1, glasses=False),
        table(1600, 740, "#8f6a4c"),
    ], wall="#e9e4dc", floor="#a98a6c", plant=True))
    # リハビリの場面
    files.append(scene("scene-rehab", "ご自宅でリハビリを手伝う理学療法士", [
        Person(1050, 360, s=1.55, skin="fair", hair="#8c867f", style="buzz_m", gender="m", age=82, top="#6d7b6a", top_kind="cardigan", badge=False, smile=.6, gray=.8, look=-1, glasses=True),
        Person(560, 400, s=1.6, skin="light", hair="#4a3020", style="bob", age=42, top="#2f5d8a", top_kind="polo", smile=.85, look=1, glasses=True),
        table(1600, 790, "#b89a78"),
    ], wall="#eef0ea", floor="#b7a58d", window=True))
    # チーム
    files.append(scene("scene-team", "訪問看護ステーションのスタッフ", [
        Person(330, 420, s=1.3, skin="light", hair="#4a3020", style="bob", age=42, top="#2f5d8a", top_kind="polo", smile=.85, glasses=True, look=.4),
        Person(1270, 420, s=1.3, skin="tan", hair="#1c1410", style="short_m", gender="m", age=35, top="#3f7f74", stethoscope=True, smile=.8, look=-.4),
        Person(800, 380, s=1.38, skin="fair", hair="#3a2418", style="tied", age=32, top="#4f86a6", stethoscope=True, smile=.85),
        table(1600, 820, "#d9dfe2"),
    ], wall="#e6edf0", floor="#a9b6bc", plant=True, light="#f2fbff"))

    for name, svg in files:
        with open(os.path.join(OUT, f"{name}.svg"), "w", encoding="utf-8") as fh:
            fh.write(svg)
    print("wrote", len(files), "files to", os.path.normpath(OUT))


if __name__ == "__main__":
    build()
