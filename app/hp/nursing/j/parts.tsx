import Link from "next/link";
import s from "./j.module.css";
import Reveal from "../../_shared/Reveal";
import { pages } from "./nav";

// J案の各ページで使う部品（写真の枠・見出し・流れる文字帯・下層ページの見出し・次のページへ・線のアイコン）

// 写実寄りの人物イラスト（すべて架空の人物）。ガラスの縁と、オーロラ色のうっすらした映り込みを重ねる
export function Photo({
  src,
  alt,
  className = "",
  pos = "50% 35%",
  label,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  pos?: string;
  label?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`${s.photo} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/nursing-real/${src}.svg`} alt={`${alt}（イメージ・架空の人物）`} style={{ objectPosition: pos }} loading={eager ? "eager" : "lazy"} />
      <span className={s.photoTint} aria-hidden="true" />
      {label && <figcaption className={s.photoLabel}>{label}</figcaption>}
    </figure>
  );
}

// セクションの見出し：英字の小見出し（発光する点つき）＋日本語の大見出し＋右に「もっと見る」
export function SecHead({ en, jp, lead, href, center = false }: { en: string; jp: React.ReactNode; lead?: React.ReactNode; href?: string; center?: boolean }) {
  return (
    <div className={`${s.secHead} ${center ? s.secHeadCenter : ""}`}>
      <div>
        <Reveal variant="fade">
          <p className={s.eyebrow}><i aria-hidden="true" />{en}</p>
        </Reveal>
        <Reveal variant="up" delay={80}>
          <h2 className={s.secTitle}>{jp}</h2>
        </Reveal>
        {lead && (
          <Reveal variant="up" delay={160}>
            <p className={s.secLead}>{lead}</p>
          </Reveal>
        )}
      </div>
      {href && (
        <Link href={href} className={s.more}>
          <span>View more</span>
          <i aria-hidden="true">→</i>
        </Link>
      )}
    </div>
  );
}

const words = ["HOME NURSING", "訪問看護", "24H / 365D", "医療的ケア", "REHABILITATION", "リハビリ", "END-OF-LIFE CARE", "看取り", "FAMILY SUPPORT", "ご家族の支え"];

// 発光する文字が流れる帯
export function Marquee({ reverse = false, list = words }: { reverse?: boolean; list?: string[] }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.marqueeRev : ""}`} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[...list, ...list].map((w, i) => (
          <span key={i} className={i % 2 ? s.marqueeOutline : undefined}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

// 下層ページの見出し：英字が1文字ずつ光りながら浮かび、細い発光線が走る
export function PageHead({ no, en, jp, lead, img, imgAlt, pos }: { no: string; en: string; jp: string; lead: string; img?: string; imgAlt?: string; pos?: string }) {
  return (
    <section className={s.pageHead}>
      <div className={s.crumb}>
        <Link href="/hp/nursing/j/">LUMINA</Link>
        <span aria-hidden="true">/</span>
        <span>{en}</span>
        <span className={s.crumbNo}>{no} / 0{pages.length}</span>
      </div>
      <div className={s.pageHeadGrid}>
        <div>
          <h1 className={s.pageEn} aria-label={`${en} ${jp}`}>
            <span className={s.pageEnWord} aria-hidden="true">
              {[...en].map((c, i) => (
                <span key={i} style={{ animationDelay: `${0.9 + i * 0.06}s` }}>{c}</span>
              ))}
            </span>
            <span className={s.pageJp} aria-hidden="true">{jp}</span>
          </h1>
          <span className={s.beam} aria-hidden="true" />
          <p className={s.pageLead}>{lead}</p>
        </div>
        {img && (
          <div className={s.pageHeadVisual}>
            <span className={s.orbit} aria-hidden="true" />
            <Photo src={img} alt={imgAlt ?? jp} pos={pos} className={s.pageHeadPhoto} eager />
          </div>
        )}
      </div>
    </section>
  );
}

// ページ下の「次のページへ」。ホバーでオーロラが満ち、矢印が伸びる
export function NextPage({ current }: { current: string }) {
  const i = pages.findIndex((p) => p.href === current);
  const next = i >= 0 && i < pages.length - 1 ? pages[i + 1] : { href: "/hp/nursing/j/", no: "00", en: "Home", label: "トップ" };
  return (
    <Reveal variant="up">
      <Link href={next.href} className={s.next}>
        <span className={s.nextLabel}>Next — {next.no}</span>
        <span className={s.nextEn}>
          {next.en}
          <i aria-hidden="true">→</i>
        </span>
        <span className={s.nextJp}>{next.label}</span>
      </Link>
    </Reveal>
  );
}

// 細い線のアイコン（発光はCSSの drop-shadow で付ける）
export function Icon({ name }: { name: "care" | "rehab" | "heart" | "child" | "clock" | "home" | "phone" | "doc" | "team" | "map" | "chat" | "star" }) {
  const paths: Record<string, React.ReactNode> = {
    care: <><path d="M12 3v6M9 6h6" /><rect x="4" y="9" width="16" height="12" rx="3" /><path d="M8 15h8" /></>,
    rehab: <><circle cx="12" cy="4.5" r="2" /><path d="M12 7v6l-3 7M12 13l3 7M7 10l5-1 5 1" /></>,
    heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
    child: <><circle cx="12" cy="7" r="3" /><path d="M6 21c0-4 2.7-7 6-7s6 3 6 7" /><path d="M10 6.5h.01M14 6.5h.01" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    home: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>,
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
    team: <><circle cx="8" cy="8" r="3" /><circle cx="16.5" cy="9" r="2.5" /><path d="M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M13 15c1-1 2.2-1.5 3.5-1.5 2.8 0 5 2.6 5 6" /></>,
    map: <><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
    chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></>,
    star: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  };
  return (
    <svg className={s.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

// 下層ページ末尾の問い合わせ帯（回るオーロラの光の上にガラス）
export function Cta({ title, text }: { title: React.ReactNode; text: string }) {
  return (
    <Reveal variant="zoom">
      <section className={s.cta}>
        <p className={s.eyebrow}><i aria-hidden="true" />Contact</p>
        <h2 className={s.ctaTitle}>{title}</h2>
        <p className={s.ctaText}>{text}</p>
        <a href="tel:03-0000-0000" className={s.ctaTel}>03-0000-0000</a>
        <div className={s.ctaBtns}>
          <Link href="/hp/nursing/j/contact/" className={`${s.btn} ${s.btnPrimary}`}>お問い合わせ方法を見る →</Link>
          <Link href="/hp/nursing/recruit/" className={`${s.btn} ${s.btnGhost}`}>採用情報 ↗</Link>
        </div>
      </section>
    </Reveal>
  );
}
