import type { Metadata } from "next";
import s from "../b.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import { Heading, PageHero, roman } from "../parts";
import { flow, prices, services } from "../../_shared/data";

export const metadata: Metadata = { title: "業務のご案内 | B案 Navy Prestige | ソラノ会計事務所（デモ）" };

// 各業務の主な内容（デモ用の例示）
const items = [
  ["月次の帳簿確認・試算表", "節税のご提案", "税務調査の立会い"],
  ["法人税・地方税の申告", "消費税の申告", "個人の確定申告"],
  ["法人化の判断", "定款作成のサポート", "創業融資の事業計画"],
  ["相続税の試算・申告", "生前対策のご提案", "自社株の評価"],
  ["クラウド会計の導入", "明細の自動取込", "電子帳簿保存法への対応"],
  ["給与・賞与の計算", "年末調整", "法定調書・償却資産申告"],
];
const arts = ["accounting/consult", "accounting/desk", "accounting/handshake", "accounting/team", "accounting/laptop", "accounting/city"];

// 架空の対象
const clients = [
  { en: "Founders", title: "創業期の経営者さま", text: "設立の手続きから最初の決算まで、経理の土台づくりをお手伝いいたします。" },
  { en: "Family Business", title: "同族会社・老舗企業さま", text: "代々続く事業を、次の世代へ確かに引き継ぐための計画をご一緒に。" },
  { en: "Individuals", title: "個人事業主・資産家さま", text: "確定申告から不動産の相続対策まで、個人の税務を幅広く承ります。" },
];

export default function Services() {
  return (
    <>
      <PageHero
        en="Our Services"
        title="業務のご案内"
        crumb="業務のご案内"
        lead="税務顧問から相続・事業承継まで。経営の節目ごとに、確かな知見でお応えいたします。"
      />

      <section className={s.section}>
        <Heading en="Services in Detail" ja="六つの業務" />
        <div className={s.svcRows}>
          {services.map((v, i) => (
            <article key={v.title} className={`${s.svcRow} ${i % 2 ? s.svcRowRev : ""}`}>
              <div className={s.svcRowArt}>
                <Reveal variant="clip">
                  <Illust src={arts[i]} alt={`${v.title}のイメージ`} className={s.svcRowImg} />
                </Reveal>
              </div>
              <Reveal variant={i % 2 ? "left" : "right"} className={s.svcRowBody}>
                <span className={s.svcNo}>{roman[i]}</span>
                <h3>{v.title}</h3>
                <p className={s.svcSummary}>{v.summary}</p>
                <p className={s.svcDetail}>{v.detail}</p>
                <ul className={s.svcItems}>
                  {items[i].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className={s.dark}>
        <div className={s.darkSolo}>
          <Heading en="For Whom" ja="このような方々に" />
          <div className={s.clientGrid}>
            {clients.map((c, i) => (
              <Reveal key={c.title} variant="up" delay={i * 150}>
                <div className={s.clientCard}>
                  <p className={s.clientEn}>{c.en}</p>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="fee" className={s.section}>
        <Heading en="Fee Schedule" ja="顧問報酬の目安" />
        <div className={s.feeGrid}>
          {prices.map((v, i) => (
            <Reveal key={v.plan} variant="zoom" delay={i * 150}>
              <div className={`${s.feeCard} ${i === 1 ? s.feeFeatured : ""}`}>
                {i === 1 && <span className={s.feeBadge}>Recommended</span>}
                <h3>{v.plan}</h3>
                <p className={s.feePrice}>{v.price}</p>
                <p className={s.feeNote}>{v.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.feeCaution}>※表示はデモ用の例です。業務内容に応じて事前に書面でお見積りいたします。</p>
      </section>

      <section className={s.newsWrap}>
        <div className={s.newsInner}>
          <Heading en="Process" ja="ご依頼までの流れ" />
          <ol className={s.flowV}>
            {flow.map((v, i) => (
              <li key={v.step}>
                <Reveal variant="left" delay={i * 150} className={s.flowVItem}>
                  <span className={s.flowStep}>{v.step}</span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
