import type { Metadata } from "next";
import s from "../e.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { news } from "../../_shared/data";
import { NextPage, PageHead, Rule, ScrollWord } from "../parts";
import NewsFilter, { type NewsItem } from "../NewsFilter";

export const metadata: Metadata = { title: "お知らせ | E案 Swiss Cool" };

// data.ts のお知らせに、本文の要約と過去分（すべて架空・デモ用）を足す
const summaries = [
  "12月29日〜1月3日も、ご契約中の方への訪問と24時間の電話対応は通常どおり行います。",
  "病棟経験3年以上の看護師を募集しています。見学・カジュアル面談も受け付けています。",
  "地域のケアマネジャー・ご家族向けに「おうちでの床ずれ予防」の勉強会を開きました。",
];

const items: NewsItem[] = [
  ...news.map((n, i) => ({ ...n, text: summaries[i] ?? "" })),
  { date: "2026.09.12", label: "地域活動", title: "デモ市の健康まつりに相談ブースを出しました", text: "血圧測定と介護の相談コーナーに、たくさんの方が来てくださいました。" },
  { date: "2026.08.01", label: "お知らせ", title: "訪問エリアにデモ市北部を加えました", text: "これまで対応できなかった地域にも伺えるようになりました。" },
  { date: "2026.06.18", label: "採用", title: "理学療法士・作業療法士の募集をはじめました", text: "看護師と連携しながら、ご自宅でのリハビリを担当していただきます。" },
  { date: "2026.04.01", label: "お知らせ", title: "電動自転車を3台増やしました", text: "近い距離の訪問は、渋滞のない電動自転車で伺います。" },
  { date: "2026.02.20", label: "地域活動", title: "小学校で「からだの話」の出前授業を行いました", text: "看護師の仕事や、手洗いのコツを子どもたちに伝えました。" },
];

const reports = [
  { photo: "ご家族と談笑", title: "床ずれ予防の勉強会", meta: "2026.10 — 参加 32名", text: "ご家族ができる体位の工夫や、クッションの選び方を実演しました。" },
  { photo: "笑顔のスタッフ", title: "健康まつりの相談ブース", meta: "2026.09 — 来場 120名", text: "血圧測定と「介護、だれに相談すれば？」のミニ相談会を開きました。" },
];

const issues = [
  { vol: "04", title: "冬のおうちの、乾燥と転倒", month: "2026 Winter" },
  { vol: "03", title: "在宅酸素と、夏のお出かけ", month: "2026 Summer" },
  { vol: "02", title: "はじめての訪問看護 Q&A", month: "2026 Spring" },
  { vol: "01", title: "ルミナのスタッフ紹介", month: "2025 Winter" },
];

export default function DesignENews() {
  const pick = items[0];
  return (
    <>
      <PageHead no="05" en="NEWS" jp="お知らせ" lead="訪問体制のご案内、採用、地域での活動など、ルミナからのお知らせをまとめています。掲載している内容はすべてデモ用の架空のものです。" />

      <section className={u.pick}>
        <Reveal variant="clip" className={u.pickPhoto}>
          <DummyPhoto label="朝のミーティング" tone="mono" cool className={u.fill} />
        </Reveal>
        <div className={u.pickBody}>
          <p className={`${s.mono} ${u.lab}`}>Pick up — {pick.date}</p>
          <span className={s.newsTag}>{pick.label}</span>
          <h2 className={u.pickTitle}>
            <span className={s.mask}><Reveal variant="up" className={s.rise}>{pick.title}</Reveal></span>
          </h2>
          <Reveal variant="up" delay={150}><p className={u.body}>{pick.text}</p></Reveal>
          <Reveal variant="up" delay={250}>
            <p className={u.body}>夜間・休日に体調が変わったときは、これまでどおり24時間つながる電話へご連絡ください。年始の訪問予定は、担当の看護師から個別にお知らせします。</p>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>A</span>
          <Reveal variant="left"><h2>すべてのお知らせ<small>Archive</small></h2></Reveal>
        </div>
        <Rule />
        <NewsFilter items={items} tabs={["お知らせ", "採用", "地域活動"]} />
      </section>

      <ScrollWord words={["COMMUNITY", "地域とともに", "LUMINA", "REPORT"]} accent="地域とともに" />

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>B</span>
          <Reveal variant="left"><h2>地域活動レポート<small>Community report</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.reports}>
          {reports.map((r, i) => (
            <article key={r.title} className={u.report}>
              <Reveal variant="clip" delay={i * 150} className={u.reportPhoto}>
                <DummyPhoto label={r.photo} tone="mono" cool className={u.fill} />
              </Reveal>
              <span className={`${s.mono} ${u.lab}`}>{r.meta}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <p className={u.note}>※ 参加人数などはデモ用の例示です</p>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>C</span>
          <Reveal variant="left"><h2>ステーション通信<small>Newsletter</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.issues}>
          {issues.map((x, i) => (
            <Reveal key={x.vol} variant="up" delay={i * 90}>
              <div className={u.issue}>
                <span className={`${s.mono} ${u.lab}`}>{x.month}</span>
                <b className={u.issueVol}>{x.vol}</b>
                <span className={u.issueTitle}>{x.title}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ 紙の通信は、訪問のときにお渡ししています（デモ用の説明）。</p>
      </section>

      <NextPage href="/hp/nursing/e/contact/" en="CONTACT" jp="お問い合わせへ" />
    </>
  );
}
