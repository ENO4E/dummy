import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import s from "./h.module.css";
import Paint from "./Paint";
import { station } from "../_shared/data";

// H案（Watercolor）の部品。水彩のにじみ・筆の線・紙の質感を CSS と SVG だけで描く

const enc = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// 紙の繊維のようなざらつき（.site の背景に重ねる）
export const paperTexture = enc(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.33 0 0 0 0 0.22 0 0 0 0.09 0'/></filter><rect width='240' height='240' filter='url(#p)'/></svg>",
);

// 写真の縁を、水彩で塗ったようなにじんだ形に切り抜くマスク
export function paintMask(seed = 1): CSSProperties {
  const m = enc(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' preserveAspectRatio='none'><filter id='f' x='-20%' y='-20%' width='140%' height='140%'><feTurbulence type='fractalNoise' baseFrequency='0.022' numOctaves='4' seed='${seed}' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='70' xChannelSelector='R' yChannelSelector='G'/><feGaussianBlur stdDeviation='2.2'/></filter><rect x='38' y='38' width='324' height='324' rx='40' fill='white' filter='url(#f)'/></svg>`,
  );
  // 大きさ（mask-size）は CSS 側で動かす（にじみが広がる演出）
  return { WebkitMaskImage: m, maskImage: m };
}

// レイアウトに一度だけ置く、にじみ・かすれ用の SVG フィルター
export function Filters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="hBleed" x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="42" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="hRough" x="-5%" y="-50%" width="110%" height="200%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

// 水彩のにじみ（ふちに色がたまる、絵の具の溜まりのような円）
export function Wash({ color, className = "", style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`${s.wash} ${className}`}
      aria-hidden="true"
      style={{
        background: `radial-gradient(closest-side, color-mix(in srgb, ${color} 55%, transparent) 0%, color-mix(in srgb, ${color} 38%, transparent) 72%, color-mix(in srgb, ${color} 70%, transparent) 90%, transparent 100%)`,
        filter: "url(#hBleed)",
        ...style,
      }}
    />
  );
}

// 筆で引いた線。画面に入ると左から引かれる（親の Paint の data-on で始まる）
export function Brush({ className = "", color = "var(--terra)" }: { className?: string; color?: string }) {
  return (
    <svg className={`${s.brush} ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" style={{ filter: "url(#hRough)" }}>
      <path d="M4 15 C 50 6, 95 20, 150 12 S 250 6, 296 13" pathLength={1} stroke={color} />
      <path d="M30 18 C 80 13, 140 20, 200 15 S 260 14, 280 17" pathLength={1} stroke={color} className={s.brushThin} />
    </svg>
  );
}

// にじみながら現れる手書きの見出し
export function Title({
  en,
  children,
  color = "var(--peach)",
  center = false,
  id,
}: {
  en: string;
  children: ReactNode;
  color?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <Paint className={`${s.title} ${center ? s.titleCenter : ""}`}>
      <Wash color={color} className={s.titleWash} />
      <span className={s.titleEn}>{en}</span>
      <h2 className={s.titleText} id={id}>{children}</h2>
      <Brush className={s.titleBrush} />
    </Paint>
  );
}

// 水彩で塗ったように縁がにじむ写真（写実寄りのイラスト）
export function PaintedImg({
  src,
  alt,
  seed = 1,
  className = "",
  pos = "50% 40%",
  tint = "var(--peach)",
}: {
  src: string;
  alt: string;
  seed?: number;
  className?: string;
  pos?: string;
  tint?: string;
}) {
  return (
    <Paint as="figure" className={`${s.painted} ${className}`}>
      <Wash color={tint} className={s.paintedWash} />
      <span className={s.paintedClip} style={paintMask(seed)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ objectPosition: pos }} loading="lazy" />
      </span>
    </Paint>
  );
}

// ふわふわ落ちてくる花びら（ヒーローの飾り）
export function Petals({ count = 9 }: { count?: number }) {
  return (
    <div className={s.petals} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 8) % 100}%`,
            animationDelay: `${-i * 2.3}s`,
            animationDuration: `${14 + (i % 4) * 3}s`,
            background: ["#f2b896", "#e7a3a6", "#e9c06e", "#a9c4a3"][i % 4],
          }}
        />
      ))}
    </div>
  );
}

// ゆっくり流れる手書きの帯
export function Ribbon({ words }: { words: string[] }) {
  return (
    <div className={s.ribbon} aria-hidden="true">
      <div className={s.ribbonTrack}>
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}<i>✿</i></span>
        ))}
      </div>
    </div>
  );
}

// 下層ページの頭：にじむ見出しと水彩の写真
export function PageHero({
  crumb,
  en,
  title,
  lead,
  img,
  alt,
  color = "var(--peach)",
  seed = 3,
}: {
  crumb: string;
  en: string;
  title: string[];
  lead: string;
  img: string;
  alt: string;
  color?: string;
  seed?: number;
}) {
  return (
    <section className={s.pageHero}>
      <Wash color={color} className={`${s.heroWash} ${s.hw1}`} />
      <Wash color="var(--sage)" className={`${s.heroWash} ${s.hw3}`} />
      <div className={s.pageHeroText}>
        <p className={s.crumb}><Link href="/hp/nursing/h/">タックス</Link>　›　{crumb}</p>
        <p className={s.heroEn}>{en}</p>
        <h1 className={s.heroTitle}>
          {title.map((t, i) => (
            <span key={t} className={s.inkLine} style={{ animationDelay: `${300 + i * 380}ms` }}>{t}</span>
          ))}
        </h1>
        <p className={s.heroLead}>{lead}</p>
      </div>
      <PaintedImg src={img} alt={alt} seed={seed} className={s.pageHeroImg} tint={color} pos="50% 45%" />
    </section>
  );
}

// ページの終わりのご相談の案内
export function Contact() {
  return (
    <Paint as="section" className={s.contact}>
      <Wash color="var(--peach)" className={`${s.contactWash} ${s.cw1}`} />
      <Wash color="var(--sage)" className={`${s.contactWash} ${s.cw2}`} />
      <Wash color="var(--ochre)" className={`${s.contactWash} ${s.cw3}`} />
      <div className={s.contactBody} id="contact">
        <p className={s.titleEn}>Contact</p>
        <h2 className={s.contactTitle}>まずは、お話を<br />聞かせてください。</h2>
        <p>ご本人・ご家族・ケアマネジャーさん、どなたからのご相談も歓迎です。<br />「まだ使うか決めていない」という段階でも大丈夫です。</p>
        <p className={s.contactTel}>
          <small>お電話でのご相談</small>
          {station.tel}
        </p>
        <p className={s.contactNote}>{station.hours}　※デモ用の架空の番号です</p>
      </div>
    </Paint>
  );
}
