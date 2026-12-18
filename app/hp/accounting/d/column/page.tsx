import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHero, SecHead, Tate } from "../parts";
import { news, office } from "../../_shared/data";

export const metadata: Metadata = { title: "お知らせ・コラム | D案 Wa Modern | ソラノ会計事務所（デモ）" };

// 架空のコラム（デモ用）
const columns = [
  { kanji: "贈", tag: "相続", date: "2026.11.20", title: "暦年贈与、いつから始めるのがよいか", text: "贈与は早く始めるほど選択肢が広がります。毎年の金額の決め方と、記録の残し方をまとめました。", min: 6 },
  { kanji: "株", tag: "事業承継", date: "2026.10.30", title: "自社株の評価、まず確かめたい三つのこと", text: "評価額は会社の規模と業績で大きく変わります。後継者に渡す前に知っておきたい基本です。", min: 8 },
  { kanji: "帳", tag: "経理", date: "2026.09.15", title: "電子帳簿保存法：中小企業がまず取り組むこと", text: "すべてを一度に変える必要はありません。請求書の受け取り方から、少しずつ整えましょう。", min: 5 },
  { kanji: "家", tag: "相続", date: "2026.08.28", title: "実家の土地、評価はどう決まるのか", text: "路線価、土地の形、使い方。同じ広さでも評価が変わる理由を、図を交えてご説明します。", min: 7 },
];

// 架空のご相談者の声（デモ用）
const voices = [
  { who: "六十代・ご長男さま", text: "父の相続で、何から手をつければよいか分からずにおりました。期限までの段取りを一枚の紙にまとめていただき、家族で落ち着いて話し合うことができました。" },
  { who: "製造業・二代目社長さま", text: "株の評価が想像より高く驚きましたが、五年かけて引き継ぐ計画を一緒に立てていただきました。毎年の見直しも心強いです。" },
  { who: "七十代・ご夫婦さま", text: "遠方の子どもたちともオンラインで同席でき、全員が納得したうえで遺言を準備できました。" },
];

export default function Column() {
  return (
    <>
      <PageHero
        title="お知らせと便り"
        en="News & Column"
        kicker="お知らせ・コラム"
        crumb="お知らせ・コラム"
        lead="事務所からのお知らせ、相続や税のこと、季節の手続きのご案内を綴っております。気になる話題がございましたら、お気軽にお尋ねください。"
      />

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="お知らせ" en="News" />
          <ul className={s.news}>
            {news.map((n, i) => (
              <Reveal key={n.title} variant="left" delay={i * 90}>
                <li>
                  <time>{n.date}</time>
                  <span className={s.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${s.section} ${s.sumiBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="相続の勉強会" en="Seminar" />
          <div className={s.seminar}>
            <Reveal variant="clip">
              <Illust src="accounting/seminar" alt="勉強会の様子（仮のイラスト）" className={s.seminarImg} />
            </Reveal>
            <Reveal variant="up" delay={200}>
              <div className={s.seminarBody}>
                <p className={s.stepNo}>次回のご案内（デモ）</p>
                <h3>はじめての相続 ― 家族で話しておきたいこと</h3>
                <dl className={s.seminarDl}>
                  <div>
                    <dt>日時</dt>
                    <dd>二〇二七年一月二十三日（土）　十四時〜十六時</dd>
                  </div>
                  <div>
                    <dt>会場</dt>
                    <dd>当事務所 会議室、またはオンライン</dd>
                  </div>
                  <div>
                    <dt>定員</dt>
                    <dd>会場 十二名・オンライン 三十名（参加無料）</dd>
                  </div>
                  <div>
                    <dt>講師</dt>
                    <dd>代表税理士　{office.representative}</dd>
                  </div>
                </dl>
                <a href="#contact" className={s.btnShu}>お電話でお申し込み</a>
                <p className={s.small}>※日程・内容はデモ用の例示です。</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="税の読みもの" en="Column" />
          <div className={s.columns}>
            {columns.map((c, i) => (
              <Reveal key={c.title} variant="up" delay={(i % 2) * 160}>
                <article className={s.colCard}>
                  <span className={s.colKanji} aria-hidden="true">{c.kanji}</span>
                  <p className={s.colMeta}>
                    <span className={s.newsLabel}>{c.tag}</span>
                    <time>{c.date}</time>
                    <span>約{c.min}分で読めます</span>
                  </p>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span className={s.colRead}>続きを読む（デモ）</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="ご相談者の声" en="Voices" />
          <div className={s.voices}>
            {voices.map((v, i) => (
              <Reveal key={v.who} variant="fade" delay={i * 160}>
                <figure className={s.voice}>
                  <span className={s.voiceMark} aria-hidden="true">「</span>
                  <blockquote>{v.text}</blockquote>
                  <figcaption>― {v.who}</figcaption>
                </figure>
              </Reveal>
            ))}
            <p className={s.small}>※掲載の声はデモ用の架空のものです。</p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.closing}>
          <InView className={s.closingTitle} onClass={s.on}>
            <h2>
              <Tate text="一期一会を、" base={0} step={130} />
              <Tate text="長いご縁に。" base={780} step={130} />
            </h2>
          </InView>
          <Reveal variant="up" delay={300}>
            <p className={s.body}>
              ご相談は、一度きりで終わるものではありません。ご家族の節目ごとに、何度でもお声がけください。{office.name}は、代を越えてお付き合いできる事務所でありたいと願っております。
            </p>
            <Link href="/hp/accounting/d/inheritance/" className={s.moreLink}>
              相続・事業承継のご案内
            </Link>
            <br />
            <Link href="/hp/accounting/d/services/" className={s.moreLink}>
              業務のご案内・顧問料
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
