import s from "./g.module.css";

// 写実寄りのイラストを、角の丸い枠で切り抜く
export function Photo({ src, alt, className = "", pos = "50% 30%" }: { src: string; alt: string; className?: string; pos?: string }) {
  return (
    <figure className={`${s.photo} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/nursing-real/${src}.svg`} alt={`${alt}（イメージ・架空の人物）`} style={{ objectPosition: pos }} loading="lazy" />
    </figure>
  );
}

// ステッカー風の吹き出し（ふわふわ浮かぶ）
export function Bubble({ children, className = "", tone = "white", tail = "left" }: { children: React.ReactNode; className?: string; tone?: "white" | "mint" | "lav" | "sky"; tail?: "left" | "right" }) {
  return <span className={`${s.bubble} ${s[`bubble_${tone}`]} ${tail === "right" ? s.bubbleR : ""} ${className}`}>{children}</span>;
}

// 背景をゆっくり流れる、ぼかした色のかたまり
export function Orbs() {
  return (
    <div className={s.orbs} aria-hidden="true">
      <span className={s.orb1} />
      <span className={s.orb2} />
      <span className={s.orb3} />
    </div>
  );
}

// ステッカーの帯（流れる）
export function StickerBelt({ words }: { words: string[] }) {
  const list = [...words, ...words];
  return (
    <div className={s.belt} aria-hidden="true">
      <div className={s.beltTrack}>
        {list.map((w, i) => (
          <span key={i} className={s.beltItem}>{w}</span>
        ))}
      </div>
    </div>
  );
}

export type IconName = "drop" | "walk" | "heart" | "star" | "phone" | "home" | "chat" | "clock";

// まるっこいアイコン（塗りつぶし）
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const p: Record<IconName, React.ReactNode> = {
    drop: <path d="M24 5c9 12 14 19 14 26a14 14 0 0 1-28 0c0-7 5-14 14-26Z" />,
    walk: <><circle cx="27" cy="9" r="5" /><path d="M22 17h7l5 9 6 1v5l-9-1-2-3-2 7 5 6v9h-5v-7l-5-5-2 6-9 6-3-4 8-6 3-14-4 2-2 6h-5l3-9Z" /></>,
    heart: <path d="M24 42S6 31 6 18c0-6 5-10 10-10 4 0 7 2 8 5 1-3 4-5 8-5 5 0 10 4 10 10 0 13-18 24-18 24Z" />,
    star: <path d="m24 5 5.6 12 13 1.6-9.6 9 2.5 13L24 34l-11.5 6.6L15 27.6l-9.6-9 13-1.6Z" />,
    phone: <path d="M14 5h7l4 10-5 4c3 5 6 8 11 11l4-5 10 4v7c0 4-3 7-7 7C20 43 5 28 5 12c0-4 4-7 9-7Z" />,
    home: <path d="M24 5 4 22h6v20h11V31h6v11h11V22h6Z" />,
    chat: <path d="M8 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z" />,
    clock: <><circle cx="24" cy="24" r="19" /><path d="M23 12h3v12l8 5-1.5 2.6L23 26Z" fill="#fff" /></>,
  };
  return (
    <svg className={`${s.icon} ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {p[name]}
    </svg>
  );
}

// ページ下部の問い合わせ
export function Contact({ tel, hours }: { tel: string; hours: string }) {
  return (
    <section id="contact" className={s.contactWrap}>
      <div className={s.contact}>
        <Orbs />
        <Bubble className={s.contactBubble} tone="mint">気軽にどうぞ</Bubble>
        <h2 className={s.contactTitle}>まずは、話してみる？</h2>
        <p className={s.contactLead}>ご本人・ご家族・ケアマネジャーさん、どなたからでもOK。「訪問看護って使えるのかな？」の段階から相談できます。</p>
        <div className={s.contactRow}>
          <a href={`tel:${tel}`} className={s.puffy}>
            <Icon name="phone" />
            {tel}
          </a>
          <a href="#contact" className={`${s.puffy} ${s.puffyWhite}`}>
            <Icon name="chat" />
            チャットで相談（デモ）
          </a>
        </div>
        <p className={s.contactHours}>{hours}</p>
      </div>
    </section>
  );
}
