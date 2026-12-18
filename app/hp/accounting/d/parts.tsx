import type { CSSProperties } from "react";
import Link from "next/link";
import s from "./d.module.css";
import InView from "./InView";

export const kanji = ["一", "二", "三", "四", "五", "六"];

// 縦書きの見出し。一文字ずつ現れる（delay はミリ秒）
export function Tate({ text, base = 0, step = 110, className = "" }: { text: string; base?: number; step?: number; className?: string }) {
  return (
    <span className={`${s.tate} ${className}`} aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden="true" className={s.ch} style={{ animationDelay: `${base + i * step}ms` } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

type V = CSSProperties & Record<`--${string}`, string | number>;

// 舞い落ちる金箔（ヒーローと下層の見出しの飾り）
export function Kinpaku({ n = 16 }: { n?: number }) {
  return (
    <div className={s.kinpaku} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          style={{ "--x": `${(i * 53 + 7) % 100}%`, "--d": `${(i * 1.7) % 11}s`, "--t": `${11 + (i % 5) * 2.5}s`, "--s": `${5 + (i % 4) * 3}px`, "--r": `${(i % 2 ? 1 : -1) * (30 + (i % 3) * 20)}px` } as V}
        />
      ))}
    </div>
  );
}

export function SecHead({ ja, en }: { ja: string; en: string }) {
  return (
    <InView className={s.secHead} onClass={s.on}>
      <Tate text={ja} />
      <span className={s.secEn}>{en}</span>
      <span className={s.secSeal} aria-hidden="true">印</span>
    </InView>
  );
}

// 下層ページの見出し（墨のにじみ＋青海波＋縦書きの題）
export function PageHero({ title, en, kicker, lead, crumb }: { title: string; en: string; kicker: string; lead: string; crumb: string }) {
  return (
    <section className={s.pageHero}>
      <div className={s.seigaiha} aria-hidden="true" />
      <div className={`${s.ink} ${s.ink1}`} aria-hidden="true" />
      <div className={`${s.ink} ${s.ink2}`} aria-hidden="true" />
      <Kinpaku n={10} />
      <div className={s.pageHeroInner}>
        <div>
          <p className={s.crumb}>
            <Link href="/hp/accounting/d/">トップ</Link>
            <span aria-hidden="true">／</span>
            {crumb}
          </p>
          <p className={s.heroKicker}>{kicker}</p>
          <p className={s.pageEn}>{en}</p>
          <p className={s.heroLead}>{lead}</p>
        </div>
        <h1 className={s.pageTitle}>
          <Tate text={title} base={200} step={120} />
        </h1>
      </div>
    </section>
  );
}
