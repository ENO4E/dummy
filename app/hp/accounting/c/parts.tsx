import Link from "next/link";
import s from "./c.module.css";
import Reveal from "../../_shared/Reveal";

export const base = "/hp/accounting/c/";

// 見出しの行が下からせり上がる（マスクの中で動く）
export function RiseLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className={s.mask}>
      <span className={s.rise} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export function SecHead({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <Reveal variant="up" className={s.head}>
      <p className={s.kicker}>/ {kicker}</p>
      <h2 className={s.h2}>{children}</h2>
    </Reveal>
  );
}

// 下層ページの見出し（ガラスの板＋浮かぶ図形＋せり上がる題）
export function PageHero({ kicker, title, grad, lead, crumb }: { kicker: string; title: string; grad: string; lead: string; crumb: string }) {
  return (
    <section className={s.pageHero}>
      <div className={`${s.glass} ${s.pageHeroBox}`}>
        <p className={s.crumb}>
          <Link href={base}>Home</Link>
          <span aria-hidden="true">/</span>
          {crumb}
        </p>
        <p className={s.kicker}>/ {kicker}</p>
        <h1 className={s.pageTitle}>
          <RiseLine delay={150}>{title}</RiseLine>
          <RiseLine delay={350}>
            <span className={s.gradText}>{grad}</span>
          </RiseLine>
        </h1>
        <p className={s.pageLead}>{lead}</p>
        <span className={`${s.shape} ${s.shapeRing}`} aria-hidden="true" />
        <span className={`${s.shape} ${s.shapeCube}`} aria-hidden="true" />
        <span className={`${s.shape} ${s.shapeDot}`} aria-hidden="true" />
      </div>
    </section>
  );
}
