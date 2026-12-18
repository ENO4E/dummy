import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHead, SecHead } from "../parts";

export const metadata: Metadata = { title: "導入事例 | E案 Data Dark | ソラノ会計事務所（デモ）" };

type V = CSSProperties & Record<`--${string}`, string | number>;

// 導入の効果（すべてデモ用の架空の数字）
const kpis = [
  { label: "経理にかかる時間", value: 48, unit: "%減", note: "導入前後の平均" },
  { label: "試算表のお届け", value: 10, unit: "日", note: "翌月10日までに共有" },
  { label: "自動で仕訳された明細", value: 82, unit: "%", note: "クラウド会計の導入先" },
  { label: "ご紹介でのご契約", value: 64, unit: "%", note: "新規ご契約のうち" },
];

// 架空の事例（会社名・数字はデモ用）
const cases = [
  {
    id: "CASE_01",
    tag: "飲食業・3店舗",
    title: "レシートの山から、毎朝見られる売上へ。",
    text: "POS とカード明細を自動で取り込み、店舗ごとの売上と原価率をダッシュボードで共有。月末の集計作業がなくなりました。",
    img: "accounting/desk",
    metric: "月の経理作業",
    before: 40,
    after: 12,
    unit: "時間",
    voice: "数字が毎朝見られるので、仕入れの判断が早くなりました。（オーナーさま）",
  },
  {
    id: "CASE_02",
    tag: "IT・創業2年目",
    title: "創業融資から、二期目の黒字化まで。",
    text: "事業計画づくりと融資面談の同席から伴走。月次の試算表で資金繰りを毎月確かめ、二期目に黒字へ転換しました。",
    img: "accounting/laptop",
    metric: "試算表が届くまで",
    before: 45,
    after: 10,
    unit: "日",
    voice: "毎月の数字を見ながら採用の時期を決められました。（代表取締役さま）",
  },
  {
    id: "CASE_03",
    tag: "製造業・従業員40名",
    title: "給与と年末調整を、まるごと任せる。",
    text: "給与計算・年末調整・法定調書を一括で代行。社内の担当者は、本来の総務の仕事に時間を使えるようになりました。",
    img: "accounting/team",
    metric: "年末調整の社内工数",
    before: 60,
    after: 8,
    unit: "時間",
    voice: "毎年12月の残業がなくなりました。（総務ご担当さま）",
  },
];

// 業種別の顧問先の割合（デモ用）
const industries = [
  { k: "サービス業", v: 28 },
  { k: "IT・Web", v: 22 },
  { k: "飲食・小売", v: 18 },
  { k: "建設・不動産", v: 14 },
  { k: "製造業", v: 10 },
  { k: "医療・福祉", v: 8 },
];

// 導入までの90日（デモ用）
const onboarding = [
  { d: "1〜2週", t: "現状のヒアリング・データの確認", x: 0, w: 16 },
  { d: "3〜5週", t: "クラウド会計の設定・明細の連携", x: 14, w: 26 },
  { d: "6〜9週", t: "自動仕訳ルールの調整・並行運用", x: 38, w: 32 },
  { d: "10〜13週", t: "ダッシュボード共有・定例面談の開始", x: 68, w: 32 },
];

