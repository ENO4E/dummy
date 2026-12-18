import type { Metadata } from "next";
import { Inter, Space_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./c.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import Tilt from "./Tilt";
import { flow, news, office, prices, services, stats, strengths } from "../_shared/data";

export const metadata: Metadata = { title: "C案 Startup Gradient | ソラノ会計事務所（デモ）" };

const grotesk = Space_Grotesk({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const zen = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

const icons = ["📊", "🧾", "🚀", "🌱", "☁️", "💴"];
// 創業支援を先頭に並べ替える
const ordered = [services[2], ...services.filter((_, i) => i !== 2)];
const orderedIcons = [icons[2], ...icons.filter((_, i) => i !== 2)];

const startupSteps = [
  { label: "Day 0", title: "法人化の判断", text: "個人と法人、どちらが得かをシミュレーション。" },
  { label: "Week 1", title: "設立・届出", text: "定款作成のサポートと、税務署などへの届出。" },
  { label: "Month 1", title: "創業融資", text: "事業計画づくりと、金融機関との面談の準備。" },
  { label: "Year 1", title: "最初の決算", text: "クラウド会計で記帳を仕組み化し、初年度の決算まで。" },
];

export default function DesignC() {
  return (
    <div className={`${s.site} ${zen.className} ${grotesk.variable} ${inter.variable}`}>
      <DemoBar industry="accounting" current="c" />

      <div className={s.aurora} aria-hidden="true">
        <span className={s.blob1} />
        <span className={s.blob2} />
        <span className={s.blob3} />
      </div>

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoMark} aria-hidden="true" />
          <span>
            SORANO<em>.tax</em>
            <small>{office.name}</small>
          </span>
        </a>
        <nav className={s.nav}>
          <a href="#services">Services</a>
          <a href="#startup">Startup</a>
          <a href="#pricing">Pricing</a>
          <a href="#flow">Flow</a>
          <a href="#contact" className={s.btnGrad}>無料で相談する</a>
        </nav>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.pill}><span className={s.dot} />創業・スタートアップ支援に強い会計事務所</p>
          <h1 className={s.heroTitle}>
            はじめての経営に、
            <br />
            <span className={s.gradText}>頼れるCFO</span>を。
          </h1>
          <p className={s.heroLead}>
            会社設立から創業融資、クラウド会計の導入まで。数字のことは私たちに任せて、あなたはプロダクトと顧客に集中してください。
          </p>
          <div className={s.heroBtns}>
            <a href="#contact" className={s.btnGrad}>30分の無料相談を予約 →</a>
            <a href="#startup" className={s.btnGhost}>創業支援を見る</a>
          </div>
          <ul className={s.heroTags}>
            <li>オンライン完結</li>
            <li>チャットで相談OK</li>
            <li>クラウド会計対応</li>
          </ul>
        </div>

        <div className={s.heroArt}>
          <div className={`${s.glass} ${s.heroMain}`}>
            <Illust src="accounting/laptop" alt="ノートパソコンで経営状況を確認する様子" className={s.heroImg} />
          </div>
          <div className={`${s.glass} ${s.float1}`}>
            <span className={s.floatIcon}>🚀</span>
            <div>
              <small>創業融資</small>
              <strong>事業計画OK</strong>
            </div>
          </div>
          <div className={`${s.glass} ${s.float2}`}>
            <small>今月の売上</small>
            <strong className={s.floatNum}>+128%</strong>
            <svg viewBox="0 0 120 40" className={s.spark} aria-hidden="true">
              <polyline points="0,34 20,28 40,30 60,18 80,20 100,8 120,4" />
            </svg>
          </div>
          <div className={`${s.glass} ${s.float3}`}>
            <span className={s.check}>✓</span>
            <small>電子帳簿保存法 対応済み</small>
          </div>
        </div>
      </section>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[0, 1].map((k) => (
            <span key={k} className={s.marqueeSet}>
              {services.map((v) => (
                <span key={v.title}>{v.title}<i>✦</i></span>
              ))}
              <span>Startup Friendly<i>✦</i></span>
            </span>
          ))}
        </div>
      </div>

      <section className={s.stats}>
        {stats.map((v, i) => (
          <Reveal key={v.label} variant="zoom" delay={i * 100}>
            <Tilt className={`${s.glass} ${s.stat}`} max={14}>
              <p className={s.statNum}>
                <CountUp to={v.value} />
                <small>{v.unit}</small>
              </p>
              <p className={s.statLabel}>{v.label}</p>
            </Tilt>
          </Reveal>
        ))}
      </section>

      <section id="services" className={s.section}>
        <Reveal variant="up" className={s.head}>
          <p className={s.kicker}>/ Services</p>
          <h2 className={s.h2}>
            成長のフェーズに合わせて、
            <br />
            <span className={s.gradText}>必要なサポートだけ</span>を。
          </h2>
        </Reveal>
        <div className={s.svcGrid}>
          {ordered.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={(i % 3) * 100}>
              <Tilt className={`${s.glass} ${s.svcCard} ${i === 0 ? s.svcFeatured : ""}`}>
                <span className={s.svcIcon} aria-hidden="true">{orderedIcons[i]}</span>
                {i === 0 && <span className={s.badge}>人気No.1</span>}
                <h3>{v.title}</h3>
                <p className={s.svcSummary}>{v.summary}</p>
                <p className={s.svcDetail}>{v.detail}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="startup" className={s.startup}>
        <div className={s.startupInner}>
          <Reveal variant="left" className={s.startupText}>
            <p className={s.kicker}>/ Startup Program</p>
            <h2 className={s.h2Light}>
              設立から最初の決算まで、
              <br />
              ワンチームで伴走。
            </h2>
            <p className={s.startupLead}>
              起業したばかりの1年目は、決めることだらけ。法人化のタイミング、融資、経理の仕組みづくりまで、担当者がチャットで即レスします。
            </p>
            <Illust src="accounting/seminar" alt="創業セミナーの様子" className={s.startupImg} />
          </Reveal>
          <ol className={s.timeline}>
            {startupSteps.map((v, i) => (
              <Reveal key={v.label} variant="right" delay={i * 140}>
                <li>
                  <span className={s.tlLabel}>{v.label}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.why}>
          <Reveal variant="zoom" className={s.whyArt}>
            <div className={s.ring} aria-hidden="true" />
            <Illust src="accounting/team" alt="ソラノ会計事務所のチーム" className={s.whyImg} />
          </Reveal>
          <div>
            <Reveal variant="up">
              <p className={s.kicker}>/ Why us</p>
              <h2 className={s.h2}>選ばれる<span className={s.gradText}>3つの理由</span></h2>
            </Reveal>
            <div className={s.whyList}>
              {strengths.map((v, i) => (
                <Reveal key={v.title} variant="up" delay={i * 120}>
                  <div className={`${s.glass} ${s.whyItem}`}>
                    <span className={s.whyNo}>0{i + 1}</span>
                    <div>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className={s.section}>
        <Reveal variant="up" className={s.head}>
          <p className={s.kicker}>/ Pricing</p>
          <h2 className={s.h2}>シンプルな<span className={s.gradText}>料金プラン</span></h2>
        </Reveal>
        <div className={s.priceGrid}>
          {prices.map((v, i) => (
            <Reveal key={v.plan} variant="up" delay={i * 120}>
              <Tilt className={`${s.priceCard} ${i === 1 ? s.priceHot : ""}`} max={8}>
                {i === 1 && <span className={s.badge}>おすすめ</span>}
                <h3>{v.plan}</h3>
                <p className={s.price}>{v.price}</p>
                <p className={s.priceNote}>{v.note}</p>
                <a href="#contact" className={i === 1 ? s.btnGrad : s.btnGhost}>相談してみる</a>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className={s.caution}>※料金はデモ用の例示です。</p>
      </section>

      <section id="flow" className={s.section}>
        <Reveal variant="up" className={s.head}>
          <p className={s.kicker}>/ Flow</p>
          <h2 className={s.h2}>ご契約までの<span className={s.gradText}>4ステップ</span></h2>
        </Reveal>
        <ol className={s.flow}>
          {flow.map((v, i) => (
            <Reveal key={v.step} variant="up" delay={i * 120}>
              <li className={`${s.glass} ${s.flowItem}`}>
                <span className={s.flowStep}>{v.step}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <Reveal variant="up" className={s.head}>
          <p className={s.kicker}>/ News</p>
          <h2 className={s.h2}>お知らせ</h2>
        </Reveal>
        <ul className={s.news}>
          {news.map((v) => (
            <li key={v.title} className={s.glass}>
              <time>{v.date}</time>
              <span className={s.newsLabel}>{v.label}</span>
              <a href="#top">{v.title}</a>
              <span className={s.arrow} aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className={s.cta}>
        <Reveal variant="zoom" className={s.ctaBox}>
          <h2>さあ、はじめよう。</h2>
          <p>初回30分のオンライン相談は無料。設立前のご相談も歓迎です。</p>
          <div className={s.ctaBtns}>
            <a href="#top" className={s.btnWhite}>無料相談を予約する</a>
            <span className={s.ctaTel}>TEL {office.tel}</span>
          </div>
          <p className={s.ctaHours}>{office.hours}</p>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <p className={s.footLogo}>SORANO<em>.tax</em></p>
        <p>{office.name}　{office.address}</p>
        <p className={s.demo}>※デモ用の架空の会社です。名称・住所・電話番号・数値はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
