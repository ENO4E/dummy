import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import { news, station, voices } from "../../_shared/data";
import CountUp from "../../../_shared/CountUp";
import { Bubbles, Marquee, Wave } from "../parts";
import Pop from "../Pop";

export const metadata: Metadata = { title: "ステーション案内 | D案 Organic" };

// 数字はすべてデモ用の例示
const numbers = [
  { value: 8, unit: "人", label: "看護師", color: "#ffc83d" },
  { value: 4, unit: "人", label: "リハビリの先生", color: "#c8ecd5" },
  { value: 24, unit: "h", label: "電話がつながる", color: "#ff8a73" },
  { value: 120, unit: "件", label: "ひと月の訪問", color: "#ffd9e0" },
];

export default function DesignDAbout() {
  return (
    <>
      <section className={u.pageHero}>
        <div>
          <p className={s.bubble}>ステーション案内</p>
          <h1 className={u.pageTitle}>
            まちの、
            <br />
            <span className={s.u2}>おうちの</span>看護室。
          </h1>
          <p className={s.heroLead}>
            タックスは、看護師とリハビリの先生があつまる小さなステーションです。朝のミーティングで利用者さんのことを話し合ってから、それぞれのおうちへ出発します。
          </p>
        </div>
        <div className={u.pageArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="朝のミーティング" tone="apricot" className={s.blobPhoto} />
          <DummyPhoto label="訪問カバンの準備" tone="lemon" className={s.blobSmall} />
          <span className={`${s.sticker} ${s.st2} ${u.float}`}>地域に<br />ねざして</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
          <Bubbles />
        </div>
      </section>

      <Marquee words={["朝のミーティング", "電動自転車で出発", "おうちでケア", "記録はタブレットで", "チームで相談", "また明日！"]} />

      <section className={s.section}>
        <Pop className={u.message}>
          <DummyPhoto label="笑顔のスタッフ" tone="peach" className={u.messagePhoto} />
          <div>
            <p className={s.bubble}>管理者からひとこと</p>
            <h2 className={u.messageTitle}>「家に帰りたい」を、<br />あきらめない地域に。</h2>
            <p>
              病院からおうちに帰るとき、ご本人もご家族も、たくさんの不安を抱えています。わたしたちは、その不安をひとつずつ一緒にほどいていく存在でありたいと思っています。小さなことでも、どうぞ気軽に声をかけてください。
            </p>
            <p className={u.sign}>管理者・看護師 Dさん（架空の人物です）</p>
          </div>
        </Pop>
      </section>

      <section className={`${s.section} ${u.numSection}`}>
        <h2 className={s.h2}><span>数字で見るたっくす</span></h2>
        <ul className={u.numbers}>
          {numbers.map((n, i) => (
            <li key={n.label} style={{ background: n.color, animationDelay: `${i * -1.1}s` }}>
              <b><CountUp to={n.value} duration={1200 + i * 250} /><small>{n.unit}</small></b>
              <span>{n.label}</span>
            </li>
          ))}
        </ul>
        <p className={u.note}>※ 数字はデモ用の例示です</p>
      </section>

      <Wave fill="#fff4dc" />
      <section className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>なかまたち</span></h2>
        <div className={s.team}>
          {voices.map((v, i) => (
            <Pop key={v.name} delay={i * 140} className={u.memberTilt}>
              <figure className={s.member}>
                <DummyPhoto label={`${v.name}の写真`} tone={(["peach", "rose", "apricot"] as const)[i]} className={s.memberPhoto} />
                <figcaption>
                  <strong>{v.name}</strong>
                  <small>{v.years}</small>
                  <p>{v.text}</p>
                </figcaption>
              </figure>
            </Pop>
          ))}
        </div>
      </section>
      <Wave fill="#fff4dc" flip />

      <section id="access" className={s.section}>
        <h2 className={s.h2}><span>ステーションの場所</span></h2>
        <div className={u.access}>
          <div className={u.map} aria-label="ステーション周辺の地図（イメージ）" role="img">
            <span className={u.road1} />
            <span className={u.road2} />
            <span className={u.road3} />
            <span className={u.park}>デモ公園</span>
            <span className={u.station}>デモ駅</span>
            <span className={u.pin}><i>たっくす</i></span>
          </div>
          <dl className={u.info}>
            <div><dt>なまえ</dt><dd>{station.name}</dd></div>
            <div><dt>ばしょ</dt><dd>{station.address}</dd></div>
            <div><dt>アクセス</dt><dd>デモ駅から歩いて5分（架空）</dd></div>
            <div><dt>でんわ</dt><dd>{station.tel}</dd></div>
            <div><dt>じかん</dt><dd>{station.hours}</dd></div>
            <div><dt>エリア</dt><dd>{station.area}</dd></div>
          </dl>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}><span>おしらせ</span></h2>
        <ul className={u.news}>
          {news.map((n) => (
            <li key={n.title}>
              <span className={u.newsLabel}>{n.label}</span>
              <time>{n.date}</time>
              <span>{n.title}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={u.cta}>
        <div className={u.ctaInner}>
          <p className={s.bubble}>なかま募集中！</p>
          <h2 className={s.recruitTitle}>このチームで、<br />いっしょに働きませんか。</h2>
          <p className={s.small}>見学・カジュアル面談だけでも大歓迎です</p>
          <div className={u.ctaBtns}>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報をみる</Link>
            <Link href="/hp/nursing/d/staff/" className={u.btnGhost}>なかまたちを見る</Link>
          </div>
        </div>
      </section>
    </>
  );
}