export default function Cases() {
  return (
    <>
      <PageHead
        path="cases"
        tag="// CASE_STUDIES"
        title="数字が変わると、経営が変わる。"
        lead="業種も規模も違う会社が、ソラノ会計と組んで何を変えたのか。導入の前と後を、数字で比べてご紹介します。掲載の事例・数字はすべてデモ用の架空のものです。"
      />

      <section className={s.section}>
        <SecHead tag="01 / IMPACT">導入の効果</SecHead>
        <InView className={s.stats} onClass={s.on}>
          {kpis.map((v, i) => (
            <div key={v.label} className={s.stat}>
              <p className={s.statLabel}>{v.label}</p>
              <p className={s.statVal}>
                <CountUp to={v.value} duration={1800} />
                <small>{v.unit}</small>
              </p>
              <span className={s.meter}>
                <span style={{ "--p": `${v.value}%`, "--d": `${i * 150}ms` } as V} />
              </span>
              <p className={s.statNote}>{v.note}</p>
            </div>
          ))}
        </InView>
      </section>

      <section className={s.section}>
        <SecHead tag="02 / CASES">
          3つの<span className={s.grad}>導入事例</span>
        </SecHead>
        <div className={s.cases}>
          {cases.map((c, i) => (
            <Reveal key={c.id} variant="up">
              <article className={`${s.card} ${s.caseCard} ${i % 2 ? s.caseFlip : ""}`} data-spot>
                <Illust src={c.img} alt={`${c.tag}の事例のイメージ（仮のイラスト）`} className={`${s.darkImg} ${s.caseImg}`} />
                <div className={s.caseBody}>
                  <div className={s.cardTop}>
                    <span className={s.cardNo}>{c.id}</span>
                    <span className={s.cardTag}>{c.tag}</span>
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <InView className={s.ba} onClass={s.on}>
                    <p className={s.baTitle}>{c.metric}</p>
                    <div className={s.baRow}>
                      <span>BEFORE</span>
                      <span className={s.baTrack}>
                        <i className={s.baBefore} style={{ "--p": `${(c.before / 60) * 100}%`, "--d": "200ms" } as V} />
                      </span>
                      <b>
                        {c.before}
                        {c.unit}
                      </b>
                    </div>
                    <div className={s.baRow}>
                      <span>AFTER</span>
                      <span className={s.baTrack}>
                        <i style={{ "--p": `${(c.after / 60) * 100}%`, "--d": "700ms" } as V} />
                      </span>
                      <b className={s.up}>
                        {c.after}
                        {c.unit}
                      </b>
                    </div>
                  </InView>
                  <p className={s.caseVoice}>{c.voice}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <div>
            <SecHead tag="03 / INDUSTRIES">業種別の顧問先</SecHead>
            <InView className={s.hbars} onClass={s.on}>
              {industries.map((v, i) => (
                <div key={v.k} className={s.hbar}>
                  <span>{v.k}</span>
                  <span className={s.hbarTrack}>
                    <i style={{ "--p": `${(v.v / 28) * 100}%`, "--d": `${200 + i * 120}ms` } as V} />
                  </span>
                  <b>{v.v}%</b>
                </div>
              ))}
            </InView>
            <p className={s.small}>※割合はデモ用の例示です。</p>
          </div>
          <div>
            <SecHead tag="04 / ONBOARDING">導入までの90日</SecHead>
            <InView className={s.gantt} onClass={s.on}>
              {onboarding.map((m, i) => (
                <div key={m.t} className={s.ganttRow}>
                  <span className={s.ganttDay}>{m.d}</span>
                  <span className={s.ganttTrack}>
                    <i style={{ "--w": `${m.w}%`, "--x": `${m.x}%`, "--d": `${300 + i * 250}ms` } as V} />
                  </span>
                  <span className={s.ganttTask}>{m.t}</span>
                </div>
              ))}
            </InView>
            <p className={s.small}>※期間は一般的な目安です。今の会計ソフトや明細の量により前後します。</p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Reveal variant="zoom">
          <div className={`${s.card} ${s.tilt} ${s.askCard}`} data-spot data-tilt>
            <p className={s.cardNo}>NEXT_CASE?</p>
            <h3>次の事例は、あなたの会社かもしれません。</h3>
            <p>今の経理のやり方と、毎月かかっている時間をお聞かせください。初回の相談で、導入後の姿を数字でお見せします。</p>
            <div className={s.btns}>
              <a href="#contact" className={s.btnNeon}>無料相談を予約 →</a>
              <Link href="/hp/accounting/e/services/" className={s.btnGhost}>サービスを見る</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
