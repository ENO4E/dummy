import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Bebas_Neue, Noto_Sans_JP, Oswald } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import Cursor from "./Cursor";
import ScrollShift from "./ScrollShift";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "E案 Night Kinetic | 株式会社テラス建設（デモ）" };

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-display" });
const oswald = Oswald({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--font-sub" });
const noto = Noto_Sans_JP({ weight: ["400", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

const lines = ["BUILD", "THE CITY."];
const row1 = ["BUILD THE CITY", "CONCRETE", "STEEL", "SINCE 1978", "SAFETY FIRST"];
const row2 = ["建築", "土木", "住宅", "リフォーム", "ZERO ACCIDENT", "TERRACE"];

// 一文字ずつ下から跳ね上がる見出し
function JumpText({ text, start }: { text: string; start: number }) {
  return (
    <span className={s.jumpLine}>
      {text.split("").map((ch, i) => (
        <span key={i} className={s.jumpChar} style={{ animationDelay: `${start + i * 0.06}s` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

export default function DesignE() {
  return (
    <div className={`${s.site} ${noto.className} ${bebas.variable} ${oswald.variable}`}>
      <DemoBar industry="construction" current="e" />
      <Cursor className={s.cursor} bigClass={s.cursorBig} />

      <header className={s.header}>
        <Link href="/hp/construction/e/" className={s.logo}>
          TERRACE<span>/</span>CONSTRUCTION
        </Link>
        <nav className={s.nav}>
          <a href="#service">SERVICE</a>
          <a href="#works">WORKS</a>
          <a href="#flow">FLOW</a>
          <a href="#news">NEWS</a>
        </nav>
        <a href="#contact" className={s.headBtn}>CONTACT</a>
      </header>

      {/* ヒーロー：巨大な英字が一文字ずつ跳ね上がる */}
      <section className={s.hero}>
        <p className={s.heroMeta}>
          <span>EST. {company.founded.replace("年", "")}</span>
          <span>TOKYO / SAMPLE-KU</span>
        </p>
        <h1 className={s.heroTitle}>
          {lines.map((l, i) => (
            <JumpText key={l} text={l} start={0.2 + i * 0.35} />
          ))}
        </h1>
        <div className={s.heroFoot}>
          <p className={s.heroCatch}>
            {company.catch}
            <small>{company.name}</small>
          </p>
          <Illust src="construction/site" alt="建設現場（仮のイラスト）" className={s.heroPhoto} />
          <a href="#service" className={s.scroll} data-cursor>
            <span>SCROLL</span>
          </a>
        </div>
      </section>

      {/* 2段の marquee（左右逆方向） */}
      <div className={s.marquee} aria-hidden="true">
        <div className={`${s.mqRow} ${s.mqNeon}`}>
          <div className={s.mqTrack}>
            {[0, 1].map((k) => (
              <span key={k}>
                {row1.map((w) => (
                  <em key={w}>{w}</em>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className={`${s.mqRow} ${s.mqDark}`}>
          <div className={`${s.mqTrack} ${s.mqReverse}`}>
            {[0, 1].map((k) => (
              <span key={k}>
                {row2.map((w) => (
                  <em key={w}>{w}</em>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 事業内容 */}
      <section id="service" className={s.section}>
        <Reveal variant="zoom">
          <h2 className={s.h2}>
            <span className={s.h2En}>SERVICE</span>
            <span className={s.h2Ja}>事業内容</span>
          </h2>
        </Reveal>
        <div className={s.svcList}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 90} variant="left">
              <article className={s.svc} data-cursor>
                <span className={s.svcNo}>{v.no}</span>
                <div className={s.svcText}>
                  <h3>
                    <span>{v.en}</span>
                    {v.title}
                  </h3>
                  <p>{v.text}</p>
                </div>
                <Illust src={`construction/${v.img}`} alt={`${v.title}のイメージ（仮のイラスト）`} className={s.svcPhoto} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 数字 */}
      <section className={s.stats}>
        {stats.map((v, i) => (
          <Reveal key={v.label} delay={i * 120} variant="zoom" className={s.statCell}>
            <p className={s.statValue}>
              <CountUp to={v.value} duration={1800} />
              <small>{v.unit}</small>
            </p>
            <p className={s.statLabel}>{v.label}</p>
          </Reveal>
        ))}
      </section>

      {/* 施工実績：スクロールで横にずれる重なりカード */}
      <section id="works" className={s.worksSec}>
        <div className={s.section}>
          <Reveal variant="zoom">
            <h2 className={s.h2}>
              <span className={s.h2En}>WORKS</span>
              <span className={s.h2Ja}>施工実績</span>
            </h2>
          </Reveal>
        </div>
        <ScrollShift className={s.shift}>
          <div className={s.stack}>
            {works.map((w, i) => (
              <article key={w.title} className={s.work} style={{ "--i": i } as CSSProperties} data-cursor>
                <Illust src={`construction/${w.img}`} alt={`${w.title}（仮のイラスト）`} className={s.workPhoto} />
                <div className={s.workBody}>
                  <p>
                    <span>{w.cat}</span>
                    {w.year}
                  </p>
                  <h3>{w.title}</h3>
                </div>
                <span className={s.workNo}>{String(i + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </ScrollShift>
      </section>

      {/* 強み */}
      <section className={s.section}>
        <Reveal variant="zoom">
          <h2 className={s.h2}>
            <span className={s.h2En}>WHY TERRACE</span>
            <span className={s.h2Ja}>選ばれる理由</span>
          </h2>
        </Reveal>
        <div className={s.strGrid}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} delay={i * 140} variant="up">
              <div className={s.str} data-cursor>
                <span className={s.strNo}>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 流れ */}
      <section id="flow" className={s.flowSec}>
        <div className={s.section}>
          <Reveal variant="zoom">
            <h2 className={s.h2}>
              <span className={s.h2En}>FLOW</span>
              <span className={s.h2Ja}>ご相談から引き渡しまで</span>
            </h2>
          </Reveal>
          <ol className={s.flow}>
            {flow.map((f, i) => (
              <li key={f.step}>
                <Reveal delay={i * 100} variant="up" className={s.flowItem}>
                  <span className={s.flowNo}>{f.step}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* お知らせ */}
      <section id="news" className={s.section}>
        <Reveal variant="zoom">
          <h2 className={s.h2}>
            <span className={s.h2En}>NEWS</span>
            <span className={s.h2Ja}>お知らせ</span>
          </h2>
        </Reveal>
        <ul className={s.news}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal delay={i * 80} variant="fade" className={s.newsRow}>
                <time>{n.date}</time>
                <span className={s.newsLabel}>{n.label}</span>
                <span className={s.newsTitle}>{n.title}</span>
                <span className={s.newsArrow} aria-hidden="true">→</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 問い合わせ */}
      <section id="contact" className={s.cta}>
        <Reveal variant="zoom">
          <p className={s.ctaBig}>
            LET&apos;S <span>BUILD.</span>
          </p>
          <p className={s.ctaLead}>工事のご相談・お見積りはお電話で。現場の担当者がお答えします。</p>
          <a href="#contact" className={s.ctaTel} data-cursor>
            <small>TEL</small>
            {company.tel}
          </a>
          <p className={s.ctaHours}>{company.hours}</p>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>TERRACE CONSTRUCTION</p>
        <div className={s.footerInfo}>
          <p>{company.name}</p>
          <p>{company.address}</p>
          <p>{company.license}</p>
        </div>
        <p className={s.demoNote}>※デモ用の架空の会社です。社名・所在地・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
