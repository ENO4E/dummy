import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHead, SecHead } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "サービス | E案 Data Dark | ソラノ会計事務所（デモ）" };

type V = CSSProperties & Record<`--${string}`, string | number>;

const tags = ["MONTHLY", "ANNUAL", "STARTUP", "LEGACY", "CLOUD", "PAYROLL"];
// 各サービスで受け取れるもの（デモ用の例示）
const outputs = [
  ["月次試算表", "資金繰り表", "節税メモ"],
  ["決算書一式", "法人税・消費税申告書", "決算説明レポート"],
  ["設立届出一式", "創業計画書", "融資面談の同席"],
  ["相続税試算表", "自社株評価書", "承継計画書"],
  ["導入設計書", "自動仕訳ルール", "操作マニュアル"],
  ["給与明細", "源泉所得税の納付書", "年末調整・法定調書"],
];

// クラウド会計の流れ（データの通り道）
const pipeline = [
  { k: "BANK", t: "銀行・カード", d: "明細を自動で取り込み" },
  { k: "CLOUD", t: "クラウド会計", d: "ルールで自動仕訳" },
  { k: "CHECK", t: "担当者の確認", d: "税務の目で毎月点検" },
  { k: "REPORT", t: "ダッシュボード", d: "翌月10日までに共有" },
];

// 月次の進み方（デモ用）
const month = [
  { d: "1〜3日", t: "明細の取り込み", w: 18 },
  { d: "4〜7日", t: "仕訳の確認・修正", w: 30 },
  { d: "8〜9日", t: "試算表の作成", w: 16 },
  { d: "10日", t: "レポート共有・面談", w: 12 },
];

export default function Services() {
  return (
    <>
      <PageHead
        path="services"
        tag="// SERVICES"
        title="経理から税務まで、ひとつのデータで。"
        lead="日々の記帳、毎月の試算表、年に一度の決算と申告、そして相続や事業承継まで。すべてを同じデータの上でつなぎ、経営の判断に使える数字をお届けします。"
      />

      <section className={s.section}>
        <SecHead tag="01 / SERVICE_LIST">6つのサービス</SecHead>
        <div className={s.svcDetail}>
          {services.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={(i % 2) * 120}>
              <article className={`${s.card} ${s.tilt} ${s.svcRow}`} data-spot data-tilt>
                <div className={s.cardTop}>
                  <span className={s.cardNo}>SVC_{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.cardTag}>{tags[i]}</span>
                </div>
                <h3>{v.title}</h3>
                <p className={s.svcSummary}>{v.summary}</p>
                <p>{v.detail}</p>
                <ul className={s.outputs}>
                  {outputs[i].map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <SecHead tag="02 / DATA_PIPELINE">
          記帳は、<span className={s.grad}>流れる</span>ように。
        </SecHead>
        <InView className={s.flowPipe} onClass={s.on}>
          {pipeline.map((p, i) => (
            <div key={p.k} className={s.flowNode} style={{ "--d": `${i * 260}ms` } as V} data-spot>
              <span className={s.cardNo}>{p.k}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              {i < pipeline.length - 1 && <span className={s.flowArrow} aria-hidden="true" />}
            </div>
          ))}
        </InView>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <div>
            <SecHead tag="03 / MONTHLY_CYCLE">毎月のスケジュール</SecHead>
            <InView className={s.gantt} onClass={s.on}>
              {month.map((m, i) => (
                <div key={m.t} className={s.ganttRow}>
                  <span className={s.ganttDay}>{m.d}</span>
                  <span className={s.ganttTrack}>
                    <i style={{ "--w": `${m.w * 3}%`, "--x": `${month.slice(0, i).reduce((a, b) => a + b.w, 0) * 1.3}%`, "--d": `${300 + i * 250}ms` } as V} />
                  </span>
                  <span className={s.ganttTask}>{m.t}</span>
                </div>
              ))}
            </InView>
            <p className={s.small}>※スケジュールはデモ用の例示です。</p>
          </div>
          <Reveal variant="right">
            <Illust src="accounting/laptop" alt="ダッシュボードを確認する様子（仮のイラスト）" className={s.darkImg} />
          </Reveal>
        </div>
        <p className={s.moreRow}>
          <Link href="/hp/accounting/e/pricing/" className={s.moreLink}>料金を試算する</Link>
          <Link href="/hp/accounting/e/cases/" className={s.moreLink}>導入事例を見る</Link>
        </p>
      </section>
    </>
  );
}
