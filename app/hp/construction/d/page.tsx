import type { Metadata } from "next";
import Link from "next/link";
import { BIZ_UDPGothic, Inter } from "next/font/google";
import s from "./d.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import InView from "./InView";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "D案 Civil Blue | 株式会社テラス建設（デモ）" };

const biz = BIZ_UDPGothic({ weight: ["400", "700"], subsets: ["latin"], preload: false, display: "swap" });
const inter = Inter({ weight: ["500", "700", "800"], subsets: ["latin"], display: "swap", variable: "--font-num" });

// 対応エリア（架空の地名）。x / y は地図上の位置（%）
const areas = [
  { name: "サンプル区", x: 52, y: 50, main: true },
  { name: "デモ市", x: 30, y: 36 },
  { name: "北デモ町", x: 40, y: 16 },
  { name: "見本台", x: 72, y: 28 },
  { name: "例示川町", x: 68, y: 72 },
  { name: "テスト浜", x: 36, y: 78 },
  { name: "仮置市", x: 16, y: 60 },
  { name: "モデル原", x: 86, y: 52 },
];

export default function DesignD() {
  return (
    <div className={`${s.site} ${biz.className} ${inter.variable}`}>
      <DemoBar industry="construction" current="d" />

      <header className={s.header}>
        <Link href="/hp/construction/d/" className={s.logo}>
          <span className={s.logoMark} aria-hidden="true">T</span>
          <span>
            <small>{company.nameEn}</small>
            {company.name}
          </span>
        </Link>
        <nav className={s.nav}>
          <a href="#services">事業内容</a>
          <a href="#numbers">数字で見る</a>
          <a href="#area">対応エリア</a>
          <a href="#works">施工実績</a>
          <a href="#news">お知らせ</a>
        </nav>
        <a href="#contact" className={s.headBtn}>お問い合わせ</a>
      </header>

      {/* ヒーロー：斜めパネルがスライドインし、道路の白線が手前に流れてくる */}
      <section className={s.hero}>
        <div className={s.panelA} aria-hidden="true" />
        <div className={s.panelB} aria-hidden="true" />
        <div className={s.panelC} aria-hidden="true" />
        <div className={s.heroInner}>
          <div className={s.heroText}>
            <p className={s.heroLabel}>土木・建築・公共インフラ</p>
            <h1 className={s.heroTitle}>
              地図に残る仕事を、
              <br />
              <span>まちの隣で。</span>
            </h1>
            <p className={s.heroLead}>
              道路・上下水道・造成から、オフィスビル・住宅まで。創業{stats[0].value}年、地域のインフラを支えてきた技術と、確かな施工管理でお応えします。
            </p>
            <div className={s.heroBtns}>
              <a href="#services" className={s.btnWhite}>事業内容を見る</a>
              <a href="#contact" className={s.btnLine}>ご相談・お見積り</a>
            </div>
          </div>
          <div className={s.heroArt}>
            <Illust src="construction/civil" alt="道路改良工事の現場（仮のイラスト）" className={s.heroPhoto} />
            <div className={s.heroBadge}>
              <strong>
                <CountUp to={stats[1].value} />
              </strong>
              <span>件の施工実績</span>
            </div>
          </div>
        </div>
        <svg className={s.road} viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="560,0 640,0 1200,220 0,220" className={s.roadBody} />
          <line x1="560" y1="0" x2="0" y2="220" className={s.roadEdge} />
          <line x1="640" y1="0" x2="1200" y2="220" className={s.roadEdge} />
          <line x1="600" y1="0" x2="600" y2="220" className={s.roadDash} />
          <line x1="580" y1="0" x2="300" y2="220" className={`${s.roadDash} ${s.roadDashThin}`} />
          <line x1="620" y1="0" x2="900" y2="220" className={`${s.roadDash} ${s.roadDashThin}`} />
        </svg>
      </section>

      <div className={s.ticker} aria-hidden="true">
        <div className={s.tickerTrack}>
          {[0, 1].map((k) => (
            <span key={k}>
              {["道路改良", "上下水道", "造成・護岸", "橋梁補修", "公共建築", "災害復旧", "ICT施工", "ドローン測量"].map((w) => (
                <em key={w}>{w}</em>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 事業内容 */}
      <section id="services" className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>SERVICE</p>
          <h2 className={s.h2}>事業内容</h2>
        </Reveal>
        <div className={s.svcGrid}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 110}>
              <article className={s.svcCard}>
                <Illust src={`construction/${v.img}`} alt={`${v.title}のイメージ（仮のイラスト）`} className={s.svcPhoto} />
                <div className={s.svcBody}>
                  <p className={s.svcNo}>
                    {v.no}
                    <span>{v.en}</span>
                  </p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 数字 */}
      <section id="numbers" className={s.numbers}>
        <div className={s.numbersInner}>
          <Reveal>
            <p className={`${s.eyebrow} ${s.eyebrowLight}`}>NUMBERS</p>
            <h2 className={`${s.h2} ${s.h2Light}`}>数字で見るテラス建設</h2>
          </Reveal>
          <div className={s.statGrid}>
            {stats.map((v, i) => (
              <Reveal key={v.label} delay={i * 120} variant="up">
                <div className={s.stat}>
                  <p className={s.statLabel}>{v.label}</p>
                  <p className={s.statValue}>
                    <CountUp to={v.value} duration={2000} />
                    <small>{v.unit}</small>
                  </p>
                  <span className={s.statBar} style={{ animationDelay: `${i * 0.3}s` }} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
          <p className={s.numbersNote}>{company.staff}</p>
        </div>
      </section>

      {/* 強み */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>STRENGTH</p>
          <h2 className={s.h2}>選ばれる3つの理由</h2>
        </Reveal>
        <div className={s.strGrid}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} delay={i * 140} variant="left">
              <div className={s.str}>
                <span className={s.strNo}>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 対応エリア */}
      <section id="area" className={s.area}>
        <div className={s.areaInner}>
          <Reveal variant="left" className={s.areaText}>
            <p className={s.eyebrow}>AREA</p>
            <h2 className={s.h2}>対応エリア</h2>
            <p>
              本社のあるサンプル区を中心に、車で1時間圏内の市区町村で施工しています。災害時は協定にもとづき、重機と人員をすぐに派遣できる体制を整えています。
            </p>
            <ul className={s.areaList}>
              {areas.map((a) => (
                <li key={a.name} className={a.main ? s.areaMain : undefined}>{a.name}</li>
              ))}
            </ul>
          </Reveal>
          <InView className={s.map}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={s.mapBg} aria-hidden="true">
              <path d="M0 64 C 20 58 30 70 48 62 S 76 56 100 66" className={s.mapRiver} />
              <path d="M10 0 L 40 100 M 0 30 L 100 44 M 60 0 L 82 100" className={s.mapRoad} />
              <circle cx="52" cy="50" r="34" className={s.mapRing} />
            </svg>
            {areas.map((a, i) => (
              <span
                key={a.name}
                className={`${s.pin} ${a.main ? s.pinMain : ""}`}
                style={{ left: `${a.x}%`, top: `${a.y}%`, transitionDelay: `${0.2 + i * 0.18}s` }}
              >
                <i aria-hidden="true" />
                {a.name}
              </span>
            ))}
          </InView>
        </div>
      </section>

      {/* 施工実績 */}
      <section id="works" className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>WORKS</p>
          <h2 className={s.h2}>施工実績</h2>
        </Reveal>
        <div className={s.workGrid}>
          {works.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 120} variant="zoom">
              <article className={s.work}>
                <Illust src={`construction/${w.img}`} alt={`${w.title}（仮のイラスト）`} className={s.workPhoto} />
                <div className={s.workBody}>
                  <p>
                    <span className={s.tag}>{w.cat}</span>
                    <span className={s.year}>{w.year}年竣工</span>
                  </p>
                  <h3>{w.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 流れ */}
      <section className={s.flowSec}>
        <div className={s.flowInner}>
          <Reveal>
            <p className={s.eyebrow}>FLOW</p>
            <h2 className={s.h2}>ご相談から引き渡しまで</h2>
          </Reveal>
          <ol className={s.flow}>
            {flow.map((f, i) => (
              <li key={f.step}>
                <Reveal delay={i * 120} variant="right">
                  <div className={s.flowItem}>
                    <span className={s.flowStep}>STEP {f.step}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* お知らせ */}
      <section id="news" className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>NEWS</p>
          <h2 className={s.h2}>お知らせ</h2>
        </Reveal>
        <ul className={s.news}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal delay={i * 80} variant="fade" className={s.newsRow}>
                <time>{n.date}</time>
                <span className={s.newsLabel}>{n.label}</span>
                <span>{n.title}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 問い合わせ */}
      <section id="contact" className={s.cta}>
        <div className={s.ctaStripes} aria-hidden="true" />
        <Reveal variant="zoom" className={s.ctaInner}>
          <p className={`${s.eyebrow} ${s.eyebrowLight}`}>CONTACT</p>
          <h2 className={s.ctaTitle}>工事のご相談・お見積りはお気軽に</h2>
          <p className={s.ctaTel}>
            <span>TEL</span>
            {company.tel}
          </p>
          <p className={s.ctaHours}>{company.hours}</p>
          <a href="#contact" className={s.btnWhite}>お問い合わせ</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div>
            <p className={s.footerName}>{company.name}</p>
            <p>{company.address}</p>
            <p>TEL {company.tel}</p>
          </div>
          <div>
            <p>創業 {company.founded}</p>
            <p>{company.license}</p>
          </div>
        </div>
        <p className={s.demoNote}>※デモ用の架空の会社です。社名・所在地・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
