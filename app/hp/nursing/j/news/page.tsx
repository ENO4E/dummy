import type { Metadata } from "next";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import Tilt from "../Tilt";
import NewsFilter from "../NewsFilter";
import { Cta, Marquee, NextPage, PageHead, Photo, SecHead } from "../parts";
import { news } from "../../_shared/data";

export const metadata: Metadata = { title: "お知らせ | J案 Aurora Glass" };

// data.ts のお知らせに、デモ用の架空の記事を足して一覧にする
const items = [
  ...news.map((n) => ({ date: n.date, tag: n.label, title: n.title, text: "くわしくはステーションまでお問い合わせください（デモ用の記事です）。" })),
  { date: "2026.09.18", tag: "お知らせ", title: "訪問エリアにデモ市北部を追加しました", text: "ご相談の多かったデモ市北部も、訪問エリアに加わりました。" },
  { date: "2026.08.02", tag: "地域活動", title: "夏休み親子の「からだ教室」を開きました", text: "聴診器で心臓の音を聞く体験に、小学生と保護者の方が参加しました。" },
  { date: "2026.06.14", tag: "採用", title: "理学療法士の見学会を開催します", text: "訪問リハビリの1日を、同行して体験できます。" },
  { date: "2026.04.01", tag: "お知らせ", title: "新しいスタッフが4名加わりました", text: "看護師3名・作業療法士1名が仲間になりました。" },
  { date: "2026.02.20", tag: "地域活動", title: "ケアマネジャー向け勉強会「在宅の看取り」", text: "地域のケアマネジャー30名が参加し、事例を共有しました。" },
];
const tags = ["お知らせ", "地域活動", "採用"];

const events = [
  { m: "01", d: "18", title: "介護者のためのリフレッシュ講座", place: "ステーション2階", text: "腰を痛めない介助のコツを、理学療法士がお伝えします。" },
  { m: "02", d: "15", title: "在宅医療を知る市民講座", place: "デモ市 地域センター", text: "訪問診療・訪問看護の使い方を、事例でわかりやすく。" },
  { m: "03", d: "08", title: "医療的ケア児の家族のつどい", place: "オンライン", text: "同じ立場のご家族同士で話せる時間をつくります。" },
];

export default function NewsPage() {
  return (
    <>
      <PageHead
        no="05"
        en="News"
        jp="お知らせ・イベント"
        lead="ステーションからのお知らせ、地域での活動、勉強会の予定をお届けします。"
        img="client-grandma"
        imgAlt="笑顔のご利用者"
        pos="50% 24%"
      />

      {/* 注目の記事 */}
      <section className={s.section}>
        <Reveal variant="up">
          <Tilt className={`${s.glassCard} ${u.feature}`} max={4}>
            <Photo src="scene-consult" alt="ご家族と相談する看護師" pos="50% 40%" className={u.featurePhoto} />
            <div className={u.featureBody}>
              <p className={s.eyebrow}><i aria-hidden="true" />Pick up — 2026.12.10</p>
              <h2 className={u.featureTitle}>年末年始も、<br />いつもどおり24時間つながります。</h2>
              <p className={u.muted}>12月29日〜1月3日は、日中の定期訪問をお休みする日があります。緊急時の電話と訪問は、通常どおり24時間対応します。訪問日の変更は担当スタッフからご連絡します。</p>
            </div>
          </Tilt>
        </Reveal>
      </section>

      {/* 一覧 */}
      <section className={s.section}>
        <SecHead en="All news" jp="お知らせ一覧" />
        <NewsFilter items={items} tags={tags} />
      </section>

      <Marquee list={["EVENT", "勉強会", "COMMUNITY", "地域活動", "SEMINAR", "市民講座"]} />

      {/* イベント */}
      <section className={s.section}>
        <SecHead en="Events" jp="これからのイベント" lead="参加は無料です（デモ用の架空のイベントです）。" />
        <div className={u.grid3}>
          {events.map((e, i) => (
            <Reveal key={e.title} variant="up" delay={i * 120}>
              <Tilt className={`${s.glassCard} ${u.event}`}>
                <div className={u.eventDate}>
                  <span>2027.{e.m}</span>
                  <b>{e.d}</b>
                </div>
                <h3 className={u.cardTitle}>{e.title}</h3>
                <p className={u.career}>{e.place}</p>
                <p className={u.muted}>{e.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <NextPage current="/hp/nursing/j/news/" />
      <Cta title={<>イベントへの参加も、<br />お電話で受け付けています。</>} text="定員のあるイベントもあります。お早めにご連絡ください。" />
    </>
  );
}
