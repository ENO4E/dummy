import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../_shared/DemoBar";
import DummyPhoto from "../_shared/DummyPhoto";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import { flow, jobs, services, station, voices } from "../_shared/data";

export const metadata: Metadata = { title: "E案 Swiss Cool" };

const inter = Inter({ subsets: ["latin"], weight: ["400", "700", "900"], display: "swap" });

const ticker = ["HOME NURSING", "訪問看護", "24H / 365D", "医療的ケア", "REHABILITATION", "リハビリ", "END-OF-LIFE CARE", "看取り"];

// セクションの区切りに流れる文字帯
function Marquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.marqueeRev : ""}`} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[...ticker, ...ticker].map((w, i) => (
          <span key={i}>{w}<i>●</i></span>
        ))}
      </div>
    </div>
  );
}

// 罫線が左から引かれる
function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <Reveal variant="clip" delay={delay}>
      <span className={s.rule} aria-hidden="true" />
    </Reveal>
  );
}

export default function DesignE() {
  return (
    <div className={`${s.site} ${inter.className}`}>
      <DemoBar current="e" />
      <header className={s.header}>
        <Link href="/hp/nursing/e/" className={s.logo}>LUMINA®</Link>
        <span className={s.meta}>訪問看護ステーション</span>
        <nav className={s.nav}>
          <a href="#services">01 できること</a>
          <a href="#voice">02 スタッフ</a>
          <a href="#flow">03 ご利用の流れ</a>
          <a href="#recruit" className={s.navRecruit}>04 採用情報 ↘</a>
        </nav>
      </header>

      <section className={s.hero}>
        <div className={s.heroMeta}>
          <span>[訪問看護ステーション]</span>
          <span>{station.area}</span>
          <span><CountUp to={24} duration={1200} />h / <CountUp to={365} duration={1600} />d</span>
        </div>
        <h1 className={s.heroTitle}>
          <span className={s.mask}><span className={`${s.en} ${s.slide1}`}>HOME</span></span>
          <span className={s.mask}><span className={`${s.en} ${s.slide2}`}>NURSING<span className={s.dot}>.</span></span></span>
        </h1>
        <div className={s.heroBottom}>
          <p className={s.heroJp}>看護師が、<br />家に来る。</p>
          <p className={s.heroLead}>
            ルミナは、看護師・理学療法士・作業療法士がご自宅を訪問し、医療的ケア・リハビリ・看取りまでを行う訪問看護ステーションです。
          </p>
          <div className={s.heroPhotoWrap}>
            <DummyPhoto label="玄関先で靴を揃える看護師" tone="mono" cool className={s.heroPhoto} />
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
        <div className={s.secHead}>
          <span className={s.secNo}>0<CountUp to={1} duration={900} /></span>
          <Reveal variant="left"><h2>できること<small>Services</small></h2></Reveal>
        </div>
        <Rule />
        <ul className={s.rows}>
          {services.map((v, i) => (
            <li key={v.no}>
              <Reveal variant="up" delay={i * 90}>
                <div className={s.row}>
                  <span className={s.rowNo}>{v.no}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <span className={s.rowArrow}>→</span>
                </div>
              </Reveal>
              <Rule delay={i * 90 + 150} />
            </li>
          ))}
        </ul>
      </section>

      <section id="voice" className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>0<CountUp to={2} duration={900} /></span>
          <Reveal variant="left"><h2>スタッフ<small>People</small></h2></Reveal>
        </div>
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
        <div className={s.secHead}>
          <span className={s.secNo}>0<CountUp to={3} duration={900} /></span>
          <Reveal variant="left"><h2>ご利用の流れ<small>Flow</small></h2></Reveal>
        </div>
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

      <section id="recruit" className={s.recruit}>
        <p className={s.mono}>04 — Recruit</p>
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

      <footer className={s.footer}>
        <span>LUMINA® Home Nursing</span>
        <span>{station.address}</span>
        <span>TEL {station.tel}</span>
      </footer>
    </div>
  );
}
