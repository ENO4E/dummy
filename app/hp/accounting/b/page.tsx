import type { Metadata } from "next";
import Link from "next/link";
import s from "./b.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import { Heading, base, roman } from "./parts";
import { flow, news, office, prices, services, stats, strengths } from "../_shared/data";

export const metadata: Metadata = { title: "B案 Navy Prestige | ソラノ会計事務所（デモ）" };

function Emblem() {
  return (
    <div className={s.emblem} aria-hidden="true">
      <svg viewBox="0 0 200 200" className={s.emblemRing}>
        <defs>
          <path id="emblemCircle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" />
        <circle cx="100" cy="100" r="62" />
        <text>
          <textPath href="#emblemCircle">SORANO ACCOUNTING OFFICE · TRUST · INTEGRITY · SINCE 2010 ·</textPath>
        </text>
      </svg>
      <div className={s.emblemCore}>
        <span>Est.</span>
        <strong>2010</strong>
      </div>
    </div>
  );
}

export default function DesignB() {
  return (
    <>
      <section id="top" className={s.hero}>
        <svg className={s.heroLines} viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
          <path className={s.line1} d="M-20 480 C 300 420 520 520 820 380 S 1140 200 1240 220" />
          <path className={s.line2} d="M-20 540 C 260 500 600 580 900 440 S 1160 300 1240 320" />
          <path className={s.line3} d="M60 -20 V 620" />
          <path className={s.line4} d="M1140 -20 V 620" />
        </svg>
        <div className={s.heroInner}>
          <div className={s.heroText}>
            <p className={s.heroEn}>Integrity &amp; Tradition</p>
            <h1 className={s.heroTitle}>
              <span className={s.heroLine}>誠実な数字が、</span>
              <span className={s.heroLine}>百年続く経営を</span>
              <span className={s.heroLine}>支える。</span>
            </h1>
            <p className={s.heroLead}>
              {office.founded}の開業以来、地域の経営者とともに歩んでまいりました。税務・会計の確かな知見で、事業の今と次の世代を守ります。
            </p>
            <div className={s.heroBtns}>
              <a href="#contact" className={s.btnGold}>初回相談のご予約</a>
              <a href="#services" className={s.btnLine}>業務のご案内</a>
            </div>
          </div>
          <div className={s.heroArt}>
            <div className={s.frame}>
              <Illust src="accounting/consult" alt="面談でご相談を伺う税理士" className={s.heroImg} />
            </div>
            <Emblem />
          </div>
        </div>
        <p className={s.scroll} aria-hidden="true">Scroll</p>
      </section>

      <section id="about" className={s.stats}>
        <div className={s.statsInner}>
          {stats.map((v, i) => (
            <Reveal key={v.label} variant="up" delay={i * 120} className={s.stat}>
              <p className={s.statNum}>
                <CountUp to={v.value} duration={2200} />
                <small>{v.unit}</small>
              </p>
              <p className={s.statLabel}>{v.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className={s.section}>
        <Heading en="Our Services" ja="業務のご案内" />
        <div className={s.svcGrid}>
          {services.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={(i % 3) * 120}>
              <article className={s.svcCard}>
                <span className={s.svcNo}>{roman[i]}</span>
                <h3>{v.title}</h3>
                <p className={s.svcSummary}>{v.summary}</p>
                <p className={s.svcDetail}>{v.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className={s.moreWrap}>
          <Link href={`${base}services/`} className={s.more}>業務の詳細を見る</Link>
        </p>
      </section>

      <section className={s.dark}>
        <div className={s.darkInner}>
          <Reveal variant="left" className={s.darkArt}>
            <Illust src="accounting/handshake" alt="顧問契約を結ぶ握手" className={s.darkImg} />
          </Reveal>
          <div>
            <Heading en="Our Promise" ja="三つのお約束" />
            <ol className={s.promise}>
              {strengths.map((v, i) => (
                <Reveal key={v.title} variant="right" delay={i * 150}>
                  <li>
                    <span className={s.promiseNo}>{roman[i]}</span>
                    <div>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="fee" className={s.section}>
        <Heading en="Fee Schedule" ja="顧問報酬の目安" />
        <div className={s.feeGrid}>
          {prices.map((v, i) => (
            <Reveal key={v.plan} variant="zoom" delay={i * 150}>
              <div className={`${s.feeCard} ${i === 1 ? s.feeFeatured : ""}`}>
                {i === 1 && <span className={s.feeBadge}>Recommended</span>}
                <h3>{v.plan}</h3>
                <p className={s.feePrice}>{v.price}</p>
                <p className={s.feeNote}>{v.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.feeCaution}>※表示はデモ用の例です。業務内容に応じて事前に書面でお見積りいたします。</p>
      </section>

      <section className={s.office}>
        <Reveal variant="fade" className={s.officeText}>
          <p className={s.en}>Message</p>
          <h2 className={s.officeTitle}>「数字の向こうにある、<br />想いを聴く。」</h2>
          <p>
            決算書の数字は、経営者の皆さまが積み重ねてきた日々の記録です。私どもは、その一つひとつに耳を傾け、税の専門家として誠実にお応えすることを信条としております。
          </p>
          <p className={s.sign}>代表税理士　{office.representative}</p>
          <p className={s.moreLeft}>
            <Link href={`${base}about/`} className={s.more}>事務所案内・所員紹介</Link>
          </p>
        </Reveal>
        <Reveal variant="clip" className={s.officeArt}>
          <Illust src="accounting/city" alt="事務所のある街並み" className={s.officeImg} />
        </Reveal>
      </section>

      <section id="flow" className={s.section}>
        <Heading en="Process" ja="ご相談の流れ" />
        <ol className={s.flow}>
          {flow.map((v, i) => (
            <Reveal key={v.step} variant="up" delay={i * 150}>
              <li className={s.flowItem}>
                <span className={s.flowStep}>{v.step}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className={s.moreWrap}>
          <Link href={`${base}faq/`} className={s.more}>よくあるご質問・ご相談事例</Link>
        </p>
      </section>

      <section className={s.newsWrap}>
        <div className={s.newsInner}>
          <Heading en="Information" ja="お知らせ" />
          <ul className={s.news}>
            {news.map((v) => (
              <li key={v.title}>
                <time>{v.date}</time>
                <span className={s.newsLabel}>{v.label}</span>
                <span className={s.newsTitle}>{v.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
