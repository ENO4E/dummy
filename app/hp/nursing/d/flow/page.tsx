import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import { flow, station } from "../../_shared/data";
import { Bubbles, Marquee, Wave } from "../parts";
import Pop from "../Pop";

export const metadata: Metadata = { title: "ご利用の流れ・Q&A | D案 Organic" };

// 各ステップの補足（デモ用の架空の文言）
const stepExtra = [
  { icon: "☎", note: "相談だけでも、もちろんOK", color: "#ffe39a" },
  { icon: "🏠", note: "30〜60分ほど、おはなしします", color: "#c8ecd5" },
  { icon: "📝", note: "お手続きはステーションが代行", color: "#ffd3c8" },
  { icon: "🌱", note: "状態に合わせて、計画を見直し", color: "#ffd9e0" },
];

// ステップのカードの中心（4段・左右交互）を通る、くねくね道
const roadD = "M250 125 C 250 250, 750 250, 750 375 S 250 500, 250 625 S 750 750, 750 875";

const firstVisit = [
  { icon: "💬", title: "ご希望をおききします", text: "「どう過ごしたいか」を、ご本人とご家族からゆっくり伺います。" },
  { icon: "🩺", title: "からだの状態の確認", text: "血圧や体温、お薬、いま困っていることを確認します。" },
  { icon: "🛏", title: "おうちの様子を拝見", text: "ベッドまわりや段差、お風呂など、暮らしの動線を見ます。" },
  { icon: "📅", title: "訪問の曜日と時間", text: "ご家族の予定やデイサービスと重ならないように決めます。" },
  { icon: "📞", title: "緊急時の連絡方法", text: "夜間・休日につながる電話番号と、連絡の目安をお伝えします。" },
  { icon: "🤝", title: "連携先の確認", text: "主治医・ケアマネジャー・ヘルパーさんとの連絡の仕方を決めます。" },
];

// ご利用者向けのよくある質問（デモ用の架空の内容）
const qa = [
  { q: "どんな人が利用できますか？", a: "赤ちゃんからお年寄りまで、病気や障がいがあっておうちで療養している方なら、どなたでも。主治医の指示書があれば利用できます。" },
  { q: "かかりつけのお医者さんがいません。", a: "だいじょうぶです。地域の在宅医をご紹介できますので、まずはお電話でご相談ください。" },
  { q: "家族がいない時間でも来てもらえますか？", a: "はい。ご本人の同意があれば伺えます。その日の様子は連絡ノートでご家族にお伝えします。" },
  { q: "夜中に具合が悪くなったら？", a: "24時間つながる電話があります。看護師がおはなしを聞き、必要なときはおうちに伺います。" },
  { q: "途中でやめたり、回数を変えたりできますか？", a: "できます。体調や暮らしの変化にあわせて、いつでも一緒に見直しましょう。" },
];

const desks = [
  { icon: "👪", who: "ご本人・ご家族", text: "「ちょっと聞いてみたい」だけでも大歓迎。看護師がおこたえします。", color: "#ffe39a" },
  { icon: "🗂", who: "ケアマネジャーさん", text: "ケアプランへの組み込みや、空き状況のお問い合わせもどうぞ。", color: "#c8ecd5" },
  { icon: "🏥", who: "病院・クリニック", text: "退院前のカンファレンスにも伺います。地域連携室からのご連絡もお待ちしています。", color: "#ffd3c8" },
];

