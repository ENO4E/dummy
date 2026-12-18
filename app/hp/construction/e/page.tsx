import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import s from "./e.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import ScrollShift from "./ScrollShift";
import Spotlight from "./Spotlight";
import Magnetic from "./Magnetic";
import Scramble from "./Scramble";
import Shell, { H2 } from "./Shell";
import { base } from "./nav";
import { company, flow, news, services, stats, strengths, works } from "../_shared/data";

export const metadata: Metadata = { title: "E案 Night Kinetic | 株式会社テラス建設（デモ）" };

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
    <Shell current="top" introWord="TERRACE">
      {/* ヒーロー：巨大な英字が一文字ずつ跳ね上がる */}
      <section className={s.hero}>
        <p className={s.heroMeta}>
          <Scramble text={`EST. ${company.founded.replace("年", "")}`} delay={2300} />
          <Scramble text="TOKYO / SAMPLE-KU" delay={2450} />
        </p>
        <div className={s.heroBeams} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ "--b": i } as CSSProperties} />
          ))}
          <i className={s.heroFloor} />
        </div>
        <h1 className={s.heroTitle}>
          {lines.map((l, i) => (
            <JumpText key={l} text={l} start={2.2 + i * 0.35} />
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
        <H2 en="SERVICE" ja="事業内容" />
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
        <p className={s.moreRow}>
          <Magnetic className={s.mag}>
            <Link href={`${base}services/`} className={s.more} data-cursor>
              <span>VIEW SERVICES</span>
              <i aria-hidden="true">→</i>
            </Link>
          </Magnetic>
        </p>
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
          <H2 en="WORKS" ja="施工実績" />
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
        <p className={`${s.moreRow} ${s.section}`}>
          <Magnetic className={s.mag}>
            <Link href={`${base}works/`} className={s.more} data-cursor>
              <span>ALL WORKS</span>
              <i aria-hidden="true">→</i>
            </Link>
          </Magnetic>
        </p>
      </section>

      {/* 強み */}
      <section className={s.section}>
        <H2 en="WHY TERRACE" ja="選ばれる理由" />
        <div className={s.strGrid}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} delay={i * 140} variant="up">
              <Spotlight className={s.str}>
                <span className={s.strNo}>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 流れ */}
      <section id="flow" className={s.flowSec}>
        <div className={s.section}>
          <H2 en="FLOW" ja="ご相談から引き渡しまで" />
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

      {/* 技術・DX への導線 */}
      <section className={s.recruitBand}>
        <Link href={`${base}technology/`} className={`${s.recruitLink} ${s.techBand}`} data-cursor>
          <span className={s.recruitEn}>DIGITAL SITE</span>
          <span className={s.recruitJa}>ICT建機・ドローン・BIM。現場を変える技術</span>
          <i aria-hidden="true">→</i>
        </Link>
      </section>

      {/* 採用への導線 */}
      <section className={s.recruitBand}>
        <Link href={`${base}recruit/`} className={s.recruitLink} data-cursor>
          <span className={s.recruitEn}>JOIN OUR TEAM</span>
          <span className={s.recruitJa}>施工管理・技能職を募集しています</span>
          <i aria-hidden="true">→</i>
        </Link>
      </section>

      {/* お知らせ */}
      <section id="news" className={s.section}>
        <H2 en="NEWS" ja="お知らせ" />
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
    </Shell>
  );
}
