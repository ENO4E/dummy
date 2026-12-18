import type { Metadata } from "next";
import s from "../e.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { news, station } from "../../_shared/data";
import { Marquee, NextPage, PageHead, Rule } from "../parts";

export const metadata: Metadata = { title: "ステーション案内 | E案 Swiss Cool" };

// 数字はすべてデモ用の例示
const figures = [
  { to: 12, unit: "名", label: "Staff", text: "看護師8名・PT/OT 4名" },
  { to: 24, unit: "h", label: "On call", text: "夜間・休日も電話がつながる" },
  { to: 120, unit: "件", label: "Visits / month", text: "ひと月あたりの訪問件数" },
  { to: 6, unit: "年", label: "Since", text: "開設からの年数" },
];

const statement = ["看護を、", "病院の外へ。", "暮らしの中へ。"];

export default function DesignEAbout() {
  return (
    <>
      <PageHead no="02" en="ABOUT" jp="ステーション案内" lead="ルミナは、サンプル区・デモ市を訪問エリアとする訪問看護ステーションです。小さなチームだからこそ、利用者さん一人ひとりの情報を全員で共有し、24時間の連絡体制を保っています。" />

      <section className={u.statement}>
        <p className={`${s.mono} ${u.lab}`}>Our statement</p>
        <h2 className={u.statementText}>
          {statement.map((line, i) => (
            <span key={line} className={s.mask}>
              <Reveal variant="up" delay={i * 160} className={s.rise}>{line}</Reveal>
            </span>
          ))}
        </h2>
        <div className={u.statementGrid}>
          <Reveal variant="clip" className={u.statementPhoto}>
            <DummyPhoto label="朝のミーティング" tone="mono" cool className={u.fill} />
          </Reveal>
          <Reveal variant="up" delay={200}>
            <p className={u.body}>処置の正確さと同じくらい、その人の暮らしのリズムを大切にしています。台所の様子、窓からの景色、ご家族の会話。病院では見えなかったことが、ご自宅では見えてきます。</p>
            <p className={u.body}>主治医・ケアマネジャー・ヘルパーと情報をつなぎ、「家で過ごしたい」という気持ちを、チームで支えます。</p>
            <p className={u.sign}>管理者・看護師 Dさん<span className={`${s.mono} ${u.lab}`}>（架空の人物）</span></p>
          </Reveal>
        </div>
      </section>

      <Marquee reverse />

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>A</span>
          <Reveal variant="left"><h2>数字で見るルミナ<small>Figures</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.figures}>
          {figures.map((f, i) => (
            <Reveal key={f.label} variant="up" delay={i * 100}>
              <div className={u.figure}>
                <span className={`${s.mono} ${u.lab}`}>{f.label}</span>
                <b><CountUp to={f.to} duration={1400 + i * 200} /><small>{f.unit}</small></b>
                <span>{f.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={u.note}>※ 数字はデモ用の例示です</p>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>B</span>
          <Reveal variant="left"><h2>事業所概要・アクセス<small>Outline / Access</small></h2></Reveal>
        </div>
        <Rule />
        <div className={u.access}>
          <dl className={u.spec}>
            {[
              ["事業所名", station.name],
              ["所在地", station.address],
              ["アクセス", "デモ駅 東口から徒歩5分（架空）"],
              ["電話", station.tel],
              ["営業時間", station.hours],
              ["訪問エリア", station.area],
              ["職種", "看護師・理学療法士・作業療法士"],
            ].map(([k, v], i) => (
              <Reveal key={k} variant="up" delay={i * 60}>
                <div><dt className={`${s.mono} ${u.lab}`}>{k}</dt><dd>{v}</dd></div>
              </Reveal>
            ))}
          </dl>
          <Reveal variant="clip" delay={200}>
            <div className={u.map} role="img" aria-label="ステーション周辺の地図（イメージ）">
              <span className={u.mapRoadH} />
              <span className={u.mapRoadV} />
              <span className={u.mapRoadD} />
              <span className={u.mapStation}>DEMO STA.</span>
              <span className={u.mapPin}><i /></span>
              <span className={u.mapLabel}>LUMINA</span>
              <span className={u.mapScan} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secHead}>
          <span className={s.secNo}>C</span>
          <Reveal variant="left"><h2>お知らせ<small>News</small></h2></Reveal>
        </div>
        <Rule />
        <ul className={s.newsList}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="up" delay={i * 90}>
                <div className={s.newsRow}>
                  <time className={`${s.mono} ${u.lab}`}>{n.date}</time>
                  <span className={s.newsTag}>{n.label}</span>
                  <span>{n.title}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <NextPage href="/hp/nursing/e/staff/" en="PEOPLE" jp="スタッフ紹介へ" />
    </>
  );
}
