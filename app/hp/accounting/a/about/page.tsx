import type { Metadata } from "next";
import styles from "../hp.module.css";
import { office, stats, strengths } from "../../_shared/data";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import CountUp from "../../../_shared/CountUp";
import { CtaBand, H2, PageHead } from "../parts";

export const metadata: Metadata = { title: "事務所案内" };

const rows: [string, string][] = [
  ["事務所名", office.name],
  ["代表", `税理士 ${office.representative}`],
  ["設立", office.founded],
  ["所在地", office.address],
  ["電話", office.tel],
  ["営業時間", office.hours],
  ["スタッフ", office.staff],
];

// 架空の沿革
const history = [
  { year: "2010", text: "代表の空野が開業。顧問先3社からのスタート。" },
  { year: "2015", text: "相続・事業承継の担当チームを設置。" },
  { year: "2020", text: "オンライン面談とクラウド会計の導入支援を開始。" },
  { year: "2026", text: "顧問先が300社を超える。" },
];

export default function About() {
  return (
    <>
      <PageHead title="事務所案内" en="About us" lead="地域の中小企業とともに歩んできた会計事務所です。" />

      <section className={styles.section}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <H2>代表あいさつ</H2>
          <Reveal variant="clip">
            <Illust src="accounting/team" alt="事務所のスタッフ" className={styles.aboutIllust} />
          </Reveal>
          <Reveal variant="up">
            <p>
              経営者の方の多くは、本業の傍らで経理や税金のことに頭を悩ませています。私たちは、その負担を少しでも軽くし、数字をもとに前向きな判断ができるようお手伝いすることを使命としています。
            </p>
            <p>
              申告書を作るだけの事務所ではなく、「何でも相談できる身近な存在」であり続けたいと考えています。どうぞお気軽にお声がけください。
            </p>
            <p className={styles.sign}>代表税理士　{office.representative}</p>
          </Reveal>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={`${styles.inner} ${styles.statsGrid}`}>
          {stats.map((st, i) => (
            <Reveal key={st.label} variant="up" delay={i * 120}>
              <div className={styles.stat}>
                <p className={styles.statValue}>
                  <CountUp to={st.value} />
                  <small>{st.unit}</small>
                </p>
                <p className={styles.statLabel}>{st.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <H2>大切にしていること</H2>
          <div className={styles.grid3}>
            {strengths.map((s, i) => (
              <Reveal key={s.title} variant="zoom" delay={i * 180}>
                <div className={`${styles.strength} ${styles.lift}`}>
                  <span className={styles.num}>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <H2>沿革</H2>
          <ol className={styles.history}>
            {history.map((h, i) => (
              <li key={h.year}>
                <Reveal variant="left" delay={i * 140} className={styles.historyRow}>
                  <span className={styles.historyYear}>{h.year}</span>
                  <p>{h.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <H2>事務所概要・アクセス</H2>
          <div className={styles.split}>
            <Reveal variant="up">
              <dl className={styles.dl}>
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal variant="zoom" delay={150}>
              <div className={styles.map} role="img" aria-label="事務所周辺の簡易地図（デモ）">
                <svg viewBox="0 0 400 300" className={styles.mapSvg} aria-hidden="true">
                  <path d="M0 110 H400 M0 220 H400 M120 0 V300 M290 0 V300" className={styles.mapRoad} />
                  <path d="M0 40 L400 170" className={styles.mapRail} />
                  <rect x="140" y="128" width="64" height="40" rx="6" className={styles.mapBlock} />
                  <rect x="30" y="130" width="70" height="70" rx="6" className={styles.mapBlock} />
                  <rect x="310" y="20" width="70" height="70" rx="6" className={styles.mapBlock} />
                </svg>
                <span className={styles.mapPin} aria-hidden="true" />
                <span className={styles.mapLabel}>デモ駅 徒歩5分</span>
              </div>
            </Reveal>
          </div>
          <p className={styles.note}>※ 地図はデモ用のイメージです。</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
