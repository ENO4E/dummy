import type { Metadata } from "next";
import s from "../b.module.css";
import Shell, { Head, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { flow, services } from "../../_shared/data";

export const metadata: Metadata = { title: "事業内容 | B案 Architect | 株式会社テラス建設（デモ）" };

// 平面図（線画）
const plan = [
  "M20 30 H380 V230 H20 Z",
  "M20 120 H200 M200 30 V230 M280 120 V230 M200 170 H380",
  "M90 120 V100 M90 100 A 20 20 0 0 1 110 120",
  "M240 230 V210 M240 210 A 20 20 0 0 0 260 230",
  "M40 50 H180 V100 H40 Z",
  "M300 60 C 330 60 350 80 350 100",
  "M20 248 H380 M20 242 V254 M200 242 V254 M380 242 V254",
];

// 事業ごとの仕様（架空）
const spec: Record<string, [string, string][]> = {
  "01": [["用途", "事務所・店舗・集合住宅・工場"], ["構造", "RC造・S造・SRC造"], ["規模", "〜10階程度"]],
  "02": [["用途", "道路・上下水道・造成・護岸"], ["発注", "官公庁・民間"], ["技術", "ICT施工・ドローン測量"]],
  "03": [["用途", "注文住宅・木造の店舗"], ["構造", "木造在来工法"], ["性能", "耐震等級3・長期優良住宅"]],
  "04": [["用途", "住宅・マンション・オフィス"], ["内容", "水回り・内外装・耐震補強"], ["工法", "住みながら・営業しながら"]],
};

const approach = [
  { en: "Design", title: "設計", text: "一級建築士が敷地を読み、法規・予算・工程を踏まえた案を図面で示します。", path: "M10 50 L50 10 L90 50 M20 50 V90 H80 V50" },
  { en: "Engineering", title: "構造・設備", text: "構造計算と設備計画を同じチームで検討し、見えない部分の品質を決めます。", path: "M10 90 H90 M20 90 V30 M50 90 V10 M80 90 V30 M20 30 L50 10 L80 30" },
  { en: "Construction", title: "施工", text: "設計の意図を知る施工管理が現場に常駐し、図面どおりに仕上げます。", path: "M10 90 H90 M30 90 V40 H70 V90 M30 60 H70 M50 40 V20 M40 20 H60" },
];

const checks = [
  { value: 12, unit: "回", label: "1棟あたりの社内検査" },
  { value: 3, unit: "回", label: "第三者機関の検査" },
  { value: 2400, unit: "枚", label: "1現場の記録写真（平均）" },
];

const faq = [
  { q: "設計だけ、施工だけの依頼もできますか？", a: "はい。他社の設計図での施工や、設計のみのご相談もお受けしています。" },
  { q: "概算はどの段階で出せますか？", a: "敷地と延床面積の目安が分かれば、初回のお打ち合わせから2週間ほどで概算をお出しします。" },
  { q: "工事中に変更はできますか？", a: "工程に影響しない範囲で対応します。変更による費用と工期は、その都度書面でご確認いただきます。" },
];

export default function BServices() {
  return (
    <Shell current="services">
      <SubHero no="01" en="Services" title="事業内容" crumb="Services" lead="建築・土木・住宅・改修。設計の意図を一本の線から現場まで通す、4つの事業をご紹介します。" lines={plan} />

      <section className={s.section}>
        <Head no="01" en="Four Disciplines" title="4つの事業" />
        <div className={s.svcRows}>
          {services.map((v) => (
            <article key={v.no} className={s.svcRow}>
              <Reveal variant="clip" delay={100} className={s.svcRowArt}>
                <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcRowPhoto} />
              </Reveal>
              <div>
                <Reveal variant="fade"><p className={s.svcRowNo}>{v.no}</p></Reveal>
                <Reveal variant="up" delay={100}>
                  <h3 className={s.svcRowTitle}>
                    <span className={s.svcEn}>{v.en}</span>
                    {v.title}
                  </h3>
                  <p className={s.body}>{v.text}</p>
                </Reveal>
                <Reveal variant="fade" delay={250}>
                  <dl className={s.facts}>
                    {spec[v.no].map(([k, val]) => (
                      <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Head no="02" en="Design & Build" title="設計から施工まで、ひとつのチームで" />
        <div className={s.phil}>
          {approach.map((a, i) => (
            <Reveal key={a.en} variant="fade" delay={i * 200}>
              <div className={s.philItem}>
                <svg viewBox="0 0 100 100" className={s.icon} aria-hidden="true">
                  <path d={a.path} pathLength={1} />
                </svg>
                <p className={s.philIdx}>{a.en}</p>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.numbers}>
        {checks.map((v, i) => (
          <Reveal key={v.label} variant="fade" delay={i * 150} className={s.stat}>
            <p className={s.statNum}>
              <CountUp to={v.value} duration={2400} />
              <small>{v.unit}</small>
            </p>
            <span className={s.statRule} aria-hidden="true" />
            <p className={s.statLabel}>{v.label}</p>
          </Reveal>
        ))}
        <Reveal variant="fade" delay={450} className={s.stat}>
          <p className={s.statNote}>Quality is recorded, not promised.</p>
          <span className={s.statRule} aria-hidden="true" />
          <p className={s.statLabel}>検査の記録は、すべてお引き渡し時にお渡しします。</p>
        </Reveal>
      </section>

      <section className={s.section}>
        <Head no="03" en="Process" title="ご相談から引き渡しまで" />
        <div className={s.process}>
          {flow.map((f, i) => (
            <Reveal key={f.step} variant="fade" delay={i * 150}>
              <div className={s.step}>
                <span className={s.stepNo}>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Head no="04" en="Questions" title="よくあるご質問" />
        <div className={s.faq}>
          {faq.map((f, i) => (
            <Reveal key={f.q} variant="fade" delay={i * 120}>
              <details className={s.faqItem}>
                <summary>
                  <span className={s.faqQ}>Q.</span>
                  {f.q}
                </summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </Shell>
  );
}
