import type { Metadata } from "next";
import s from "../a.module.css";
import Shell, { H2, Stripe, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { flow, services } from "../../_shared/data";

export const metadata: Metadata = { title: "事業内容 | A案 Steel Industrial | 株式会社テラス建設（デモ）" };

// 事業ごとの主な工事（架空）
const detail: Record<string, { items: string[]; scale: string }> = {
  "01": { items: ["事務所ビル・テナントビル", "店舗・商業施設", "集合住宅・社員寮", "工場・物流倉庫", "保育園・福祉施設"], scale: "RC造・S造 〜10階程度" },
  "02": { items: ["道路改良・舗装", "上下水道の布設替え", "宅地造成・擁壁", "河川護岸・水路", "災害復旧工事"], scale: "公共工事・民間造成" },
  "03": { items: ["木造注文住宅", "木造の店舗・事務所", "構造見学会の開催", "長期優良住宅の申請", "耐震等級3の設計"], scale: "木造2〜3階建て" },
  "04": { items: ["キッチン・浴室など水回り", "外壁塗装・屋根の葺き替え", "耐震診断・耐震補強", "オフィス・店舗の改装", "マンション共用部の改修"], scale: "住みながら・営業しながら" },
};

const safety = [
  { title: "朝礼とKY活動", text: "毎朝、その日の作業の危険を全員で洗い出してから作業を始めます。" },
  { title: "ICT建機", text: "マシンガイダンス付きの重機で、人が重機に近づく作業そのものを減らしています。" },
  { title: "ドローン測量", text: "高所や法面の測量を空から行い、危険な場所に人が立ち入らない現場をつくります。" },
  { title: "月1回の安全パトロール", text: "社長と安全担当が全現場を回り、足場・養生・整理整頓を点検します。" },
];

const ict = [
  { value: 100, unit: "%", label: "ICT施工の導入現場" },
  { value: 12, unit: "台", label: "マシンガイダンス付き重機" },
  { value: 4, unit: "機", label: "測量用ドローン" },
  { value: 36, unit: "時間", label: "1人あたりの年間安全教育" },
];

const faq = [
  { q: "小さな工事でも相談できますか？", a: "はい。手すりの取り付けや外構の一部など、小さな工事からお受けしています。まずは現地を拝見します。" },
  { q: "見積りに費用はかかりますか？", a: "現地調査とお見積りは無料です。図面がない建物でも、現地で採寸してお見積りします。" },
  { q: "工事中の近隣へのあいさつは？", a: "着工前に担当者が近隣を回り、工程と作業時間をご説明します。工事中の窓口も弊社が受け持ちます。" },
  { q: "引き渡し後の点検はありますか？", a: "1年・5年・10年の定期点検を行います。急な不具合には、地域の拠点からすぐに伺います。" },
];

export default function AServices() {
  return (
    <Shell current="services">
      <SubHero
        no="01"
        en="SERVICES"
        title="事業内容"
        crumb="事業内容"
        lead="建築・土木・住宅・リフォーム。規模の大小を問わず、1級施工管理技士が現場に常駐して工程・品質・安全を自社で管理します。"
      />
      <Stripe reverse />

      <section className={s.section}>
        <H2 no="01" title="4つの事業" en="OUR BUSINESS" />
        <div className={s.detailList}>
          {services.map((v, i) => (
            <article key={v.no} id={`svc-${v.no}`} className={`${s.detail} ${i % 2 ? s.detailRev : ""}`}>
              <Reveal variant={i % 2 ? "right" : "left"} className={s.detailArt}>
                <Illust src={`construction/${v.img}`} alt={v.title} className={s.detailPhoto} />
                <span className={s.detailNo}>{v.no}</span>
              </Reveal>
              <Reveal variant="up" delay={150}>
                <p className={s.svcEn}>{v.en}</p>
                <h3 className={s.detailTitle}>{v.title}</h3>
                <p className={s.detailText}>{v.text}</p>
                <p className={s.detailScale}><span>対応規模</span>{detail[v.no].scale}</p>
                <ul className={s.checkList}>
                  {detail[v.no].items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className={s.worksSec}>
        <div className={s.inner}>
          <H2 no="02" title="施工体制" en="OUR TEAM ON SITE" tone="light" />
          <div className={s.org}>
            {[
              { role: "現場代理人", en: "SITE MANAGER", text: "1級施工管理技士。工事の全体に責任を持ち、お客様の窓口になります。" },
              { role: "施工管理", en: "ENGINEER", text: "工程・品質・安全・原価を日々管理し、写真と書類で記録を残します。" },
              { role: "職長・協力会社", en: "CRAFTSMEN", text: "20年以上の付き合いがある専門工事会社。顔の見える職人が施工します。" },
            ].map((o, i) => (
              <Reveal key={o.role} variant="up" delay={i * 150}>
                <div className={s.orgItem}>
                  <span className={s.orgLevel}>LEVEL {i + 1}</span>
                  <p className={s.svcEn}>{o.en}</p>
                  <h3>{o.role}</h3>
                  <p>{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <H2 no="03" title="安全への取り組み" en="SAFETY FIRST" />
        <div className={s.safety}>
          {safety.map((v, i) => (
            <Reveal key={v.title} variant="zoom" delay={i * 100}>
              <div className={s.safetyCard}>
                <span className={s.safetyIcon} aria-hidden="true">!</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.numbers}>
        <div className={s.inner}>
          <H2 no="04" title="ICT施工と安全教育" en="TECHNOLOGY" tone="dark" />
          <div className={s.stats}>
            {ict.map((v) => (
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
        <H2 no="05" title="工事の流れ" en="FLOW" />
        <div className={s.flow}>
          {flow.map((f, i) => (
            <Reveal key={f.step} variant="up" delay={i * 120}>
              <div className={s.flowItem}>
                <span className={s.flowStep}>STEP<b>{f.step}</b></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <H2 no="06" title="よくある質問" en="FAQ" />
        <div className={s.faq}>
          {faq.map((f, i) => (
            <Reveal key={f.q} variant="up" delay={i * 80}>
              <details className={s.faqItem}>
                <summary><span>Q</span>{f.q}</summary>
                <p><span>A</span>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </Shell>
  );
}
