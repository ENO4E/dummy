import type { Metadata } from "next";
import Link from "next/link";
import s from "../e.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import { station } from "../../_shared/data";
import { Marquee, NextPage, PageHead, Rule } from "../parts";
import LiveStatus from "../LiveStatus";

export const metadata: Metadata = { title: "お問い合わせ | E案 Swiss Cool" };

// 受付時間の表（デモ用の例示）。start / end は時刻（時）
const week = [
  { d: "MON", jp: "月", start: 8.5, end: 17.5 },
  { d: "TUE", jp: "火", start: 8.5, end: 17.5 },
  { d: "WED", jp: "水", start: 8.5, end: 17.5 },
  { d: "THU", jp: "木", start: 8.5, end: 17.5 },
  { d: "FRI", jp: "金", start: 8.5, end: 17.5 },
  { d: "SAT", jp: "土", start: 0, end: 0 },
  { d: "SUN", jp: "日", start: 0, end: 0 },
];

const desks = [
  { no: "01", who: "ご本人・ご家族", what: "はじめてのご相談、利用できるかの確認、費用のこと", how: "お電話で。看護師がおこたえします" },
  { no: "02", who: "ケアマネジャー", what: "ケアプランへの組み込み、空き状況、担当者会議", how: "お電話・FAXで（デモ用の説明）" },
  { no: "03", who: "病院・クリニック", what: "退院前カンファレンス、指示書、医療的ケアの引き継ぎ", how: "地域連携室からお電話で" },
];

const prepare = [
  { t: "ご本人のお名前・年齢", n: "わかる範囲で大丈夫です" },
  { t: "いま困っていること", n: "「なんとなく不安」でもかまいません" },
  { t: "かかりつけ医の名前", n: "いない場合もご相談ください" },
  { t: "介護保険証の有無", n: "要介護度がわかれば教えてください" },
  { t: "ご連絡のつく時間帯", n: "折り返しのお電話をします" },
];

const areas = ["サンプル区 北", "サンプル区 中央", "サンプル区 南", "デモ市 東", "デモ市 西", "デモ市 北部"];

export default function DesignEContact() {
  return (
    <>
      <PageHead no="06" en="CONTACT" jp="お問い合わせ" lead="訪問看護のご利用、ご家族の介護のこと、医療機関・ケアマネジャーの方からのご連絡まで、まずはお電話でどうぞ。お問い合わせだけでも費用はかかりません。" />

      <section className={u.contact}>
        <div className={u.callTop}>
          <p className={`${s.mono} ${u.lab}`}>Call — 24h for emergency</p>
          <LiveStatus />
        </div>
        <h2 className={u.contactTitle}>
          <span className={s.mask}><Reveal variant="up" className={s.rise}>CALL US</Reveal></span>
        </h2>
        <div className={u.contactGrid}>
          <a href={`tel:${station.tel}`} className={u.contactTel}>{station.tel}</a>
          <p>{station.hours}<br />※ 電話番号はデモ用の架空のものです。</p>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>A</span>
          <Reveal variant="left"><h2>受付時間<small>Hours</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.hours}>
          <div className={u.hoursAxis} aria-hidden="true">
            <span />
            <span className={u.hoursScale}>
              {[0, 6, 12, 18, 24].map((h) => <i key={h} style={{ left: `${(h / 24) * 100}%` }}>{h}</i>)}
            </span>
          </div>
          {week.map((w, i) => (
            <div key={w.d} className={u.hoursRow}>
              <span className={u.hoursDay}><b>{w.jp}</b><span className={`${s.mono} ${u.lab}`}>{w.d}</span></span>
              <span className={u.hoursTrack}>
                <span className={u.hoursCall} aria-hidden="true" />
                {w.end > w.start ? (
                  <Reveal variant="clip" delay={i * 80} className={u.hoursBarWrap} style={{ left: `${(w.start / 24) * 100}%`, width: `${((w.end - w.start) / 24) * 100}%` }}>
                    <span className={u.hoursBar}>8:30–17:30</span>
                  </Reveal>
                ) : (
                  <span className={u.hoursOff}>窓口休み・緊急電話のみ</span>
                )}
              </span>
            </div>
          ))}
          <p className={u.hoursLegend}>
            <span><i className={u.legendBar} />窓口・訪問の受付</span>
            <span><i className={u.legendLine} />24時間の緊急電話（ご契約中の方）</span>
          </p>
        </div>
      </section>

      <Marquee words={["CALL", "ご相談は無料", "CARE MANAGER", "ケアマネジャー", "HOSPITAL", "医療機関"]} />

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>B</span>
          <Reveal variant="left"><h2>ご相談の窓口<small>Who can contact</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.deskList}>
          {desks.map((d, i) => (
            <Reveal key={d.no} variant="up" delay={i * 100}>
              <div className={u.deskRow}>
                <span className={`${s.mono} ${u.lab}`}>{d.no}</span>
                <span className={u.deskWho}>{d.who}</span>
                <span>{d.what}</span>
                <span className={u.deskHow}>{d.how}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>C</span>
          <Reveal variant="left"><h2>お電話の前に<small>Before you call</small></h2></Reveal>
        </div>
        <Rule />
        <ol className={u.prepare}>
          {prepare.map((p, i) => (
            <li key={p.t}>
              <Reveal variant="up" delay={i * 80}>
                <div className={u.prepareRow}>
                  <span className={u.prepareNo}>{String(i + 1).padStart(2, "0")}</span>
                  <b>{p.t}</b>
                  <span>{p.n}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className={u.note}>※ わからないことがあっても大丈夫です。看護師が一緒に確認します。</p>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>D</span>
          <Reveal variant="left"><h2>訪問エリア<small>Area</small></h2></Reveal>
          <Link href="/hp/nursing/e/about/" className={s.secMore}>
            <span className={s.roll} data-t="Access →"><span>Access →</span></span>
          </Link>
        </div>
        <Rule />
        <div className={u.areas}>
          {areas.map((a, i) => (
            <Reveal key={a} variant="zoom" delay={i * 70}>
              <div className={u.area}>
                <span className={`${s.mono} ${u.lab}`}>Area {String(i + 1).padStart(2, "0")}</span>
                <b>{a}</b>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ {station.area}。エリア外の方もご相談ください（地名は架空です）。</p>
      </section>

      <NextPage href="/hp/nursing/e/services/" en="SERVICES" jp="サービスの詳細へ戻る" />
    </>
  );
}
