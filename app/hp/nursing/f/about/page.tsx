import type { Metadata } from "next";
import Link from "next/link";
import s from "../f.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { station } from "../../_shared/data";
import { Contact, Leaf, Pattern, Photo, Sprig } from "../parts";

export const metadata: Metadata = { title: "ステーション案内 | F案 Nordic Natural" };

// スタッフ紹介（架空の人物・デモ用の文言）
const staff = [
  { img: "staff-manager", role: "管理者・看護師", name: "サンプル 花子", text: "病棟で20年。家に帰りたいという声に応えたくて、この仕事を選びました。" },
  { img: "staff-nurse1", role: "看護師", name: "デモ 由紀", text: "お庭の花の話から、体の変化に気づくこともあります。" },
  { img: "staff-nurse2", role: "看護師", name: "テスト 健太", text: "小児の訪問を担当。お子さんの「できた」を一緒に喜んでいます。" },
  { img: "staff-pt", role: "理学療法士", name: "ダミー 綾", text: "台所に立つ、玄関を出る。暮らしの動作をリハビリにします。" },
];

const history = [
  { year: "2014", text: "看護師3名で開所" },
  { year: "2017", text: "理学療法士・作業療法士が加わり、訪問リハビリを開始" },
  { year: "2020", text: "24時間の連絡体制を整備" },
  { year: "2023", text: "小児・精神科の訪問看護を開始" },
  { year: "2026", text: "スタッフ18名に。地域の勉強会を毎月開催" },
];

const info = [
  { k: "事業所名", v: station.name },
  { k: "所在地", v: station.address },
  { k: "電話", v: station.tel },
  { k: "営業時間", v: station.hours },
  { k: "訪問エリア", v: station.area },
  { k: "職員", v: "看護師12名・理学療法士3名・作業療法士2名・事務1名（例示）" },
];

export default function DesignFAbout() {
  return (
    <>
      <section className={s.pageHero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>About us</p>
          <h1 className={s.pageTitle}>小さな町の、<br />顔の見えるステーション。</h1>
          <p className={s.heroLead}>
            大きな窓と木の机のある事務所から、自転車と車で町を回っています。ご利用者さまの顔と名前、お庭の花の名前まで覚えている。そんな距離感を大切にしています。
          </p>
        </div>
        <div className={s.pageHeroArt}>
          <span className={s.sun} aria-hidden="true" />
          <Photo src="scene-team" alt="ステーションのスタッフ3人" className={s.pageHeroPhoto} pos="50% 35%" />
          <Sprig className={s.heroSprig1} />
        </div>
      </section>

      <Pattern />

      <section className={s.section}>
        <div className={s.message}>
          <Reveal variant="left" className={s.messageArt}>
            <Photo src="staff-manager" alt="管理者の看護師" className={s.messagePhoto} pos="50% 28%" />
          </Reveal>
          <Reveal variant="right" delay={150} className={s.messageText}>
            <p className={s.eyebrow}>Message</p>
            <h2 className={s.h2}>「家がいちばん」を、<br />あきらめないために。</h2>
            <p>
              病気や障がいがあっても、住み慣れた家で、いつものように暮らしたい。そう願う方とご家族のそばに、いつでも頼れる看護師がいる。それが私たちの目指す姿です。
            </p>
            <p>
              ていねいに、急がずに。一人ひとりの暮らしに合わせたケアを、チームで届けていきます。
            </p>
            <p className={s.sign}>管理者・看護師　サンプル 花子</p>
          </Reveal>
        </div>
      </section>

      <section className={`${s.section} ${s.linen}`}>
        <Reveal>
          <p className={s.eyebrow}>Staff</p>
          <h2 className={s.h2}>スタッフ紹介</h2>
        </Reveal>
        <div className={s.staff}>
          {staff.map((v, i) => (
            <Reveal key={v.name} delay={i * 120}>
              <figure className={s.member}>
                <Photo src={v.img} alt={`${v.role}`} className={s.memberPhoto} pos="50% 26%" />
                <figcaption>
                  <small>{v.role}</small>
                  <strong>{v.name}</strong>
                  <p>{v.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className={s.statsNote}>※スタッフはすべて架空の人物です</p>
      </section>

      <section className={s.stats}>
        {[
          { to: 12, unit: "年", label: "地域での訪問" },
          { to: 18, unit: "名", label: "スタッフ" },
          { to: 96, unit: "%", label: "ご利用者の継続率" },
          { to: 12, unit: "回", label: "年間の地域勉強会" },
        ].map((v, i) => (
          <Reveal key={v.label} delay={i * 100} className={s.stat}>
            <strong>
              <CountUp to={v.to} />
              <small>{v.unit}</small>
            </strong>
            <span>{v.label}</span>
          </Reveal>
        ))}
        <p className={s.statsNote}>※数値はデモ用の例示です</p>
      </section>

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>History</p>
          <h2 className={s.h2}>あゆみ</h2>
        </Reveal>
        <ol className={s.history}>
          {history.map((h, i) => (
            <li key={h.year}>
              <Reveal variant="left" delay={i * 110} className={s.historyItem}>
                <Leaf className={s.historyLeaf} />
                <b>{h.year}</b>
                <span>{h.text}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.section} ${s.linen}`}>
        <div className={s.twoCol}>
          <Reveal>
            <p className={s.eyebrow}>Office</p>
            <h2 className={s.h2}>事業所の概要</h2>
            <dl className={s.info}>
              {info.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={150}>
            <div className={s.map} role="img" aria-label="訪問エリアの地図（イメージ）">
              <svg viewBox="0 0 400 300" aria-hidden="true">
                <path className={s.mapRiver} d="M-10 220C80 200 120 250 200 230S330 160 410 180" />
                <path className={s.mapRoad} d="M40 -10 120 310M-10 90H410M260 -10 300 310" />
                <circle className={s.mapArea} cx="190" cy="140" r="110" />
                <circle className={s.mapPin} cx="190" cy="140" r="9" />
              </svg>
              <span className={s.mapLabel}>ステーション</span>
              <span className={s.mapArea2}>訪問エリア（目安）</span>
            </div>
            <p className={s.statsNote}>※地図はイメージです</p>
          </Reveal>
        </div>
        <p className={s.more}>
          <Link href="/hp/nursing/recruit/" className={s.moreLink}>採用情報を見る <span aria-hidden="true">→</span></Link>
        </p>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
