import type { Metadata } from "next";
import Link from "next/link";
import s from "../g.module.css";
import Reveal from "../../../_shared/Reveal";
import { services, station } from "../../_shared/data";
import { Bubble, Contact, Icon, type IconName, Orbs, Photo, StickerBelt } from "../parts";

export const metadata: Metadata = { title: "サービス | G案 Pastel Gradient" };

const tones = ["toneLav", "toneMint", "toneSky", "tonePink"];
const icons: IconName[] = ["drop", "walk", "heart", "star"];

// 各サービスの詳しい内容（デモ用の架空の文言）
const details: { img: string; alt: string; items: string[]; bubble: string }[] = [
  { img: "scene-visit", alt: "ご自宅で体調を確かめる看護師", items: ["点滴・注射", "カテーテル管理", "床ずれのケア", "お薬の整理", "在宅酸素"], bubble: "主治医と連携" },
  { img: "scene-rehab", alt: "リハビリの様子", items: ["歩く練習", "立ち上がり", "手すりの提案", "飲み込みの練習", "外出の練習"], bubble: "PT・OTが伺います" },
  { img: "scene-consult", alt: "ご家族の相談にのる看護師", items: ["痛みのケア", "ご家族の相談", "24時間の連絡", "お看取りの支え"], bubble: "最期までおうちで" },
  { img: "staff-nurse2", alt: "訪問看護師", items: ["医療的ケア児", "発達の相談", "生活リズム", "復学・復職の相談"], bubble: "こどもも、こころも" },
];

const worries = ["退院したあとが不安", "薬が多くて混乱する", "床ずれが心配", "介護でへとへと", "家で最期まで過ごしたい", "子どもの医療的ケア", "ひとり暮らしの親が心配", "リハビリを続けたい"];

const faqs = [
  { q: "どんな人が使えるの？", a: "赤ちゃんからご高齢の方まで、おうちで療養している方ならどなたでも。主治医の「指示書」があれば使えます。" },
  { q: "医療保険と介護保険、どっち？", a: "年齢やご病気で変わります。最初の相談のときに、どちらが使えるか一緒に確認しますね。" },
  { q: "夜中に具合が悪くなったら？", a: "契約した方には24時間つながる番号をお伝えしています。必要なら看護師が伺います。" },
  { q: "ケアマネさんがいなくても大丈夫？", a: "はい、ご本人やご家族から直接ご連絡ください。" },
];

export default function DesignGServices() {
  return (
    <>
      <section className={s.pageHero}>
        <Orbs />
        <div className={s.heroText}>
          <p className={s.chip}><span className={s.chipDot} />Services</p>
          <h1 className={s.pageTitle}>病院のケアを、<br /><span className={s.grad}>おうちで</span>つづける。</h1>
          <p className={s.heroLead}>看護師と療法士が、主治医・ケアマネジャーとチームになって、その人に合ったケアを考えます。</p>
          <nav className={s.jump} aria-label="ページ内リンク">
            {services.map((v) => <a key={v.no} href={`#svc-${v.no}`}>{v.title}</a>)}
          </nav>
        </div>
        <div className={s.pageArt}>
          <Photo src="scene-rehab" alt="リハビリの様子" className={s.pagePhoto} pos="50% 40%" />
          <Bubble className={s.pb1} tone="mint">医療保険も介護保険も</Bubble>
          <Bubble className={s.pb2} tone="lav" tail="right">相談は無料</Bubble>
        </div>
      </section>

      <StickerBelt words={worries} />

      <section className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Worries</p>
          <h2 className={s.h2}>こんなとき、話してね</h2>
        </Reveal>
        <ul className={s.cloud}>
          {worries.map((w, i) => (
            <li key={w}>
              <Reveal variant="zoom" delay={i * 70}>
                <span className={`${s.cloudItem} ${s[tones[i % 4]]}`}>{w}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Reveal className={s.head}>
          <p className={s.en}>4 Cares</p>
          <h2 className={s.h2}>4つのケア</h2>
        </Reveal>
        <div className={s.details}>
          {services.map((v, i) => {
            const d = details[i];
            return (
              <article key={v.no} id={`svc-${v.no}`} className={`${s.detail} ${s[tones[i]]}`}>
                <Reveal variant="zoom" className={s.detailArt}>
                  <Photo src={d.img} alt={d.alt} className={s.detailPhoto} pos={i === 3 ? "50% 25%" : "50% 40%"} />
                  <Bubble className={s.detailBubble} tone="white">{d.bubble}</Bubble>
                </Reveal>
                <Reveal delay={150} className={s.detailText}>
                  <span className={s.cardIcon}><Icon name={icons[i]} /></span>
                  <p className={s.en}>Care {v.no}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className={s.pills}>
                    {d.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className={s.section}>
        <Reveal className={s.head}>
          <p className={s.en}>Insurance</p>
          <h2 className={s.h2}>使える保険は2つ</h2>
        </Reveal>
        <div className={s.vs}>
          <Reveal variant="left">
            <div className={`${s.vsCard} ${s.toneLav}`}>
              <h3>介護保険</h3>
              <p>要支援・要介護の認定がある方。ケアマネジャーのケアプランに入れて使います。</p>
            </div>
          </Reveal>
          <span className={s.vsMark} aria-hidden="true">or</span>
          <Reveal variant="right">
            <div className={`${s.vsCard} ${s.toneMint}`}>
              <h3>医療保険</h3>
              <p>40歳未満の方や、国が定める病気の方など。主治医の指示書で使います。</p>
            </div>
          </Reveal>
        </div>
        <p className={s.note}>※制度の説明はデモ用の簡略な例示です</p>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Reveal className={s.head}>
          <p className={s.en}>Q&amp;A</p>
          <h2 className={s.h2}>よくある質問</h2>
        </Reveal>
        <div className={s.chat}>
          {faqs.map((f) => (
            <div key={f.q} className={s.chatPair}>
              <Reveal variant="left" className={s.chatAsk}>
                <span className={s.chatAvatar} aria-hidden="true">Q</span>
                <p>{f.q}</p>
              </Reveal>
              <Reveal variant="right" delay={250} className={s.chatAnswer}>
                <p>{f.a}</p>
                <span className={`${s.chatAvatar} ${s.chatAvatarL}`} aria-hidden="true">A</span>
              </Reveal>
            </div>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/g/staff/" className={`${s.puffy} ${s.puffyWhite}`}>伺うスタッフを見る →</Link></p>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
