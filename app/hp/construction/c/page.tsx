import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { M_PLUS_Rounded_1c, Zen_Maru_Gothic } from "next/font/google";
import s from "./c.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "C案 Stone & Forest | 株式会社テラス建設（デモ）" };

const rounded = M_PLUS_Rounded_1c({ weight: ["400", "500", "700", "800"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-rounded" });
const maru = Zen_Maru_Gothic({ weight: ["400", "500", "700"], subsets: ["latin"], preload: false, display: "swap" });

// 家づくり・リフォームを先に見せる並び
const svcOrder = ["03", "04", "01", "02"];
const svcList = svcOrder.map((no) => services.find((v) => v.no === no)!).filter(Boolean);
const svcLabel: Record<string, string> = { "03": "家づくり", "04": "住まいの手直し", "01": "まちの建物", "02": "まちの基盤" };
const svcColor = ["#e3ecea", "#e5e9ec", "#dde8ee", "#e8eef0"];
const homeWorks = [...works].sort((a, b) => Number(["住宅", "リフォーム"].includes(b.cat)) - Number(["住宅", "リフォーム"].includes(a.cat)));

const leaves = [
  { left: "6%", dur: "13s", delay: "0s", size: 26, color: "#2f7d73" },
  { left: "22%", dur: "17s", delay: "-6s", size: 20, color: "#5aa69b" },
  { left: "41%", dur: "15s", delay: "-2s", size: 30, color: "#1f5f5b" },
  { left: "58%", dur: "19s", delay: "-11s", size: 22, color: "#2f7d73" },
  { left: "74%", dur: "14s", delay: "-4s", size: 28, color: "#7fb8c4" },
  { left: "90%", dur: "18s", delay: "-9s", size: 20, color: "#5aa69b" },
];

function Leaf({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2 C 34 10 36 26 20 38 C 4 26 6 10 20 2 Z" fill={color} />
      <path d="M20 6 V36 M20 16 L28 11 M20 23 L12 17 M20 29 L27 24" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Hill({ fill, top = false }: { fill: string; top?: boolean }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={s.hill} style={top ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true">
      <path d="M0 60 C 200 10 380 10 560 50 S 900 100 1100 40 S 1340 20 1440 50 V90 H0 Z" fill={fill} />
    </svg>
  );
}

export default function ConstructionC() {
  return (
    <div className={`${s.site} ${rounded.variable} ${maru.className}`}>
      <DemoBar industry="construction" current="c" />

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoHouse} aria-hidden="true">
            <svg viewBox="0 0 40 40"><path d="M4 20 L20 6 L36 20 V36 H4 Z" /><path d="M16 36 V26 H24 V36" /></svg>
          </span>
          <span>
            <small>森と暮らす家づくり</small>
            テラス建設
          </span>
        </a>
        <nav className={s.nav}>
          <a href="#services">できること</a>
          <a href="#works">施工例</a>
          <a href="#flow">家づくりの流れ</a>
          <a href="#news">おしらせ</a>
        </nav>
        <a href="#contact" className={s.headBtn}>見学会・ご相談</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.leaves} aria-hidden="true">
          {leaves.map((l, i) => (
            <span key={i} className={s.leaf} style={{ left: l.left, width: l.size, height: l.size, "--dur": l.dur, "--delay": l.delay } as CSSProperties}>
              <Leaf color={l.color} />
            </span>
          ))}
        </div>
        <div className={s.heroText}>
          <p className={s.heroSub}>
            <span>地域の工務店</span>
            創業 {company.founded}
          </p>
          <h1 className={s.heroTitle}>
            森のやすらぎと、
            <br />
            <span className={s.mark}>48年の手しごと</span>で
            <br />
            家をつくる。
          </h1>
          <p className={s.heroLead}>
            注文住宅・木造の店舗・リフォーム。構造見学会で「見えなくなる部分」までご覧いただける家づくりを、まちの隣で続けています。
          </p>
          <div className={s.heroBtns}>
            <a href="#contact" className={s.btnWood}>構造見学会に行ってみる</a>
            <a href="#works" className={s.btnLine}>施工例を見る</a>
          </div>
        </div>
        <div className={s.heroArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <Illust src="construction/house" alt="木造2階建ての住まい" className={s.blobMain} />
          <Illust src="construction/renovation" alt="リフォーム中の室内" className={s.houseShape} />
          <span className={`${s.badge} ${s.b1}`}>自社の<br />大工さんが<br />施工</span>
          <span className={`${s.badge} ${s.b2}`}>10年<br />定期点検</span>
        </div>
      </section>

      <Hill fill="#e5e9ec" />
      <section id="services" className={`${s.band} ${s.kinari}`}>
        <div className={s.inner}>
          <Reveal>
            <h2 className={s.h2}>
              <small>WHAT WE DO</small>
              テラス建設にできること
            </h2>
          </Reveal>
          <div className={s.svc}>
            {svcList.map((v, i) => (
              <Reveal key={v.no} variant="up" delay={i * 120}>
                <article className={s.svcCard} style={{ background: svcColor[i] }}>
                  <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcPhoto} />
                  <p className={s.svcTag}>{svcLabel[v.no]}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Hill fill="#e5e9ec" top />

      <section className={s.section}>
        <div className={s.message}>
          <Reveal variant="zoom" className={s.msgArtWrap}>
            <Illust src="construction/team" alt="大工さんと現場監督" className={s.msgArt} />
          </Reveal>
          <div>
            <Reveal>
              <h2 className={`${s.h2} ${s.h2Left}`}>
                <small>OUR PROMISE</small>
                長く住むほど、<br />好きになる家を。
              </h2>
            </Reveal>
            <div className={s.promises}>
              {strengths.map((v, i) => (
                <Reveal key={v.title} variant="right" delay={i * 150}>
                  <div className={s.promise}>
                    <span className={s.promiseIcon} aria-hidden="true">{["匠", "地", "安"][i]}</span>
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
        <div className={s.stats}>
          {stats.map((v, i) => (
            <Reveal key={v.label} variant="zoom" delay={i * 120}>
              <div className={s.stat}>
                <p className={s.statNum}>
                  <CountUp to={v.value} />
                  <small>{v.unit}</small>
                </p>
                <p className={s.statLabel}>{v.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="works" className={`${s.band} ${s.woodBand}`}>
        <div className={s.inner}>
          <Reveal>
            <h2 className={`${s.h2} ${s.h2Light}`}>
              <small>WORKS</small>
              これまでの施工例
            </h2>
          </Reveal>
          <div className={s.works}>
            {homeWorks.map((w, i) => (
              <Reveal key={w.title} variant="up" delay={(i % 3) * 120}>
                <article className={s.work}>
                  <Illust src={`construction/${w.img}`} alt={w.title} className={s.workPhoto} />
                  <div className={s.workBody}>
                    <span className={s.workCat}>{w.cat}</span>
                    <h3>{w.title}</h3>
                    <p>{w.year}年 完成</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="flow" className={s.section}>
        <Reveal>
          <h2 className={s.h2}>
            <small>FLOW</small>
            家づくりの流れ
          </h2>
        </Reveal>
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step} className={s.flowItem}>
              {i < flow.length - 1 && (
                <Reveal variant="clip" delay={i * 350 + 250} className={s.flowLine}>
                  <span />
                </Reveal>
              )}
              <Reveal variant="zoom" delay={i * 350}>
                <span className={s.flowNum}>{Number(f.step)}</span>
              </Reveal>
              <Reveal variant="up" delay={i * 350 + 120}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="news" className={s.section}>
        <div className={s.newsBoard}>
          <h2 className={s.newsTitle}>おしらせ</h2>
          <ul className={s.news}>
            {news.map((n) => (
              <li key={n.title}>
                <time>{n.date}</time>
                <span>{n.label}</span>
                <p>{n.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Hill fill="#2f7d73" />
      <section id="contact" className={s.cta}>
        <div className={s.ctaInner}>
          <Reveal variant="zoom">
            <p className={s.ctaSub}>まずはお気軽に</p>
            <h2 className={s.ctaTitle}>家づくりのこと、<br />お茶でも飲みながら話しませんか。</h2>
            <p className={s.ctaText}>構造見学会・完成見学会を毎月ひらいています。土地探しやリフォームのご相談もどうぞ。</p>
            <p className={s.ctaTel}>☎ {company.tel}</p>
            <p className={s.ctaHours}>{company.hours}</p>
            <a href={`tel:${company.tel}`} className={s.btnWood}>電話で予約する</a>
          </Reveal>
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footName}>{company.name}</p>
        <p>{company.address}　TEL {company.tel}</p>
        <p>{company.license}</p>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・施工例はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
