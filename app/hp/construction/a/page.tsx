import type { Metadata } from "next";
import { Dela_Gothic_One, Oswald, Noto_Sans_JP } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "A案 Steel Industrial | 株式会社テラス建設（デモ）" };

const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-dela" });
const oswald = Oswald({ weight: ["500", "700"], subsets: ["latin"], display: "swap", variable: "--font-oswald" });
const noto = Noto_Sans_JP({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

const words = ["NOW BUILDING", "安全第一", "SAFETY FIRST", "建築工事", "土木工事", "ZERO ACCIDENT", "地図に残る仕事", "リフォーム"];

function Stripe({ reverse = false }: { reverse?: boolean }) {
  return <div className={`${s.stripe} ${reverse ? s.stripeRev : ""}`} aria-hidden="true" />;
}

function Crane() {
  return (
    <svg className={s.crane} viewBox="0 0 420 460" aria-hidden="true">
      {/* 地面と土台 */}
      <rect x="60" y="430" width="120" height="18" fill="#0f172a" />
      {/* マスト（ラチス） */}
      <g stroke="#94a3b8" strokeWidth="5" fill="none">
        <path d="M100 430 V110 M140 430 V110" />
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d={`M100 ${430 - i * 32} L140 ${398 - i * 32} M140 ${430 - i * 32} L100 ${398 - i * 32}`} strokeWidth="3" />
        ))}
      </g>
      {/* 運転室 */}
      <rect x="92" y="92" width="56" height="30" fill="#22d3ee" stroke="#0f172a" strokeWidth="3" />
      <rect x="126" y="98" width="16" height="14" fill="#0f172a" />
      {/* 旋回するジブ */}
      <g className={s.jib}>
        <path d="M120 60 V92" stroke="#94a3b8" strokeWidth="6" />
        <g stroke="#94a3b8" strokeWidth="4" fill="none">
          <path d="M20 92 H400 M40 74 H400 M120 60 L400 74 M120 60 L20 74" />
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M${40 + i * 26} 92 L${53 + i * 26} 74 L${66 + i * 26} 92`} strokeWidth="2.5" />
          ))}
        </g>
        <rect x="10" y="90" width="44" height="30" fill="#0f172a" />
        <rect x="14" y="94" width="36" height="22" fill="none" stroke="#94a3b8" strokeWidth="2" />
        {/* トロリーと吊り荷 */}
        <rect x="310" y="92" width="26" height="10" fill="#0f172a" />
        <g className={s.load}>
          <path d="M323 102 V280" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M316 280 h14 v10 a7 7 0 1 1 -7 7" stroke="#0f172a" strokeWidth="4" fill="none" />
          <path d="M323 300 L283 330 M323 300 L363 330" stroke="#0f172a" strokeWidth="2" />
          <rect x="270" y="330" width="106" height="34" fill="#22d3ee" stroke="#0f172a" strokeWidth="3" />
          <path d="M270 347 H376" stroke="#0f172a" strokeWidth="2" />
          <text x="323" y="345" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">H-BEAM</text>
        </g>
      </g>
    </svg>
  );
}

export default function ConstructionA() {
  return (
    <div className={`${s.site} ${dela.variable} ${oswald.variable} ${noto.className}`}>
      <DemoBar industry="construction" current="a" />
      <Stripe />
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoMark}>T</span>
          <span>
            <small>{company.nameEn}</small>
            {company.name}
          </span>
        </a>
        <nav className={s.nav}>
          <a href="#services">事業内容</a>
          <a href="#numbers">数字</a>
          <a href="#works">施工実績</a>
          <a href="#flow">流れ</a>
          <a href="#news">お知らせ</a>
        </nav>
        <a href="#contact" className={s.headBtn}>お問い合わせ</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroGrid} aria-hidden="true" />
        <div className={s.heroText}>
          <p className={s.heroTag}><span>SINCE {company.founded.replace("年", "")}</span> 総合建設業</p>
          <h1 className={s.heroTitle}>
            <span>地図に残る</span>
            <span className={s.heroYellow}>仕事を、</span>
            <span>まちの隣で。</span>
          </h1>
          <p className={s.heroLead}>
            建築・土木・住宅・リフォーム。1級施工管理技士が現場に常駐し、工程・品質・安全を自社で管理する総合建設会社です。
          </p>
          <div className={s.heroBtns}>
            <a href="#works" className={s.btnY}>施工実績を見る →</a>
            <a href={`tel:${company.tel}`} className={s.btnLine}>TEL {company.tel}</a>
          </div>
        </div>
        <div className={s.heroArt}>
          <Illust src="construction/site" alt="建設中のビルの現場" className={s.heroPhoto} />
          <Crane />
          <div className={s.heroBadge}>
            <strong>0</strong>
            <span>直近3年<br />休業災害</span>
          </div>
        </div>
      </section>

      <Stripe reverse />
      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[...words, ...words].map((w, i) => (
            <span key={i}>{w}<i>▲</i></span>
          ))}
        </div>
      </div>

      <section id="services" className={s.section}>
        <Reveal variant="left">
          <h2 className={s.h2}><em>01</em>事業内容<small>OUR BUSINESS</small></h2>
        </Reveal>
        <div className={s.svc}>
          {services.map((v, i) => (
            <Reveal key={v.no} delay={i * 100}>
              <article className={s.svcCard}>
                <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcPhoto} />
                <div className={s.svcBody}>
                  <span className={s.svcNo}>{v.no}</span>
                  <p className={s.svcEn}>{v.en}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <span className={s.svcArrow} aria-hidden="true">→</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="numbers" className={s.numbers}>
        <div className={s.inner}>
          <Reveal variant="left">
            <h2 className={`${s.h2} ${s.h2Dark}`}><em>02</em>数字で見るテラス建設<small>BY THE NUMBERS</small></h2>
          </Reveal>
          <div className={s.stats}>
            {stats.map((v) => (
              <div key={v.label} className={s.stat}>
                <p className={s.statNum}>
                  <CountUp to={v.value} />
                  <small>{v.unit}</small>
                </p>
                <p className={s.statLabel}>{v.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Reveal variant="left">
          <h2 className={s.h2}><em>03</em>選ばれる理由<small>STRENGTH</small></h2>
        </Reveal>
        <div className={s.strong}>
          <Reveal variant="zoom" className={s.strongPhotoWrap}>
            <Illust src="construction/worker" alt="ヘルメットをかぶった作業員" className={s.strongPhoto} />
          </Reveal>
          <div className={s.strongList}>
            {strengths.map((v, i) => (
              <Reveal key={v.title} variant="right" delay={i * 120}>
                <div className={s.strongItem}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="works" className={s.worksSec}>
        <div className={s.inner}>
          <Reveal variant="left">
            <h2 className={`${s.h2} ${s.h2Light}`}><em>04</em>施工実績<small>WORKS</small></h2>
          </Reveal>
          <div className={s.works}>
            {works.map((w, i) => (
              <Reveal key={w.title} variant="up" delay={(i % 3) * 100}>
                <article className={s.work}>
                  <Illust src={`construction/${w.img}`} alt={w.title} className={s.workPhoto} />
                  <div className={s.workCap}>
                    <span className={s.workCat}>{w.cat}</span>
                    <span className={s.workYear}>{w.year}</span>
                    <h3>{w.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="flow" className={s.section}>
        <Reveal variant="left">
          <h2 className={s.h2}><em>05</em>工事の流れ<small>FLOW</small></h2>
        </Reveal>
        <div className={s.flow}>
          {flow.map((f, i) => (
            <Reveal key={f.step} variant="up" delay={i * 120}>
              <div className={s.flowItem}>
                <span className={s.flowStep}>STEP<b>{f.step}</b></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="news" className={s.section}>
        <Reveal variant="left">
          <h2 className={s.h2}><em>06</em>お知らせ<small>NEWS</small></h2>
        </Reveal>
        <ul className={s.news}>
          {news.map((n) => (
            <li key={n.title}>
              <time>{n.date}</time>
              <span className={s.newsLabel}>{n.label}</span>
              <p>{n.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <Stripe />
      <section id="contact" className={s.cta}>
        <Illust src="construction/team" alt="現場のチーム" className={s.ctaPhoto} />
        <div className={s.ctaInner}>
          <Reveal variant="zoom">
            <p className={s.ctaEn}>LET&apos;S BUILD TOGETHER</p>
            <h2 className={s.ctaTitle}>工事のご相談・お見積りは無料です</h2>
            <p className={s.ctaTel}>
              <span>TEL</span>
              {company.tel}
            </p>
            <p className={s.ctaHours}>{company.hours}</p>
            <a href={`tel:${company.tel}`} className={s.btnBlack}>電話で相談する →</a>
          </Reveal>
        </div>
      </section>
      <Stripe reverse />

      <footer className={s.footer}>
        <div className={s.footInner}>
          <div>
            <p className={s.footLogo}>{company.name}</p>
            <p>{company.address}</p>
            <p>TEL {company.tel}　{company.hours}</p>
          </div>
          <div>
            <p>創業 {company.founded}　社員 {company.staff}</p>
            <p>{company.license}</p>
          </div>
        </div>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
