import type { Metadata } from "next";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import Spotlight from "../Spotlight";
import Shell, { H2, SubHero } from "../Shell";
import { company, stats, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "会社概要 | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// 沿革（架空）
const history = [
  { year: "1978", text: "サンプル区で土木工事業として創業" },
  { year: "1991", text: "株式会社テラス建設に改組。建築工事に進出" },
  { year: "2004", text: "住宅・木造事業部を開設" },
  { year: "2015", text: "リフォーム事業部を開設" },
  { year: "2022", text: "ICT施工・ドローン測量を全現場に導入" },
  { year: "2026", text: "創業48年。施工実績が1,260件に" },
];

export default function ECompany() {
  return (
    <Shell current="company" introWord="COMPANY">
      <SubHero en="ABOUT US" ja="会社概要" crumb="COMPANY" lead="創業から48年。地図に残る仕事を、まちの隣で続けてきた会社のことをご紹介します。" />

      {/* メッセージ */}
      <section className={s.section}>
        <div className={s.message}>
          <Reveal variant="clip" className={s.messageArt}>
            <Illust src="construction/team" alt="社員の集合イラスト（仮）" className={s.messagePhoto} />
          </Reveal>
          <div>
            <Reveal variant="up">
              <p className={s.messageEn}>MESSAGE</p>
              <h2 className={s.messageTitle}>{company.catch}</h2>
            </Reveal>
            <Reveal variant="up" delay={150}>
              <p className={s.messageText}>
                私たちがつくる道路や建物は、完成した後も何十年とまちに残ります。だからこそ、見えなくなる部分にこそ手間をかけ、記録を残し、引き渡した後も点検に伺います。
              </p>
              <p className={s.messageText}>
                新しい技術を取り入れながらも、現場で一番大切なのは人です。安全に、誠実に、地域の皆さまに誇れる仕事を積み重ねてまいります。
              </p>
              <p className={s.messageSign}>
                代表取締役<span>見本 太郎</span><small>（架空の人物です）</small>
              </p>
            </Reveal>
          </div>
        </div>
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

      {/* 大切にしていること */}
      <section className={s.section}>
        <H2 en="VALUES" ja="大切にしていること" />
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

      {/* 会社概要 */}
      <section className={s.section}>
        <H2 en="PROFILE" ja="会社概要" />
        <dl className={s.profile}>
          {[
            ["会社名", `${company.name}（${company.nameEn}）`],
            ["所在地", company.address],
            ["電話番号", company.tel],
            ["営業時間", company.hours],
            ["創業", company.founded],
            ["社員数", company.staff],
            ["建設業許可", company.license],
            ["事業内容", "建築工事・土木工事・住宅・リフォーム"],
          ].map(([k, v], i) => (
            <Reveal key={k} delay={i * 60} variant="fade">
              <div className={s.profileRow}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* 沿革：線が伸びながら年が現れる */}
      <section className={s.flowSec}>
        <div className={s.section}>
          <H2 en="HISTORY" ja="沿革" />
          <ol className={s.history}>
            {history.map((h, i) => (
              <li key={h.year}>
                <Reveal variant="left" delay={i * 90} className={s.historyItem}>
                  <span className={s.historyYear}>{h.year}</span>
                  <p>{h.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* アクセス */}
      <section className={s.section}>
        <H2 en="ACCESS" ja="アクセス" />
        <div className={s.access}>
          <Reveal variant="zoom" className={s.accessMap}>
            <svg viewBox="0 0 400 260" aria-hidden="true">
              <defs>
                <pattern id="eGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0 H0 V20" fill="none" stroke="#262626" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="400" height="260" fill="url(#eGrid)" />
              <path d="M0 180 C 90 160 160 210 260 175 S 360 150 400 165" className={s.accessRiver} />
              <path d="M0 90 H400 M150 0 V260 M300 0 L250 260" className={s.accessRoad} />
              <path d="M60 90 H150 V140 H205" className={s.accessRoute} />
              <rect x="44" y="80" width="32" height="20" className={s.accessStation} />
              <text x="60" y="74" className={s.accessLabel}>サンプル駅</text>
              <circle cx="210" cy="140" r="9" className={s.accessPin} />
              <circle cx="210" cy="140" r="9" className={s.accessPing} />
              <text x="226" y="132" className={s.accessLabelNeon}>TERRACE</text>
            </svg>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <dl className={s.accessList}>
              <div><dt>本社</dt><dd>{company.address}</dd></div>
              <div><dt>電車</dt><dd>デモ線「サンプル駅」東口から徒歩7分（架空）</dd></div>
              <div><dt>お車</dt><dd>来客用駐車場 4台</dd></div>
              <div><dt>受付</dt><dd>{company.hours}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}
