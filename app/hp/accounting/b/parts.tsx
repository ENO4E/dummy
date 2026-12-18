import Link from "next/link";
import s from "./b.module.css";
import Reveal from "../../_shared/Reveal";

export const base = "/hp/accounting/b/";
export const roman = ["I", "II", "III", "IV", "V", "VI"];

// 英字の小見出し＋明朝の見出し＋金の罫（罫は左から引かれる）
export function Heading({ en, ja }: { en: string; ja: string }) {
  return (
    <div className={s.heading}>
      <Reveal variant="fade">
        <p className={s.en}>{en}</p>
        <h2 className={s.h2}>{ja}</h2>
      </Reveal>
      <Reveal variant="clip" delay={300}>
        <span className={s.rule} aria-hidden="true" />
      </Reveal>
    </div>
  );
}

// 下層ページの見出し（濃紺の帯に金の線が引かれ、題が一行ずつ現れる）
export function PageHero({ en, title, lead, crumb }: { en: string; title: string; lead: string; crumb: string }) {
  return (
    <section className={s.pageHero}>
      <svg className={s.heroLines} viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
        <path className={s.line1} d="M-20 330 C 300 280 520 360 820 260 S 1140 140 1240 160" />
        <path className={s.line2} d="M-20 370 C 260 340 600 400 900 300 S 1160 220 1240 230" />
        <path className={s.line3} d="M60 -20 V 420" />
        <path className={s.line4} d="M1140 -20 V 420" />
      </svg>
      <div className={s.pageHeroInner}>
        <p className={s.crumb}>
          <Link href={base}>Top</Link>
          <span aria-hidden="true">／</span>
          {crumb}
        </p>
        <p className={s.heroEn}>{en}</p>
        <h1 className={s.pageTitle}>
          <span className={s.heroLine}>{title}</span>
        </h1>
        <p className={s.pageLead}>{lead}</p>
      </div>
      <span className={s.pageMark} aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <rect x="20" y="20" width="80" height="80" />
          <rect x="32" y="32" width="56" height="56" />
        </svg>
      </span>
    </section>
  );
}
