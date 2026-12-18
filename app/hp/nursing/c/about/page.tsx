import type { Metadata } from "next";
import Link from "next/link";
import s from "../c.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { Band, PageHero } from "../parts";
import { news, station } from "../../_shared/data";

export const metadata: Metadata = { title: "ステーション | C案 Cinematic" };

// 数字・人数・年はすべてデモ用の例示
const stats = [
  { to: 24, unit: "h", label: "電話がつながる" },
  { to: 365, unit: "日", label: "緊急時の訪問に対応" },
  { to: 13, unit: "人", label: "看護師・リハビリ職・事務" },
  { to: 480, unit: "件", label: "ひと月の訪問" },
];

const outline = [
  ["名称", station.name],
  ["所在地", station.address],
  ["電話", station.tel],
  ["営業時間", station.hours],
  ["訪問エリア", station.area],
  ["職員", "看護師 8名・理学療法士 3名・作業療法士 1名・事務 1名"],
  ["開設", "2016年4月"],
];

// 地図の窓あかり
const wins = [[60, 40], [76, 40], [60, 58], [250, 50], [266, 50], [250, 70], [480, 36], [496, 36], [480, 56], [520, 150], [60, 260], [76, 260], [250, 250]];

export default function DesignCAbout() {
  return (
    <>
      <PageHero
        chapter="CHAPTER 02"
        crumb="ステーション"
        lines={["まちの夜にも、", "灯りをともす。"]}
        lead="ルミナは、看護師とリハビリ職が集まる小さなステーションです。日が暮れてからも、電話の向こうで誰かが待っています。"
        photo="夜、明かりのついたステーション（全画面写真）"
        code="21:08:44"
      />

      <Band words={["朝のミーティング", "電動自転車で出発", "ただいま", "記録はその場で", "チームで相談", "また明日"]} />

      <section className={s.voice}>
        <DummyPhoto label="朝のミーティング（全幅写真）" tone="sand" className={s.voiceBg} />
        <div className={s.shadeLight} aria-hidden="true" />
        <Reveal variant="fade" style={{ transitionDuration: "2s" }} className={s.voiceWrap}>
          <figure className={s.voiceBody}>
            <blockquote>「家に帰りたい」を、<br />あきらめない地域に。</blockquote>
            <figcaption>管理者・看護師 Dさん（架空の人物です）</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className={u.wrap}>
        <Reveal variant="fade"><p className={s.eyebrow}>MESSAGE</p></Reveal>
        <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
          <h2 className={s.h2}>不安をひとつずつ、<br />一緒にほどいていく。</h2>
        </Reveal>
        <Reveal variant="fade" delay={400} style={{ transitionDuration: "1.6s" }}>
          <p className={u.lead} style={{ margin: 0 }}>
            病院から家に帰るとき、ご本人もご家族も、たくさんの不安を抱えています。看護は、処置の上手さだけでは成り立ちません。その方が大切にしてきた習慣や、家族との時間、窓から見える景色。そうしたものを守ることも、私たちの仕事だと考えています。
          </p>
        </Reveal>
        <ul className={u.stats}>
          {stats.map((st, i) => (
            <li key={st.label}>
              <Reveal variant="up" delay={i * 150}>
                <b><CountUp to={st.to} duration={1600 + i * 200} /><small>{st.unit}</small></b>
                <span>{st.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className={u.caption}>※ 数字はデモ用の例示です</p>
      </section>

      <section className={u.light}>
        <div className={u.wrap}>
          <Reveal variant="fade"><p className={s.eyebrow} style={{ color: "#b4693a" }}>OUTLINE</p></Reveal>
          <Reveal variant="up" delay={150}><h2 className={s.h2}>事業所の概要</h2></Reveal>
          <Reveal variant="fade" delay={300}>
            <dl className={u.dl}>
              {outline.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </Reveal>
          <p className={u.note}>※ 人数・年はデモ用の例示です。</p>
        </div>
      </section>

      <section id="access" className={u.wrap}>
        <Reveal variant="fade"><p className={s.eyebrow}>ACCESS</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>ステーションの場所</h2></Reveal>
        <div className={u.access}>
          <Reveal variant="fade" style={{ transitionDuration: "1.6s" }}>
            <svg className={u.map} viewBox="0 0 600 380" role="img" aria-label="ステーション周辺の夜の地図（イメージ）">
              <path className={u.mapRiver} d="M-20 320 C 120 280 220 360 360 320 S 560 270 640 300" />
              <path className={u.mapRoad} d="M0 120 H600 M0 220 H600 M140 0 V380 M430 0 V380" />
              {wins.map(([x, y], i) => <rect key={i} className={u.mapWin} x={x} y={y} width="8" height="10" />)}
              <rect className={u.mapStation} x="96" y="98" width="88" height="44" />
              <text className={u.mapLabelDark} x="112" y="125">デモ駅</text>
              <path className={u.mapRoute} d="M184 120 H300 V220 H430" />
              <circle className={u.mapPulse} cx="430" cy="220" r="14" />
              <circle className={u.mapPin} cx="430" cy="220" r="8" />
              <text className={u.mapLabel} x="448" y="208">LUMINA</text>
            </svg>
          </Reveal>
          <Reveal variant="fade" delay={300}>
            <dl className={`${u.dl} ${u.darkDl}`}>
              <div><dt>所在地</dt><dd>{station.address}</dd></div>
              <div><dt>電車</dt><dd>デモ駅 東口から徒歩5分（架空）</dd></div>
              <div><dt>お車</dt><dd>建物の裏に来客用の駐車場が1台分（架空）</dd></div>
              <div><dt>電話</dt><dd>{station.tel}</dd></div>
            </dl>
            <p className={u.caption}>※ 地図はイメージです。実在の場所ではありません。</p>
          </Reveal>
        </div>
      </section>

      <section className={u.wrap} style={{ paddingTop: 0 }}>
        <Reveal variant="fade"><p className={s.eyebrow}>NEWS</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>お知らせ</h2></Reveal>
        <ul className={u.news}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="fade" delay={i * 150}>
                <div className={u.newsRow}>
                  <time>{n.date}</time>
                  <span className={u.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.recruit}>
        <DummyPhoto label="先輩と並んで歩く新人看護師（全幅写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.recruitBody}>
          <Reveal variant="fade"><p className={s.eyebrow}>RECRUIT</p></Reveal>
          <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
            <h2 className={s.recruitTitle}>この灯りを、<br />一緒に守りませんか。</h2>
          </Reveal>
          <Reveal variant="up" delay={400}>
            <p>看護師・理学療法士・作業療法士を募集しています。まずは同行見学から。</p>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る　→</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
