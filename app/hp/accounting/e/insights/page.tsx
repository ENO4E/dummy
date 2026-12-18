import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHead, SecHead } from "../parts";
import { news, office } from "../../_shared/data";

export const metadata: Metadata = { title: "お知らせ・コラム | E案 Data Dark | ソラノ会計事務所（デモ）" };

type V = CSSProperties & Record<`--${string}`, string | number>;

// 架空のコラム（デモ用）
const posts = [
  { cat: "INVOICE", date: "2026.11.18", title: "2割特例が終わったら、消費税はいくら増える？", text: "売上と仕入れの数字から、来期の納税額の変化を試算する方法をまとめました。", min: 6, img: "accounting/laptop" },
  { cat: "CLOUD", date: "2026.11.02", title: "自動仕訳の精度を 90% に近づける 5 つのルール", text: "取引先名の揺れ、摘要の付け方、口座の分け方。ルールを整えるコツを紹介します。", min: 8, img: "accounting/desk" },
  { cat: "FINANCE", date: "2026.10.20", title: "資金繰り表は「3か月先」だけ見ればいい", text: "完璧な予測よりも、毎月の更新を。中小企業のための軽い資金繰り表の作り方です。", min: 5, img: "accounting/city" },
  { cat: "LEGACY", date: "2026.10.05", title: "自社株の評価額、決算の前に確かめておくこと", text: "利益の出方で評価は大きく変わります。承継を考え始めた経営者向けの基本です。", min: 7, img: "accounting/handshake" },
  { cat: "PAYROLL", date: "2026.09.24", title: "年末調整、社内でやる？任せる？の判断基準", text: "人数と担当者の工数から、外部に任せたほうがよい分岐点を数字で考えます。", min: 4, img: "accounting/team" },
  { cat: "STARTUP", date: "2026.09.10", title: "法人化の分かれ目は「所得800万円」なのか", text: "税率だけでは決まらない、社会保険・役員報酬を含めた比べ方を解説します。", min: 9, img: "accounting/consult" },
];

// 直近の税務の予定（一般的な目安）
const cron = [
  { at: "01-10", job: "源泉所得税の納付（納期の特例・7〜12月分）", p: 92 },
  { at: "01-31", job: "法定調書・給与支払報告書・償却資産申告", p: 68 },
  { at: "02-16", job: "所得税の確定申告 受付開始", p: 40 },
  { at: "03-16", job: "所得税の確定申告 期限", p: 18 },
  { at: "03-31", job: "個人事業者の消費税の申告 期限", p: 10 },
];

export default function Insights() {
  return (
    <>
      <PageHead
        path="insights"
        tag="// INSIGHTS"
        title="お知らせと、経営に効く読みもの。"
        lead="事務所からのお知らせ、セミナーのご案内、税と会計のコラムをまとめています。数字で考えるためのヒントを、毎月お届けします。"
      />

      <section className={s.section}>
        <SecHead tag="01 / FEATURED">注目のセミナー</SecHead>
        <Reveal variant="up">
          <article className={`${s.card} ${s.feature}`} data-spot>
            <Illust src="accounting/seminar" alt="セミナーの様子（仮のイラスト）" className={`${s.darkImg} ${s.featureImg}`} />
            <div className={s.featureBody}>
              <div className={s.cardTop}>
                <span className={s.cardNo}>SEMINAR_2027_01</span>
                <span className={`${s.cardTag} ${s.liveTag}`}>
                  <span className={s.liveDot} aria-hidden="true" />
                  受付中
                </span>
              </div>
              <h3>インボイス 2割特例の終了に備える ― 来期の納税額を自社の数字で試算</h3>
              <p>ご自身の売上・仕入れの数字を入れて、その場で来期の納税額を試算するワークショップ形式のセミナーです（デモ用の例示）。</p>
              <dl className={s.featureDl}>
                <div>
                  <dt>DATE</dt>
                  <dd>2027.01.21（木）19:00〜20:30</dd>
                </div>
                <div>
                  <dt>PLACE</dt>
                  <dd>オンライン（ビデオ会議）</dd>
                </div>
                <div>
                  <dt>SPEAKER</dt>
                  <dd>代表税理士　{office.representative}</dd>
                </div>
              </dl>
              <a href="#contact" className={s.btnNeon}>参加を申し込む →</a>
            </div>
          </article>
        </Reveal>
      </section>

      <section className={s.section}>
        <div className={s.split2}>
          <div>
            <SecHead tag="02 / NEWS">お知らせ</SecHead>
            <p className={s.body}>事務所の営業日、受付の開始、制度の変更など。最新の情報をログ形式でお知らせします。</p>
          </div>
          <Reveal variant="fade" delay={150}>
            <div className={s.term}>
              <div className={s.dashBar}>
                <span className={s.dots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>tail -f news.log</span>
              </div>
              <ul>
                {news.map((n) => (
                  <li key={n.title}>
                    <span className={s.prompt}>$</span>
                    <time>[{n.date}]</time>
                    <b>{n.label}</b>
                    <span>{n.title}</span>
                  </li>
                ))}
                <li>
                  <span className={s.prompt}>$</span>
                  <span className={s.caret} aria-hidden="true" />
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <SecHead tag="03 / COLUMN">
          経営に効く<span className={s.grad}>コラム</span>
        </SecHead>
        <div className={s.posts}>
          {posts.map((p, i) => (
            <Reveal key={p.title} variant="up" delay={(i % 3) * 110}>
              <article className={`${s.card} ${s.tilt} ${s.post}`} data-spot data-tilt>
                <Illust src={p.img} alt="" className={`${s.darkImg} ${s.postImg}`} />
                <div className={s.cardTop}>
                  <span className={s.cardNo}>{p.cat}</span>
                  <span className={s.cardTag}>{p.min} MIN READ</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className={s.postFoot}>
                  <time>{p.date}</time>
                  <span className={s.postMore}>READ →</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※コラムはデモ用の架空の記事です。</p>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <div>
            <SecHead tag="04 / SCHEDULE">これからの税務の予定</SecHead>
            <p className={s.body}>顧問先さまには、期限の前に担当者から必要な資料をご案内します。「いつまでに何を」を忘れる心配はありません。</p>
            <p className={s.moreRow}>
              <Link href="/hp/accounting/e/services/" className={s.moreLink}>サービスを見る</Link>
              <Link href="/hp/accounting/e/faq/" className={s.moreLink}>よくあるご質問</Link>
            </p>
          </div>
          <InView className={`${s.term} ${s.cron}`} onClass={s.on}>
            <div className={s.dashBar}>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>crontab -l（デモ）</span>
            </div>
            <ul>
              {cron.map((c, i) => (
                <li key={c.at}>
                  <span className={s.hash}>{c.at}</span>
                  <span className={s.cronJob}>{c.job}</span>
                  <span className={s.meter}>
                    <span style={{ "--p": `${c.p}%`, "--d": `${300 + i * 140}ms` } as V} />
                  </span>
                </li>
              ))}
            </ul>
          </InView>
        </div>
        <p className={s.small}>※日付は一般的な目安です。曜日や個別の事情により異なります。</p>
      </section>
    </>
  );
}
