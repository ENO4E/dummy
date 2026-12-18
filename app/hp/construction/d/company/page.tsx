import type { Metadata } from "next";
import s from "../d.module.css";
import Shell, { SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { areas } from "../areas";
import { company, stats, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "会社概要・アクセス | D案 Civil Blue | 株式会社テラス建設（デモ）" };

// 沿革（架空）
const history = [
  { year: "1978", text: "サンプル区で土木工事業として創業" },
  { year: "1991", text: "株式会社テラス建設に改組。建築工事に進出" },
  { year: "2004", text: "住宅・木造事業部を開設" },
  { year: "2015", text: "リフォーム事業部を開設。ISO9001 認証取得（デモ用の例示）" },
  { year: "2022", text: "ICT施工・ドローン測量を全現場に導入" },
  { year: "2026", text: "創業48年。施工実績が1,260件に" },
];

export default function DCompany() {
  return (
    <Shell current="company">
      <SubHero en="COMPANY" title="会社概要・アクセス" crumb="会社概要・アクセス" lead="創業から地域の工事を担ってきたテラス建設の、会社の情報とアクセスのご案内です。" />

      {/* 代表あいさつ */}
      <section className={s.section}>
        <div className={s.greet}>
          <Reveal variant="left" className={s.greetArt}>
            <Illust src="construction/team" alt="社員の集合イラスト（仮）" className={s.greetPhoto} />
          </Reveal>
          <Reveal variant="up" delay={150}>
            <p className={s.eyebrow}>MESSAGE</p>
            <h2 className={s.h2}>{company.catch}</h2>
            <p className={s.detailText}>
              私たちがつくる道路や建物は、完成した後も何十年とまちに残ります。だからこそ、見えなくなる部分にこそ手間をかけ、記録を残し、引き渡した後も点検に伺います。地域の皆さまに「テラス建設に頼んでよかった」と言っていただける仕事を、これからも一つずつ積み重ねてまいります。
            </p>
            <p className={s.sign}>代表取締役　見本 太郎（架空）</p>
          </Reveal>
        </div>
      </section>

      {/* 数字 */}
      <section className={s.numbers}>
        <div className={s.numbersInner}>
          <div className={s.statGrid}>
            {stats.map((v, i) => (
              <Reveal key={v.label} delay={i * 120} variant="up">
                <div className={s.stat}>
                  <p className={s.statLabel}>{v.label}</p>
                  <p className={s.statValue}>
                    <CountUp to={v.value} duration={2000} />
                    <small>{v.unit}</small>
                  </p>
                  <span className={s.statBar} style={{ animationDelay: `${i * 0.3}s` }} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 会社概要 */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>PROFILE</p>
          <h2 className={s.h2}>会社概要</h2>
        </Reveal>
        <Reveal variant="fade">
          <dl className={s.profile}>
            <div><dt>会社名</dt><dd>{company.name}（{company.nameEn}）</dd></div>
            <div><dt>所在地</dt><dd>{company.address}</dd></div>
            <div><dt>電話番号</dt><dd>{company.tel}</dd></div>
            <div><dt>営業時間</dt><dd>{company.hours}</dd></div>
            <div><dt>創業</dt><dd>{company.founded}</dd></div>
            <div><dt>社員数</dt><dd>{company.staff}</dd></div>
            <div><dt>建設業許可</dt><dd>{company.license}</dd></div>
            <div><dt>事業内容</dt><dd>建築工事・土木工事・住宅・リフォーム</dd></div>
            <div><dt>大切にしていること</dt><dd>{strengths.map((v) => v.title).join("／")}</dd></div>
          </dl>
        </Reveal>
      </section>

      {/* 沿革 */}
      <section className={s.flowSec}>
        <div className={s.flowInner}>
          <Reveal>
            <p className={s.eyebrow}>HISTORY</p>
            <h2 className={s.h2}>沿革</h2>
          </Reveal>
          <ol className={s.history}>
            {history.map((h, i) => (
              <li key={h.year}>
                <Reveal variant="left" delay={i * 100}>
                  <div className={s.historyItem}>
                    <span className={s.historyYear}>{h.year}</span>
                    <p>{h.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* アクセス */}
      <section className={s.area}>
        <div className={s.areaInner}>
          <Reveal variant="left" className={s.areaText}>
            <p className={s.eyebrow}>ACCESS</p>
            <h2 className={s.h2}>アクセス</h2>
            <dl className={s.access}>
              <div><dt>本社</dt><dd>{company.address}</dd></div>
              <div><dt>電車</dt><dd>デモ線「サンプル駅」東口から徒歩7分（架空）</dd></div>
              <div><dt>お車</dt><dd>来客用駐車場 4台あり</dd></div>
              <div><dt>受付</dt><dd>{company.hours}</dd></div>
            </dl>
          </Reveal>
          <InView className={s.map}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={s.mapBg} aria-hidden="true">
              <path d="M0 64 C 20 58 30 70 48 62 S 76 56 100 66" className={s.mapRiver} />
              <path d="M10 0 L 40 100 M 0 30 L 100 44 M 60 0 L 82 100" className={s.mapRoad} />
              <circle cx="52" cy="50" r="34" className={s.mapRing} />
            </svg>
            {areas.map((a, i) => (
              <span
                key={a.name}
                className={`${s.pin} ${a.main ? s.pinMain : ""}`}
                style={{ left: `${a.x}%`, top: `${a.y}%`, transitionDelay: `${0.2 + i * 0.18}s` }}
              >
                <i aria-hidden="true" />
                {a.main ? "本社（サンプル区）" : a.name}
              </span>
            ))}
          </InView>
        </div>
      </section>
    </Shell>
  );
}
