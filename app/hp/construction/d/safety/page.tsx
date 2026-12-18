import type { CSSProperties } from "react";
import type { Metadata } from "next";
import s from "../d.module.css";
import Shell, { SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import InView from "../InView";
import Tilt from "../Tilt";
import { DemoNote } from "../parts";
import { stats, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "安全・品質 | D案 Civil Blue | 株式会社テラス建設（デモ）" };

// 取り組み・1日の流れ・検査・資格者（すべて架空）
const actions = [
  { en: "KY", title: "毎朝の危険予知活動", text: "その日の作業ごとに「どこに危険があるか」を全員で話し合い、対策を決めてから作業を始めます。" },
  { en: "PATROL", title: "月1回の安全パトロール", text: "役員と安全担当が全現場を回り、足場・重機・資材置き場を点検。指摘は写真付きで共有します。" },
  { en: "EDUCATION", title: "全社員の安全教育", text: "新人から協力会社の職人さんまで、年2回の安全大会と、重機・高所作業の講習を続けています。" },
  { en: "ICT", title: "見える化と見守り", text: "重機の接近を知らせるセンサーと、現場カメラで、事務所からも現場の安全を確かめています。" },
];

const day = [
  { time: "7:45", title: "朝礼・ラジオ体操", text: "体調を確かめ、その日の作業と注意点を全員で共有します。" },
  { time: "8:00", title: "危険予知（KY）", text: "作業班ごとに危険のポイントと対策を書き出します。" },
  { time: "10:00", title: "現場巡回", text: "所長が足場・開口部・重機の動線を見回ります。" },
  { time: "13:00", title: "昼礼・打ち合わせ", text: "午後の作業と、翌日の段取りを確かめます。" },
  { time: "16:30", title: "片付け・終礼", text: "整理整頓と火の元の確認。気づいたことを記録に残します。" },
];

const checks = [
  "配筋検査（コンクリートを打つ前に鉄筋の本数・間隔を確認）",
  "コンクリートの受け入れ検査（強度・温度・スランプ）",
  "社内検査（工事部とは別の品質管理室が実施）",
  "第三者検査機関による検査",
  "お客さま立ち会いの完了検査",
  "1年・5年・10年の定期点検",
];

const licenses = [
  { name: "1級施工管理技士", value: 21 },
  { name: "2級施工管理技士", value: 17 },
  { name: "一級建築士", value: 9 },
  { name: "車両系建設機械 運転資格", value: 26 },
  { name: "ドローン操縦の社内認定", value: 8 },
];
const maxLicense = Math.max(...licenses.map((l) => l.value));

export default function DSafety() {
  return (
    <Shell current="safety">
      <SubHero en="SAFETY & QUALITY" title="安全・品質" crumb="安全・品質" lead="事故のない現場と、何十年も使える品質。見えなくなる部分にこそ手間をかけるのが、テラス建設のやり方です。" />

      {/* 無災害の記録 */}
      <section className={s.section}>
        <div className={s.record}>
          <Reveal variant="zoom" className={s.flagWrap}>
            <div className={s.flag} aria-hidden="true">
              <span className={s.flagCross} />
              <span className={s.flagLamp} />
            </div>
            <p className={s.flagText}>安全第一</p>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <p className={s.eyebrow}>ZERO ACCIDENT</p>
            <h2 className={s.h2}>休業災害ゼロを続けています</h2>
            <div className={s.recordNums}>
              <p>
                <span>連続無災害</span>
                <strong>
                  <CountUp to={1096} duration={2200} />
                </strong>
                <small>日</small>
              </p>
              <p>
                <span>{stats[3].label}</span>
                <strong>
                  <CountUp to={stats[3].value} />
                </strong>
                <small>{stats[3].unit}</small>
              </p>
            </div>
            <p className={s.detailText}>{strengths[2].text}</p>
          </Reveal>
        </div>
      </section>

      {/* 取り組み */}
      <section className={s.numbers}>
        <div className={s.numbersInner}>
          <Reveal>
            <p className={`${s.eyebrow} ${s.eyebrowLight}`}>ACTION</p>
            <h2 className={`${s.h2} ${s.h2Light}`}>安全のための4つの取り組み</h2>
          </Reveal>
          <div className={s.techGrid}>
            {actions.map((t, i) => (
              <Reveal key={t.en} delay={i * 120}>
                <Tilt className={s.tilt}>
                  <div className={s.tech}>
                    <p className={s.techEn}>{t.en}</p>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 現場の1日：線が上から引かれ、時刻の点が順に灯る */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>A DAY ON SITE</p>
          <h2 className={s.h2}>現場の1日</h2>
        </Reveal>
        <InView className={s.day}>
          <ol>
            {day.map((d, i) => (
              <li key={d.time} className={s.dayItem} style={{ "--d": `${0.3 + i * 0.25}s` } as CSSProperties}>
                <span className={s.dayTime}>{d.time}</span>
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </InView>
      </section>

      {/* 品質検査：チェックが順に入る */}
      <section className={s.area}>
        <div className={s.areaInner}>
          <Reveal variant="left" className={s.areaText}>
            <p className={s.eyebrow}>QUALITY</p>
            <h2 className={s.h2}>6段階の品質チェック</h2>
            <p>
              工事を担当する部署とは別の「品質管理室」が検査を行い、すべての記録を写真付きで保管します。引き渡しの際には、見えなくなった部分の記録もお渡しします。
            </p>
          </Reveal>
          <InView className={s.checks}>
            <ul>
              {checks.map((c, i) => (
                <li key={c} style={{ "--d": `${0.2 + i * 0.22}s` } as CSSProperties}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="21" height="21" />
                    <path d="M6 12.5 L10.5 17 L18.5 7.5" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </InView>
        </div>
      </section>

      {/* 資格者：横棒が伸びる */}
      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>LICENSE</p>
          <h2 className={s.h2}>資格をもつ社員</h2>
        </Reveal>
        <InView className={s.bars}>
          {licenses.map((l, i) => (
            <div key={l.name} className={s.barRow}>
              <p>{l.name}</p>
              <div className={s.barTrack}>
                <span style={{ "--w": l.value / maxLicense, transitionDelay: `${0.15 + i * 0.15}s` } as CSSProperties} />
              </div>
              <b>
                {l.value}
                <small>名</small>
              </b>
            </div>
          ))}
        </InView>
        <DemoNote>※人数・日数はデモ用の架空のものです。資格の取得費用は会社が全額負担しています。</DemoNote>
      </section>
    </Shell>
  );
}
