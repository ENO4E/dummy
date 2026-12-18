import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_JP, Space_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";
import s from "./e.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import InView from "./InView";
import { flow, news, office, prices, services, stats, strengths } from "../_shared/data";

export const metadata: Metadata = { title: "E案 Data Dark | ソラノ会計事務所（デモ）" };

const jp = Noto_Sans_JP({ weight: ["400", "500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });
const grotesk = Space_Grotesk({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap", variable: "--grotesk" });
const mono = JetBrains_Mono({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap", variable: "--mono" });

type V = CSSProperties & Record<`--${string}`, string | number>;

// ダッシュボードの数字はデモ用の例示
const bars = [38, 44, 41, 52, 49, 58, 55, 63, 60, 71, 68, 82];
const months = ["4", "5", "6", "7", "8", "9", "10", "11", "12", "1", "2", "3"];
const line = [70, 64, 66, 55, 58, 47, 50, 41, 44, 33, 30, 20];
const linePath = line.map((y, i) => `${i === 0 ? "M" : "L"}${(i * 300) / 11} ${y}`).join(" ");
const donut = [
  { label: "人件費", seg: 42, color: "var(--em)" },
  { label: "外注費", seg: 23, color: "var(--cy)" },
  { label: "その他", seg: 35, color: "var(--vi)" },
];
const ticker = [
  { t: "法人税申告", m: "▲", v: "+12.4%" },
  { t: "インボイス対応", m: "●", v: "READY" },
  { t: "電子帳簿保存法", m: "●", v: "OK" },
  { t: "月次試算表", m: "▲", v: "D+10" },
  { t: "年末調整", m: "▲", v: "受付中" },
  { t: "創業融資", m: "▲", v: "+3件" },
  { t: "相続税申告", m: "●", v: "相談可" },
  { t: "クラウド会計", m: "▲", v: "+28社" },
];
const statBar = [64, 80, 98, 30];
const svcTags = ["MONTHLY", "ANNUAL", "STARTUP", "LEGACY", "CLOUD", "PAYROLL"];

export default function DesignE() {
  let start = 0;
  return (
    <div className={`${s.site} ${jp.className} ${grotesk.variable} ${mono.variable}`}>
      <DemoBar industry="accounting" current="e" />

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoMark} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            SORANO<b>/</b>ACCT
            <small>{office.name}</small>
          </span>
        </a>
        <nav className={s.nav}>
          <a href="#services">Services</a>
          <a href="#numbers">Numbers</a>
          <a href="#price">Price</a>
          <a href="#flow">Flow</a>
          <a href="#contact" className={s.navCta}>
            <span className={s.live} aria-hidden="true" />
            相談する
          </a>
        </nav>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.grid} aria-hidden="true" />
        <div className={s.glow} aria-hidden="true" />
        <div className={s.heroInner}>
          <div className={s.heroText}>
            <p className={s.tag}>{"// TAX & ACCOUNTING, DATA-DRIVEN"}</p>
            <h1 className={s.heroTitle}>
              <span className={s.type1} style={{ "--n": 7 } as V}>数字で、経営を</span>
              <span className={s.type2} style={{ "--n": 7 } as V}>見える化する。</span>
            </h1>
            <p className={s.lead}>
              月次の試算表は翌月10日までに。売上・利益・納税予測をダッシュボードで共有し、「今月どうだった？」に数字で答えます。クラウド会計と税務のプロが、経営判断のスピードを上げます。
            </p>
            <div className={s.btns}>
              <a href="#contact" className={s.btnNeon}>無料相談を予約 →</a>
              <a href="#price" className={s.btnGhost}>料金を見る</a>
            </div>
          </div>

          <InView className={s.dash} onClass={s.on} threshold={0.2}>
            <div className={s.dashBar}>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>sorano_dashboard — FY2026（デモ）</span>
              <span className={s.liveTxt}>● LIVE</span>
            </div>
            <div className={s.kpis}>
              <div>
                <small>売上高</small>
                <strong>¥82.4M</strong>
                <em className={s.up}>▲ 12.4%</em>
              </div>
              <div>
                <small>経常利益</small>
                <strong>¥9.8M</strong>
                <em className={s.up}>▲ 8.1%</em>
              </div>
              <div>
                <small>納税予測</small>
                <strong>¥2.1M</strong>
                <em className={s.flat}>● 予定通り</em>
              </div>
            </div>
            <div className={s.charts}>
              <div className={s.chart}>
                <p className={s.chartTitle}>月次売上（百万円）</p>
                <div className={s.bars}>
                  {bars.map((h, i) => (
                    <div key={i} className={s.barCol}>
                      <span className={s.bar} style={{ "--h": `${h}%`, "--d": `${300 + i * 70}ms` } as V} />
                      <small>{months[i]}</small>
                    </div>
                  ))}
                </div>
              </div>
              <div className={s.chart}>
                <p className={s.chartTitle}>経費率の推移</p>
                <svg viewBox="0 0 300 90" className={s.lineChart} preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="eArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#22d3ee" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className={s.area} d={`${linePath} L300 90 L0 90 Z`} fill="url(#eArea)" />
                  <path className={s.line} d={linePath} />
                </svg>
                <div className={s.donutRow}>
                  <svg viewBox="0 0 100 100" className={s.donut} aria-hidden="true">
                    <circle cx="50" cy="50" r="38" className={s.donutBg} />
                    {donut.map((d, i) => {
                      const off = start;
                      start += d.seg;
                      return (
                        <circle
                          key={d.label}
                          cx="50"
                          cy="50"
                          r="38"
                          pathLength={100}
                          className={s.donutSeg}
                          style={{ stroke: d.color, strokeDashoffset: -off, "--seg": d.seg, "--d": `${900 + i * 300}ms` } as V}
                        />
                      );
                    })}
                  </svg>
                  <ul className={s.legend}>
                    {donut.map((d) => (
                      <li key={d.label}>
                        <i style={{ background: d.color }} />
                        {d.label} {d.seg}%
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </InView>
        </div>
      </section>

      <div className={s.ticker} aria-hidden="true">
        <div className={s.tickerTrack}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              {t.t} <b className={t.m === "▲" ? s.up : s.cyTxt}>{t.m}</b> <em>{t.v}</em>
              <i>/</i>
            </span>
          ))}
        </div>
      </div>

      <section id="numbers" className={s.section}>
        <Reveal variant="up">
          <p className={s.secTag}>01 / NUMBERS</p>
          <h2 className={s.h2}>
            数字で見る、<span className={s.grad}>ソラノ会計。</span>
          </h2>
        </Reveal>
        <InView className={s.stats} onClass={s.on}>
          {stats.map((v, i) => (
            <div key={v.label} className={s.stat}>
              <p className={s.statLabel}>{v.label}</p>
              <p className={s.statVal}>
                <CountUp to={v.value} duration={1800} />
                <small>{v.unit}</small>
              </p>
              <span className={s.meter}>
                <span style={{ "--p": `${statBar[i]}%`, "--d": `${i * 150}ms` } as V} />
              </span>
            </div>
          ))}
        </InView>
      </section>

      <section id="services" className={s.section}>
        <Reveal variant="up">
          <p className={s.secTag}>02 / SERVICES</p>
          <h2 className={s.h2}>できること</h2>
        </Reveal>
        <div className={s.svc}>
          {services.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={i * 80}>
              <article className={s.card}>
                <div className={s.cardTop}>
                  <span className={s.cardNo}>SVC_{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.cardTag}>{svcTags[i]}</span>
                </div>
                <h3>{v.title}</h3>
                <p>{v.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <Reveal variant="left">
            <Illust src="accounting/laptop" alt="ノートパソコンで会計データを確認する様子（仮のイラスト）" className={s.darkImg} />
          </Reveal>
          <div>
            <Reveal variant="up">
              <p className={s.secTag}>03 / WHY US</p>
              <h2 className={s.h2}>選ばれる理由</h2>
            </Reveal>
            <ul className={s.checks}>
              {strengths.map((v, i) => (
                <Reveal key={v.title} variant="right" delay={i * 140}>
                  <li>
                    <span className={s.check} aria-hidden="true">✓</span>
                    <div>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="price" className={s.section}>
        <Reveal variant="up">
          <p className={s.secTag}>04 / PRICE</p>
          <h2 className={s.h2}>料金プラン</h2>
        </Reveal>
        <div className={s.prices}>
          {prices.map((p, i) => (
            <Reveal key={p.plan} variant="zoom" delay={i * 120}>
              <div className={`${s.card} ${s.price} ${i === 1 ? s.priceHot : ""}`}>
                {i === 1 && <span className={s.badge}>POPULAR</span>}
                <p className={s.cardNo}>PLAN_{String.fromCharCode(65 + i)}</p>
                <h3>{p.plan}</h3>
                <p className={s.priceVal}>{p.price}</p>
                <p className={s.priceNote}>{p.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※ 金額はデモ用の例示です（税別）。</p>
      </section>

      <section id="flow" className={s.section}>
        <Reveal variant="up">
          <p className={s.secTag}>05 / FLOW</p>
          <h2 className={s.h2}>ご契約までの流れ</h2>
        </Reveal>
        <InView className={s.pipe} onClass={s.on}>
          <span className={s.pipeLine} aria-hidden="true" />
          <ol>
            {flow.map((f, i) => (
              <li key={f.step} style={{ "--d": `${i * 220}ms` } as V}>
                <span className={s.node}>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </InView>
      </section>

      <section className={s.section}>
        <div className={s.split2}>
          <div>
            <Reveal variant="up">
              <p className={s.secTag}>06 / NEWS</p>
              <h2 className={s.h2}>お知らせ</h2>
            </Reveal>
            <Reveal variant="clip">
              <Illust src="accounting/desk" alt="整理されたデスク（仮のイラスト）" className={`${s.darkImg} ${s.newsImg}`} />
            </Reveal>
          </div>
          <Reveal variant="fade" delay={150}>
            <div className={s.term}>
              <div className={s.dashBar}>
                <span className={s.dots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>news.log</span>
              </div>
              <ul>
                {news.map((n) => (
                  <li key={n.title}>
                    <span className={s.prompt}>$</span>
                    <time>[{n.date}]</time>
                    <b>{n.label}</b>
                    <span>{n.title}</span>
                  </li>
                ))}
                <li>
                  <span className={s.prompt}>$</span>
                  <span className={s.caret} aria-hidden="true" />
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className={s.cta}>
        <Illust src="accounting/city" alt="" className={s.ctaBg} />
        <div className={s.grid} aria-hidden="true" />
        <Reveal variant="zoom" className={s.ctaInner}>
          <p className={s.secTag}>{"> START_CONSULTATION"}</p>
          <h2 className={s.ctaTitle}>
            まずは<span className={s.grad}>30分</span>、
            <br />
            数字を一緒に見てみませんか。
          </h2>
          <p className={s.ctaLead}>初回相談は無料・オンライン対応。決算書や試算表をお持ちいただければ、その場で簡単な分析をお見せします。</p>
          <p className={s.ctaTel}>
            <small>TEL</small> {office.tel}
          </p>
          <p className={s.ctaHours}>{office.hours}</p>
          <a href={`tel:${office.tel}`} className={s.btnNeon}>電話で相談する →</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div>
          <p className={s.footerLogo}>
            SORANO<b>/</b>ACCT
          </p>
          <p>{office.name}</p>
          <p>{office.address}</p>
          <p>
            TEL {office.tel}　{office.hours}
          </p>
        </div>
        <div className={s.footerRight}>
          <p className={s.small}>※デモ用の架空の会社です。掲載の数値・料金・連絡先はすべて例示です。</p>
          <p className={s.copy}>© {office.nameEn}</p>
        </div>
      </footer>
    </div>
  );
}
