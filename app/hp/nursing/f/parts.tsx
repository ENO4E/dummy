import s from "./f.module.css";

// 細い線で描いた葉っぱ（ゆっくり揺らす）
export function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 60" aria-hidden="true">
      <path d="M20 58V18" />
      <path d="M20 18C8 16 4 6 6 2c8 0 16 6 14 16Z" />
      <path d="M20 30c10-2 15-10 14-16-8 0-15 6-14 16Z" />
      <path d="M20 42C9 41 4 33 5 28c8 0 15 5 15 14Z" />
    </svg>
  );
}

// 背景に置く、揺れる枝（大小）
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`${s.sprig} ${className}`} viewBox="0 0 80 160" aria-hidden="true">
      <path d="M40 158C40 110 44 60 38 4" />
      <path d="M40 120c-16-2-26-14-24-24 12 0 24 10 24 24Z" />
      <path d="M41 96c16-3 25-15 22-25-12 1-22 11-22 25Z" />
      <path d="M40 70c-14-3-21-13-19-22 11 1 20 9 19 22Z" />
      <path d="M40 46c13-3 19-12 17-20-10 1-17 8-17 20Z" />
      <path d="M39 24c-9-3-13-10-11-16 8 1 12 7 11 16Z" />
    </svg>
  );
}

export type IconName = "drop" | "walk" | "candle" | "sprout" | "phone" | "home" | "clock" | "hand" | "doc" | "chat";

// 細い線のアイコン
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    drop: <><path d="M24 6c8 11 13 18 13 25a13 13 0 0 1-26 0c0-7 5-14 13-25Z" /><path d="M18 32a6 6 0 0 0 6 6" /></>,
    walk: <><circle cx="26" cy="8" r="4" /><path d="M24 14l-5 13 6 6 1 11M19 27l-7 3M25 18l7 7 6-1M20 33l-6 11" /></>,
    candle: <><path d="M17 20h14v22H17z" /><path d="M24 20v-4M24 6c4 4 3 8 0 10-3-2-4-6 0-10Z" /><path d="M12 42h24" /></>,
    sprout: <><path d="M24 42V22" /><path d="M24 26c-10 0-14-8-13-14 9 0 14 6 13 14Z" /><path d="M24 22c0-9 6-14 14-13 0 8-5 13-14 13Z" /><path d="M14 42h20" /></>,
    phone: <><path d="M14 6h8l3 9-5 3c2 5 6 9 11 11l3-5 9 3v8c0 3-2 5-5 5C22 40 8 26 8 11c0-3 3-5 6-5Z" /></>,
    home: <><path d="M6 22 24 8l18 14" /><path d="M11 19v21h26V19" /><path d="M20 40V28h8v12" /></>,
    clock: <><circle cx="24" cy="24" r="17" /><path d="M24 13v11l7 5" /></>,
    hand: <><path d="M8 30h8l8 4h8c2 0 2 3 0 3h-9" /><path d="M16 30l10-5c3-1 5 0 7 2l9 7c1 2-1 4-3 3l-7-4" /><path d="M24 8c3-3 8-1 8 3 0 4-8 9-8 9s-8-5-8-9c0-4 5-6 8-3Z" /></>,
    doc: <><path d="M12 6h17l7 7v29H12z" /><path d="M29 6v7h7M17 22h14M17 28h14M17 34h9" /></>,
    chat: <><path d="M8 10h32v20H22l-8 7v-7H8z" /><path d="M15 20h2M23 20h2M31 20h2" /></>,
  };
  return (
    <svg className={`${s.icon} ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

// 北欧の刺しゅうのような模様の帯（ゆっくり流れる）
export function Pattern() {
  const unit = (
    <svg viewBox="0 0 120 36" className={s.patternUnit} aria-hidden="true">
      <path d="M0 18h12M108 18h12" />
      <path d="M20 30 32 8l12 22Z" />
      <path d="M32 30v-8" />
      <circle cx="60" cy="18" r="6" />
      <path d="M60 4v6M60 26v6M46 18h6M68 18h6" />
      <path d="M76 30 88 8l12 22Z" />
      <path d="M88 30v-8" />
    </svg>
  );
  return (
    <div className={s.pattern} aria-hidden="true">
      <div className={s.patternTrack}>
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i}>{unit}</span>
        ))}
      </div>
    </div>
  );
}

// 写実寄りのイラストを切り抜いて見せる枠
export function Photo({ src, alt, className = "", pos = "50% 30%" }: { src: string; alt: string; className?: string; pos?: string }) {
  return (
    <figure className={`${s.photo} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/nursing-real/${src}.svg`} alt={`${alt}（イメージ・架空の人物）`} style={{ objectPosition: pos }} loading="lazy" />
    </figure>
  );
}

// ページ下部の問い合わせ
export function Contact({ tel, hours }: { tel: string; hours: string }) {
  return (
    <section id="contact" className={s.contact}>
      <Sprig className={s.contactSprig} />
      <p className={s.eyebrow}>Contact</p>
      <h2 className={s.contactTitle}>まずは、お話を聞かせてください。</h2>
      <p className={s.contactLead}>ご本人・ご家族・ケアマネジャーさま、どなたからのご相談も歓迎です。訪問看護が使えるかどうか分からない段階でも大丈夫です。</p>
      <div className={s.contactRow}>
        <a href={`tel:${tel}`} className={s.contactTel}>
          <Icon name="phone" />
          <span>
            <strong>{tel}</strong>
            <small>{hours}</small>
          </span>
        </a>
        <a href="#contact" className={s.btn}>相談の予約をする</a>
      </div>
    </section>
  );
}
