import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Cormorant_Garamond, Inter, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./b.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "B案 Architect | 株式会社テラス建設（デモ）" };

const inter = Inter({ weight: ["200", "300", "400"], subsets: ["latin"], display: "swap", variable: "--font-inter" });
const corm = Cormorant_Garamond({ weight: ["300", "400"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", variable: "--font-corm" });
const zen = Zen_Kaku_Gothic_New({ weight: ["300", "400", "500"], subsets: ["latin"], preload: false, display: "swap" });

// 建物の立面図（線画）。順に線が引かれていく
const lines: string[] = [
  "M20 420 H580", // 地盤線
  "M120 420 V120 H360 V420", // 本体
  "M360 420 V200 H500 V420", // 低層棟
  "M100 120 H380", // 庇
  "M120 180 H360 M120 240 H360 M120 300 H360 M120 360 H360", // 床ライン
  "M150 135 V165 H210 V135 Z M270 135 V165 H330 V135 Z M150 195 V225 H210 V195 Z M270 195 V225 H330 V195 Z",
  "M150 255 V285 H210 V255 Z M270 255 V285 H330 V255 Z M150 315 V345 H210 V315 Z M270 315 V345 H330 V315 Z",
  "M215 420 V375 H265 V420", // エントランス
  "M380 230 H480 M380 280 H480 M380 330 H480 M380 380 H480", // 低層棟の水平線
  "M240 120 V60 M200 60 H280", // 塔屋
  "M120 440 V452 M360 440 V452 M500 440 V452 M120 446 H500", // 寸法線
  "M560 120 V420 M552 120 H568 M552 420 H568", // 高さ寸法
];

export default function ConstructionB() {
  return (
    <div className={`${s.site} ${inter.variable} ${corm.variable} ${zen.className}`}>
      <DemoBar industry="construction" current="b" />
      <div className={s.grid} aria-hidden="true" />

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoEn}>Terrace</span>
          <span className={s.logoJa}>{company.name}</span>
        </a>
        <nav className={s.nav}>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#works">Works</a>
          <a href="#process">Process</a>
          <a href="#news">News</a>
        </nav>
        <a href="#contact" className={s.headBtn}>Contact</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.label}>— Architecture &amp; Construction, est. {company.founded.replace("年", "")}</p>
          <h1 className={s.heroTitle}>
            地図に残る仕事を、
            <br />
            まちの隣で。
          </h1>
          <p className={s.heroEn}>Building what remains on the map.</p>
          <p className={s.heroLead}>
            設計の意図を、一本の線から現場まで。建築・土木・住宅・改修を、ひとつのチームで丁寧に仕上げます。
          </p>
          <a href="#works" className={s.textLink}>View Works <span aria-hidden="true">→</span></a>
        </div>
        <div className={s.heroDraw}>
          <svg viewBox="0 0 600 470" className={s.drawing} aria-hidden="true">
            {lines.map((d, i) => (
              <path key={i} d={d} pathLength={1} className={s.draw} style={{ "--d": `${0.3 + i * 0.28}s` } as CSSProperties} />
            ))}
            <text x="310" y="466" className={s.dim}>W 38,000</text>
            <text x="572" y="275" className={s.dim} transform="rotate(90 572 275)">H 31,500</text>
          </svg>
          <div className={s.compass} aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" />
              <circle cx="50" cy="50" r="30" strokeDasharray="2 4" />
              <path d="M50 4 V96 M4 50 H96" />
              <path d="M50 14 L56 50 L50 44 L44 50 Z" className={s.needle} />
              <text x="50" y="11" textAnchor="middle">N</text>
            </svg>
          </div>
          <p className={s.drawCap}>ELEVATION — S=1:200</p>
        </div>
      </section>

      <div className={s.ticker} aria-hidden="true">
        <div className={s.tickerTrack}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>Plan · Section · Elevation · Structure · Detail · Site · Plan · Section · Elevation · Structure · Detail · Site ·&nbsp;</span>
          ))}
        </div>
      </div>

      <section id="about" className={s.section}>
        <div className={s.about}>
          <Reveal variant="clip" className={s.aboutImg}>
            <Illust src="construction/blueprint" alt="図面を広げた打ち合わせ" className={s.aboutPhoto} />
          </Reveal>
          <div>
            <Reveal variant="fade"><p className={s.num}>01 / About</p></Reveal>
            <Reveal variant="up">
              <h2 className={s.h2}>線を引く人と、<br />建てる人が、同じ机にいる。</h2>
            </Reveal>
            <Reveal variant="up" delay={150}>
              <p className={s.body}>
                {company.staff}。設計と施工管理が日々同じ図面を囲み、意匠・構造・工程をひとつにまとめていきます。完成後に見えなくなる部分まで、記録に残してお渡しします。
              </p>
            </Reveal>
            <dl className={s.facts}>
              <div><dt>Founded</dt><dd>{company.founded}</dd></div>
              <div><dt>Staff</dt><dd>{company.staff}</dd></div>
              <div><dt>License</dt><dd>{company.license}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className={s.numbers}>
        {stats.map((v, i) => (
          <Reveal key={v.label} variant="fade" delay={i * 150} className={s.stat}>
            <p className={s.statNum}>
              <CountUp to={v.value} duration={2400} />
              <small>{v.unit}</small>
            </p>
            <span className={s.statRule} aria-hidden="true" />
            <p className={s.statLabel}>{v.label}</p>
          </Reveal>
        ))}
      </section>

      <section id="services" className={s.section}>
        <Reveal variant="fade"><p className={s.num}>02 / Services</p></Reveal>
        <Reveal variant="up"><h2 className={s.h2}>事業内容</h2></Reveal>
        <div className={s.svc}>
          {services.map((v, i) => (
            <Reveal key={v.no} variant="up" delay={i * 120}>
              <article className={s.svcItem}>
                <p className={s.svcNo}>{v.no}</p>
                <h3>
                  <span className={s.svcEn}>{v.en}</span>
                  {v.title}
                </h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="works" className={s.worksSec}>
        <div className={s.worksHead}>
          <div>
            <Reveal variant="fade"><p className={s.num}>03 / Works</p></Reveal>
            <Reveal variant="up"><h2 className={s.h2}>施工実績</h2></Reveal>
          </div>
          <p className={s.scrollHint}>Scroll <span aria-hidden="true">⟶</span></p>
        </div>
        <div className={s.gallery}>
          {works.map((w, i) => (
            <figure key={w.title} className={s.work}>
              <Reveal variant="clip" delay={i * 120}>
                <Illust src={`construction/${w.img}`} alt={w.title} className={s.workPhoto} />
              </Reveal>
              <figcaption>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{w.cat} / {w.year}</span>
                <strong>{w.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Reveal variant="fade"><p className={s.num}>04 / Philosophy</p></Reveal>
        <div className={s.phil}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} variant="fade" delay={i * 200}>
              <div className={s.philItem}>
                <p className={s.philIdx}>{["i.", "ii.", "iii."][i]}</p>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal variant="clip" className={s.wide}>
          <Illust src="construction/frame" alt="木造の骨組み" className={s.widePhoto} />
        </Reveal>
      </section>

      <section id="process" className={s.section}>
        <Reveal variant="fade"><p className={s.num}>05 / Process</p></Reveal>
        <Reveal variant="up"><h2 className={s.h2}>ご相談から引き渡しまで</h2></Reveal>
        <div className={s.process}>
          {flow.map((f, i) => (
            <Reveal key={f.step} variant="fade" delay={i * 150}>
              <div className={s.step}>
                <span className={s.stepNo}>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="news" className={s.section}>
        <Reveal variant="fade"><p className={s.num}>06 / News</p></Reveal>
        <ul className={s.news}>
          {news.map((n) => (
            <li key={n.title}>
              <time>{n.date}</time>
              <span>{n.label}</span>
              <p>{n.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className={s.contact}>
        <Reveal variant="fade">
          <p className={s.num}>07 / Contact</p>
          <h2 className={s.contactTitle}>Let&apos;s draw the first line.</h2>
          <p className={s.body}>計画の初期段階からご相談ください。敷地の確認、概算、工程の検討をお手伝いします。</p>
          <p className={s.tel}>{company.tel}</p>
          <p className={s.hours}>{company.hours}</p>
          <a href={`tel:${company.tel}`} className={s.btn}>電話で相談する</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div className={s.footRow}>
          <p className={s.logoEn}>Terrace</p>
          <p>{company.name}　{company.address}　TEL {company.tel}</p>
        </div>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
