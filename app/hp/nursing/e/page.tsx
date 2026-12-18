import type { Metadata } from "next";
import Link from "next/link";
import s from "./e.module.css";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import { flow, jobs, news, services, station, voices } from "../_shared/data";
import { Marquee, NextPage, Rule, ScrollWord } from "./parts";
import LiveStatus from "./LiveStatus";

export const metadata: Metadata = { title: "E案 Swiss Cool" };

// セクションの見出し。番号が数え上がり、右に下層ページへのリンク
function SecHead({ no, jp, en, href }: { no: number; jp: string; en: string; href?: string }) {
  return (
    <div className={s.secHead}>
      <span className={s.secNo}>0<CountUp to={no} duration={900} /></span>
      <Reveal variant="left"><h2>{jp}<small>{en}</small></h2></Reveal>
      {href && (
        <Link href={href} className={s.secMore}>
          <span className={s.roll} data-t="View more →"><span>View more →</span></span>
        </Link>
      )}
    </div>
  );
}

export default function DesignE() {
  return (
    <>
      <section className={s.hero}>
        <div className={s.heroMeta}>
          <span>[訪問看護ステーション]</span>
          <span>{station.area}</span>
          <span><CountUp to={24} duration={1200} />h / <CountUp to={365} duration={1600} />d</span>
          <span><LiveStatus /></span>
        </div>
        <span className={s.runLine} aria-hidden="true" />
        <h1 className={s.heroTitle}>
          <span className={s.mask}><span className={`${s.en} ${s.slide1}`}>HOME</span></span>
          <span className={s.mask}><span className={`${s.en} ${s.slide2}`}>NURSING<span className={s.dot}>.</span></span></span>
        </h1>
        <div className={s.heroBottom}>
          <p className={`${s.heroJp} ${s.late1}`}>看護師が、<br />家に来る。</p>
          <p className={`${s.heroLead} ${s.late2}`}>
            ルミナは、看護師・理学療法士・作業療法士がご自宅を訪問し、医療的ケア・リハビリ・看取りまでを行う訪問看護ステーションです。
          </p>
          <div className={s.heroPhotoWrap}>
            <div className={s.wipe}>
              <DummyPhoto label="玄関先で靴を揃える看護師" tone="mono" cool className={s.heroPhoto} />
            </div>
            <span className={s.badge} aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs><path id="e-badge" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
                <text><textPath href="#e-badge">24H · 365D · HOME NURSING · 24H · 365D ·</textPath></text>
              </svg>
              <b>↘</b>
            </span>
          </div>
        </div>
      </section>

      <Marquee />

      <section id="services" className={s.section}>
        <SecHead no={1} jp="できること" en="Services" href="/hp/nursing/e/services/" />
        <Rule />
        <ul className={s.rows}>
          {services.map((v, i) => (
            <li key={v.no}>
              <Reveal variant="up" delay={i * 90}>
                <Link href="/hp/nursing/e/services/" className={s.row}>
                  <span className={s.rowNo}>{v.no}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <span className={s.rowArrow}>→</span>
                </Link>
              </Reveal>
              <Rule delay={i * 90 + 150} />
            </li>
          ))}
        </ul>
      </section>

      <section id="voice" className={s.section}>
        <SecHead no={2} jp="スタッフ" en="People" href="/hp/nursing/e/staff/" />
        <Rule />
        <div className={s.people}>
          {voices.map((v, i) => (
            <figure key={v.name}>
              <Reveal variant="clip" delay={i * 180}>
                <DummyPhoto label={v.name} tone="mono" cool className={s.personPhoto} />
              </Reveal>
              <figcaption>
                <span className={s.mono}>{String(i + 1).padStart(2, "0")} — {v.years}</span>
                <strong>{v.name}</strong>
                <p>{v.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Marquee reverse />

      <section id="flow" className={s.section}>
        <SecHead no={3} jp="ご利用の流れ" en="Flow" href="/hp/nursing/e/flow/" />
        <Rule />
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step}>
              <Reveal variant="up" delay={i * 120}>
                <span className={s.flowBig}><CountUp to={i + 1} duration={700 + i * 250} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <ScrollWord words={["CARE", "AT HOME", "24H / 365D", "LUMINA"]} accent="AT HOME" />

      <section id="news" className={s.section}>
        <SecHead no={4} jp="お知らせ" en="News" href="/hp/nursing/e/news/" />
        <Rule />
        <ul className={s.newsList}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="up" delay={i * 90}>
                <div className={s.newsRow}>
                  <time className={s.mono}>{n.date}</time>
                  <span className={s.newsTag}>{n.label}</span>
                  <span>{n.title}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="recruit" className={s.recruit}>
        <p className={s.mono}>05 — Recruit</p>
        <h2 className={s.recruitTitle}>
          <span className={s.mask}><Reveal variant="up" className={s.rise}>WE&apos;RE</Reveal></span>
          <span className={s.mask}><Reveal variant="up" delay={150} className={s.rise}>HIRING<span className={s.arrowBob}>↘</span></Reveal></span>
        </h2>
        <div className={s.recruitGrid}>
          <p className={s.recruitLead}>病院の外にも、看護の仕事がある。看護師・PT・OTを募集しています。</p>
          <ul className={s.recruitJobs}>
            {jobs.map((j) => (
              <li key={j.role + j.type}>
                <span>{j.role}／{j.type}</span>
                <span>{j.salary}</span>
              </li>
            ))}
            <li className={s.small}>※ 給与はデモ用の例示です</li>
          </ul>
          <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る →</Link>
        </div>
      </section>

      <NextPage href="/hp/nursing/e/services/" en="SERVICES" jp="サービスの詳細へ" />
    </>
  );
}
