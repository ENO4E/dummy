import type { Metadata } from "next";
import s from "../a.module.css";
import Shell, { H2, Stripe, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { company, stats } from "../../_shared/data";

export const metadata: Metadata = { title: "会社案内・アクセス | A案 Steel Industrial | 株式会社テラス建設（デモ）" };

// 沿革（架空）
const history = [
  { year: "1978", text: "サンプル区で土木工事業として創業" },
  { year: "1991", text: "株式会社テラス建設に改組。建築工事に進出" },
  { year: "2004", text: "住宅・木造事業部を開設" },
  { year: "2015", text: "リフォーム事業部を開設" },
  { year: "2022", text: "ICT施工・ドローン測量を全現場に導入" },
  { year: "2026", text: "創業48年。施工実績が1,260件に" },
];

// 有資格者と保有機械（架空）
const licenses = [
  { name: "1級施工管理技士（建築・土木）", n: 21 },
  { name: "一級建築士", n: 9 },
  { name: "2級施工管理技士", n: 14 },
  { name: "測量士", n: 3 },
];
const machines = ["0.45㎥ バックホウ（ICT対応）", "0.25㎥ バックホウ", "4tダンプ", "25tラフタークレーン（協力会社）", "測量用ドローン", "振動ローラー"];

export default function ACompany() {
  const outline: [string, string][] = [
    ["会社名", company.name],
    ["英文社名", company.nameEn],
    ["所在地", company.address],
    ["電話番号", company.tel],
    ["営業時間", company.hours],
    ["創業", company.founded],
    ["社員数", company.staff],
    ["建設業許可", company.license],
    ["事業内容", "建築工事・土木工事・住宅・リフォーム"],
  ];
  return (
    <Shell current="company">
      <SubHero
        no="02"
        en="COMPANY"
        title="会社案内・アクセス"
        crumb="会社案内・アクセス"
        lead="創業から48年、サンプル区・デモ市の工事を担ってきたテラス建設の会社情報と、事務所へのアクセスのご案内です。"
      />
      <Stripe reverse />

      <section className={s.section}>
        <H2 no="01" title="代表あいさつ" en="MESSAGE" />
        <div className={s.strong}>
          <Reveal variant="zoom" className={s.strongPhotoWrap}>
            <Illust src="construction/worker" alt="ヘルメットをかぶった代表（仮のイラスト）" className={s.strongPhoto} />
          </Reveal>
          <Reveal variant="right">
            <p className={s.quote}>{company.catch}</p>
            <p className={s.detailText}>
              私たちがつくる建物や道路は、完成したあとも何十年とまちに残ります。だからこそ、見えなくなる部分にこそ手間をかけ、記録を残し、引き渡したあとも点検に伺います。現場で働く全員が無事に家に帰ること。それが、いい仕事の最低条件だと考えています。
            </p>
            <p className={s.sign}>代表取締役　見本 太郎（架空）</p>
          </Reveal>
        </div>
      </section>

      <section className={s.numbers}>
        <div className={s.inner}>
          <H2 no="02" title="数字で見るテラス建設" en="BY THE NUMBERS" tone="dark" />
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
        <H2 no="03" title="会社概要" en="OUTLINE" />
        <Reveal variant="up">
          <dl className={s.outline}>
            {outline.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className={s.worksSec}>
        <div className={s.inner}>
          <H2 no="04" title="沿革" en="HISTORY" tone="light" />
          <ol className={s.history}>
            {history.map((h, i) => (
              <li key={h.year}>
                <Reveal variant="left" delay={i * 100}>
                  <span className={s.historyYear}>{h.year}</span>
                  <p>{h.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <H2 no="05" title="有資格者と保有機械" en="LICENSES & MACHINES" />
        <div className={s.lic}>
          <div className={s.licList}>
            {licenses.map((l, i) => (
              <Reveal key={l.name} variant="right" delay={i * 100}>
                <div className={s.licItem}>
                  <p>{l.name}</p>
                  <strong><CountUp to={l.n} /><small>名</small></strong>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal variant="up" delay={150}>
            <div className={s.machineBox}>
              <p className={s.machineHead}>主な保有機械</p>
              <ul className={s.checkList}>
                {machines.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <H2 no="06" title="アクセス" en="ACCESS" />
        <div className={s.access}>
          <Reveal variant="zoom" className={s.mapWrap}>
            <svg viewBox="0 0 600 380" className={s.map} role="img" aria-label="事務所周辺の略図（架空）">
              <rect width="600" height="380" className={s.mapBg} />
              <path d="M0 120 H600" className={s.mapRoad} />
              <path d="M0 120 H600" className={s.mapRoadLine} />
              <path d="M380 0 V380" className={s.mapRoad} />
              <path d="M380 0 V380" className={s.mapRoadLine} />
              <path d="M0 300 C 200 260 340 340 600 290" className={s.mapRiver} />
              <rect x="60" y="20" width="120" height="70" className={s.mapBlock} />
              <rect x="420" y="160" width="140" height="90" className={s.mapBlock} />
              <rect x="70" y="160" width="110" height="80" className={s.mapBlock} />
              <text x="120" y="60" className={s.mapText}>デモ駅</text>
              <text x="190" y="110" className={s.mapSmall}>サンプル通り</text>
              <g className={s.mapPin}>
                <path d="M300 200 c-22 0 -36 -16 -36 -34 c0 -22 16 -36 36 -36 s36 14 36 36 c0 18 -14 34 -36 34 Z" />
                <path d="M300 200 L300 232" />
                <text x="300" y="172" textAnchor="middle">T</text>
              </g>
              <text x="300" y="256" textAnchor="middle" className={s.mapText}>テラス建設</text>
            </svg>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <dl className={s.outline}>
              <div><dt>所在地</dt><dd>{company.address}</dd></div>
              <div><dt>最寄り駅</dt><dd>デモ駅から徒歩8分（架空）</dd></div>
              <div><dt>お車</dt><dd>敷地内に来客用駐車場3台</dd></div>
              <div><dt>受付時間</dt><dd>{company.hours}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
    </Shell>
  );
}
