import type { Metadata } from "next";
import Link from "next/link";
import s from "./c.module.css";
import Shell, { Hill, Leaves, base } from "./Shell";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "C案 Stone & Forest | 株式会社テラス建設（デモ）" };

// 家づくり・リフォームを先に見せる並び
const svcOrder = ["03", "04", "01", "02"];
const svcList = svcOrder.map((no) => services.find((v) => v.no === no)!).filter(Boolean);
const svcLabel: Record<string, string> = { "03": "家づくり", "04": "住まいの手直し", "01": "まちの建物", "02": "まちの基盤" };
const svcColor = ["#e3ecea", "#e5e9ec", "#dde8ee", "#e8eef0"];
const homeWorks = [...works].sort((a, b) => Number(["住宅", "リフォーム"].includes(b.cat)) - Number(["住宅", "リフォーム"].includes(a.cat)));

export default function ConstructionC() {
  return (
    <Shell current="top">
      <section id="top" className={s.hero}>
        <Leaves />
        <div className={s.clouds} aria-hidden="true">
          <span className={s.cloud} />
          <span className={`${s.cloud} ${s.cloud2}`} />
        </div>
        <div className={s.heroText}>
          <p className={s.heroSub}>
            <span>地域の工務店</span>
            創業 {company.founded}
          </p>
          <h1 className={s.heroTitle}>
            <span className={s.line}>森のやすらぎと、</span>
            <span className={s.line}><span className={s.mark}>48年の手しごと</span>で</span>
            <span className={s.line}>家をつくる。</span>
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
          <svg className={s.sun} viewBox="0 0 200 200" aria-hidden="true">
            <g className={s.sunRays}>
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x="97" y="6" width="6" height="26" rx="3" transform={`rotate(${i * 30} 100 100)`} />
              ))}
            </g>
            <circle cx="100" cy="100" r="44" />
          </svg>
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
                <Link href={`${base}services/#svc-${v.no}`} className={s.svcCard} style={{ background: svcColor[i] }}>
                  <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcPhoto} />
                  <p className={s.svcTag}>{svcLabel[v.no]}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <span className={s.svcPill} aria-hidden="true">くわしく →</span>
                </Link>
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
            <Link href={`${base}company/`} className={`${s.btnLine} ${s.msgLink}`}>会社案内・スタッフ紹介へ</Link>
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
                <Link href={`${base}works/`} className={s.work}>
                  <Illust src={`construction/${w.img}`} alt={w.title} className={s.workPhoto} />
                  <span className={s.workStamp} aria-hidden="true">見る</span>
                  <div className={s.workBody}>
                    <span className={s.workCat}>{w.cat}</span>
                    <h3>{w.title}</h3>
                    <p>{w.year}年 完成</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className={s.more}>
            <Link href={`${base}works/`} className={s.btnWhite}>施工例とお客様の声をもっと見る</Link>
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

    </Shell>
  );
}
