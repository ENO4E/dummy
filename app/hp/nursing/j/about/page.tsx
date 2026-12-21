import type { Metadata } from "next";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Tilt from "../Tilt";
import { Cta, Icon, NextPage, PageHead, Photo, SecHead } from "../parts";
import { station } from "../../_shared/data";

export const metadata: Metadata = { title: "ステーション | J案 Aurora Glass" };

const values = [
  { en: "Light", jp: "暗い時間にも、灯りを。", text: "不安がいちばん大きくなるのは、夜や休日。そのときに頼れる存在であることを、私たちの約束にしています。" },
  { en: "Listen", jp: "ケアの前に、話を聴く。", text: "処置の手順より先に、その方がどう暮らしたいかをうかがいます。計画はそこから始まります。" },
  { en: "Link", jp: "ひとりで抱えない。", text: "主治医・ケアマネジャー・ご家族、そしてスタッフ同士。情報をつなぎ、チームで支えます。" },
];

const outline = [
  ["事業所名", station.name],
  ["所在地", station.address],
  ["電話", station.tel],
  ["営業時間", station.hours],
  ["訪問エリア", station.area],
  ["職員数", "看護師 11名／理学療法士 4名／作業療法士 2名／事務 1名（デモ用の例示）"],
  ["指定", "指定訪問看護事業所・指定介護予防訪問看護事業所（デモ用の例示）"],
];

const history = [
  { y: "2014", t: "看護師3名でステーションを開設" },
  { y: "2017", t: "理学療法士・作業療法士が加わり、訪問リハビリを開始" },
  { y: "2020", t: "24時間対応体制を整備。タブレットでの記録を導入" },
  { y: "2023", t: "小児・精神科訪問看護を開始" },
  { y: "2026", t: "スタッフ18名に。地域の勉強会を毎月開催" },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        no="02"
        en="About"
        jp="ステーションについて"
        lead="住み慣れた家で過ごしたい、という気持ちを支える。そのために、地域の小さなステーションとして12年間歩んできました。"
        img="staff-manager"
        imgAlt="ステーションの管理者"
        pos="50% 22%"
      />

      {/* 管理者メッセージ */}
      <section className={s.section}>
        <div className={u.message}>
          <Reveal variant="left">
            <Tilt className={u.messagePhotoWrap} max={6}>
              <Photo src="staff-manager" alt="管理者・看護師 Sさん" pos="50% 22%" className={u.messagePhoto} label="管理者・看護師 Sさん" />
            </Tilt>
          </Reveal>
          <Reveal variant="up" delay={150}>
            <div>
              <p className={s.eyebrow}><i aria-hidden="true" />Message</p>
              <h2 className={u.messageTitle}>家に帰る、を<br /><span className={s.auroraText}>あきらめない</span>地域に。</h2>
              <p className={u.muted}>病棟で働いていたころ、「家に帰りたい」という声を何度も聞きました。けれど、夜の不安や家族の負担を考えると、帰れない方がたくさんいました。</p>
              <p className={u.muted}>ルミナは、その夜の不安を少しでも軽くするために始めたステーションです。電話一本で看護師につながる安心を、これからも地域に届けていきます。</p>
              <p className={u.sign}>管理者・看護師 Sさん（架空の人物）</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 大切にしていること */}
      <section className={s.section}>
        <SecHead en="Values" jp="大切にしている3つのこと" center />
        <div className={u.grid3}>
          {values.map((v, i) => (
            <Reveal key={v.en} variant="up" delay={i * 130}>
              <Tilt className={`${s.glassCard} ${u.valueCard}`}>
                <span className={u.valueEn}>{v.en}</span>
                <h3 className={u.cardTitle}>{v.jp}</h3>
                <p className={u.muted}>{v.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 数字 */}
      <section className={s.section}>
        <div className={u.numbers}>
          {[
            { to: 12, unit: "年", label: "地域での活動" },
            { to: 186, unit: "名", label: "現在のご利用者" },
            { to: 38, unit: "か所", label: "連携する医療機関" },
            { to: 365, unit: "日", label: "電話がつながる日" },
          ].map((n, i) => (
            <Reveal key={n.label} variant="zoom" delay={i * 100}>
              <div className={u.number}>
                <b><CountUp to={n.to} /><small>{n.unit}</small></b>
                <span>{n.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※数値はデモ用の例示です。</p>
      </section>

      {/* 沿革 */}
      <section className={s.section}>
        <SecHead en="History" jp="あゆみ" />
        <ol className={u.timeline}>
          {history.map((h, i) => (
            <li key={h.y}>
              <Reveal variant="left" delay={i * 120}>
                <span className={u.timeY}>{h.y}</span>
                <span className={u.timeT}>{h.t}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 概要とエリア */}
      <section className={s.section}>
        <SecHead en="Outline & Area" jp="事業所概要・訪問エリア" />
        <div className={u.outlineGrid}>
          <Reveal variant="up">
            <dl className={`${s.glassCard} ${u.table}`}>
              {outline.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal variant="zoom" delay={150}>
            <div className={`${s.glassCard} ${u.mapCard}`}>
              <svg viewBox="0 0 400 320" className={u.map} role="img" aria-label="訪問エリアの模式図（架空）">
                <defs>
                  <radialGradient id="j-area" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#46f0c8" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#5b8cff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <path d="M40 80 L150 30 L300 50 L370 140 L330 260 L180 300 L60 250 Z" className={u.mapArea} />
                <path d="M20 180 C120 160 250 200 390 150" className={u.mapRoad} />
                <path d="M200 10 C190 120 230 220 210 320" className={u.mapRoad} />
                <circle cx="205" cy="170" r="120" fill="url(#j-area)" />
                <circle cx="205" cy="170" r="70" className={u.mapRing} />
                <circle cx="205" cy="170" r="120" className={`${u.mapRing} ${u.mapRing2}`} />
                <circle cx="205" cy="170" r="7" className={u.mapPin} />
                <text x="218" y="165" className={u.mapLabel}>LUMINA</text>
                <text x="70" y="110" className={u.mapLabel}>サンプル区</text>
                <text x="270" y="250" className={u.mapLabel}>デモ市</text>
              </svg>
              <p className={u.mapNote}><Icon name="map" />事業所から車で約20分の範囲（架空の模式図です）</p>
            </div>
          </Reveal>
        </div>
      </section>

      <NextPage current="/hp/nursing/j/about/" />
      <Cta title={<>ステーションの見学も、<br />受け付けています。</>} text="ケアマネジャーさま・医療機関の方の見学やご相談も歓迎しています。" />
    </>
  );
}