export default function DesignDFlow() {
  return (
    <>
      <section className={u.pageHero}>
        <div>
          <p className={s.bubble}>ご利用の流れ</p>
          <h1 className={u.pageTitle}>
            <span className={s.drop}>はじめてでも、</span>
            <br />
            <span className={s.drop}><span className={s.u1}>だいじょうぶ</span>。</span>
          </h1>
          <p className={s.heroLead}>
            ご相談から訪問がはじまるまで、看護師がひとつずつ一緒に進めます。ケアマネジャーさんや病院からのご紹介でも、ご家族から直接でも受け付けています。
          </p>
        </div>
        <div className={u.pageArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="ご家族と談笑する看護師" tone="rose" className={s.blobPhoto} />
          <span className={`${s.sticker} ${s.st1} ${u.float}`}>相談は<br />無料です</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
          <Bubbles />
        </div>
      </section>

      <Marquee words={["ご相談", "ご自宅で面談", "主治医の指示書", "訪問スタート", "いつでも見直し"]} />

      <section className={s.section}>
        <h2 className={s.h2}><span>4つのステップ</span></h2>
        {/* くねくね道が描かれていき、その上にステップのカードが弾んで現れる */}
        <Pop className={u.road}>
          <svg className={u.roadSvg} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <mask id="d-road-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
                <path className={u.roadMask} d={roadD} pathLength={1} />
              </mask>
            </defs>
            <g mask="url(#d-road-mask)">
              <path className={u.roadBase} d={roadD} />
              <path className={u.roadDash} d={roadD} />
            </g>
          </svg>
          <ol className={u.steps}>
            {flow.map((f, i) => {
              const x = stepExtra[i];
              return (
                <li key={f.step}>
                  <Pop className={u.stepCard} delay={200 + i * 220} style={{ background: x.color }}>
                    <span className={u.stepIcon} aria-hidden="true">{x.icon}</span>
                    <span className={u.stepNum}>{f.step}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <span className={u.stepNote}>{x.note}</span>
                  </Pop>
                </li>
              );
            })}
          </ol>
        </Pop>
      </section>

      <Wave fill="#fff4dc" />
      <section className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>はじめての訪問で、お伺いすること</span></h2>
        <div className={u.memo}>
          {firstVisit.map((m, i) => (
            <Pop key={m.title} delay={i * 90} className={u.memoCard}>
              <span className={u.memoIcon} aria-hidden="true">{m.icon}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Pop>
          ))}
        </div>
      </section>
      <Wave fill="#fff4dc" flip />

      <section className={s.section}>
        <h2 className={s.h2}><span>よくあるご質問</span></h2>
        <div className={u.qaList}>
          {qa.map((x, i) => (
            <Pop key={x.q} delay={i * 80}>
              <details className={u.qa}>
                <summary>
                  <span className={u.qaQ} aria-hidden="true">Q</span>
                  <span>{x.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p><span className={u.qaA} aria-hidden="true">A</span>{x.a}</p>
              </details>
            </Pop>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}><span>ご相談の窓口</span></h2>
        <div className={u.desks}>
          {desks.map((d, i) => (
            <Pop key={d.who} delay={i * 130} className={u.desk} style={{ background: d.color }}>
              <span className={u.deskIcon} aria-hidden="true">{d.icon}</span>
              <h3>{d.who}</h3>
              <p>{d.text}</p>
              <a href={`tel:${station.tel}`} className={u.deskTel}>📞 {station.tel}</a>
            </Pop>
          ))}
        </div>
        <p className={u.note}>※ 電話番号はデモ用の架空のものです</p>
      </section>

      <Marquee reverse words={["まずはお電話で", "ケアマネさん経由もOK", "退院前のご相談も", "土日の相談もどうぞ"]} />

      <section className={u.cta}>
        <div className={u.ctaInner}>
          <p className={s.bubble}>まずはお気軽に！</p>
          <h2 className={s.recruitTitle}>どんなことでも、<br />まずはおはなしから。</h2>
          <p className={u.ctaTel}>📞 {station.tel}</p>
          <p className={s.small}>{station.hours}</p>
          <div className={u.ctaBtns}>
            <Link href="/hp/nursing/d/services/" className={s.btn}>できることをみる</Link>
            <Link href="/hp/nursing/d/about/" className={u.btnGhost}>ステーション案内へ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
