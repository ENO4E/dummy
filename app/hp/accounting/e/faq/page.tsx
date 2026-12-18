import type { Metadata } from "next";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import FaqList, { type Faq } from "../FaqList";
import { PageHead } from "../parts";
import { office } from "../../_shared/data";

export const metadata: Metadata = { title: "よくあるご質問 | E案 Data Dark | ソラノ会計事務所（デモ）" };

const items: Faq[] = [
  { cat: "ご契約", q: "初回の相談は本当に無料ですか。", a: "はい。30分〜1時間ほど、オンラインまたはご来所でお話をうかがいます。無理な勧誘はいたしません。" },
  { cat: "ご契約", q: "今の税理士から切り替えることはできますか。", a: "できます。決算の時期を踏まえて、引き継ぎに無理のないタイミングをご提案します。前の事務所とのやり取りもお手伝いします。" },
  { cat: "ご契約", q: "遠方でも契約できますか。", a: "面談・資料のやり取りはオンラインで完結します。全国の会社と顧問契約を結んでいます（デモ用の例示）。" },
  { cat: "料金", q: "顧問料以外にかかる費用はありますか。", a: "決算申告料・年末調整などは別途です。料金ページのシミュレーターで年額の目安をご確認いただけます。" },
  { cat: "料金", q: "売上が増えたら顧問料は上がりますか。", a: "売上規模の区分が変わったときに、事前にご相談のうえで見直します。勝手に変わることはありません。" },
  { cat: "クラウド", q: "クラウド会計を使ったことがありません。", a: "導入の設計から操作の説明まで担当者がお手伝いします。銀行やカードの明細の自動取り込みから始めるのがおすすめです。" },
  { cat: "クラウド", q: "今使っている会計ソフトのままでも大丈夫ですか。", a: "主要な会計ソフトに対応しています。無理に切り替える必要はありません。" },
  { cat: "クラウド", q: "ダッシュボードは誰が見られますか。", a: "ご契約者さまが指定した方だけが見られます。社内の役職に合わせて閲覧の範囲を分けることもできます。" },
  { cat: "税務", q: "税務調査が入ることになりました。", a: "顧問先さまの税務調査には担当税理士が立ち会います。顧問契約のない方の単発のご依頼もご相談ください。" },
  { cat: "税務", q: "インボイスや電子帳簿保存法への対応が不安です。", a: "請求書の様式や保存の方法を、実際の業務の流れに合わせて一緒に整えます。" },
  { cat: "相続", q: "相続税がかかるかどうかだけ知りたいのですが。", a: "簡易の試算から承ります。申告をご依頼いただいた場合は、試算の費用を報酬に充当します。" },
];

export default function FaqPage() {
  return (
    <>
      <PageHead
        path="faq"
        tag="// FAQ"
        title="よくあるご質問"
        lead="ご契約・料金・クラウド会計・税務について、よくいただくご質問をまとめました。カテゴリやキーワードで絞り込めます。"
      />
      <section className={s.section}>
        <Reveal variant="fade">
          <FaqList items={items} />
        </Reveal>
        <Reveal variant="up">
          <div className={`${s.card} ${s.askCard}`} data-spot>
            <p className={s.cardNo}>NOT_FOUND?</p>
            <h3>お探しの答えが見つからないときは</h3>
            <p>
              お電話（{office.tel}）または下のボタンから、お気軽にお問い合わせください。{office.hours}
            </p>
            <a href="#contact" className={s.btnNeon}>相談する →</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
