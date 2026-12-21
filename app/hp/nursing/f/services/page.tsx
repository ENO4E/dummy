import type { Metadata } from "next";
import Link from "next/link";
import s from "../f.module.css";
import Reveal from "../../../_shared/Reveal";
import { services, station } from "../../_shared/data";
import { Contact, Icon, type IconName, Pattern, Photo, Sprig } from "../parts";

export const metadata: Metadata = { title: "サービス | F案 Nordic Natural" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details: { icon: IconName; img: string; alt: string; pos: string; items: string[] }[] = [
  { icon: "drop", img: "scene-visit", alt: "ご自宅で体調を確かめる看護師", pos: "50% 40%", items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"] },
  { icon: "walk", img: "scene-rehab", alt: "理学療法士とリハビリをするご利用者", pos: "50% 40%", items: ["立つ・歩く・座る練習", "手すりや段差、家具の配置の提案", "飲み込み（嚥下）の練習", "近所の散歩・買い物の練習"] },
  { icon: "candle", img: "scene-consult", alt: "ご家族の相談にのる看護師", pos: "50% 40%", items: ["痛みや息苦しさをやわらげるケア", "ご家族の不安や疲れのご相談", "24時間いつでもつながる連絡体制", "主治医・ケアマネジャーとの連携"] },
  { icon: "sprout", img: "staff-nurse2", alt: "訪問看護師", pos: "50% 25%", items: ["医療的ケア児のおうちケア", "成長・発達のご相談", "こころの不調の方の生活リズムの支え", "学校や職場への復帰のご相談"] },
];

const worries = ["退院後の暮らしが不安", "床ずれが心配", "お薬の管理がむずかしい", "介護で疲れてきた", "最期は家で過ごしたい", "子どもの医療的ケア", "ひとり暮らしの親が心配", "リハビリを続けたい"];

const week = [
  { day: "月", visit: "看護", text: "体調の確認・お薬の整理" },
  { day: "火", visit: "", text: "" },
  { day: "水", visit: "リハビリ", text: "歩く練習・お散歩" },
  { day: "木", visit: "", text: "" },
  { day: "金", visit: "看護", text: "入浴の介助・皮膚のケア" },
  { day: "土", visit: "", text: "" },
  { day: "日", visit: "", text: "" },
];

const faqs = [
  { q: "どんな人が使えますか？", a: "お子さんからご高齢の方まで、病気や障がいがあってご自宅で療養している方が対象です。主治医の指示書があれば利用できます。" },
  { q: "医療保険と介護保険、どちらを使いますか？", a: "年齢やご病気によって変わります。どちらが使えるかは、最初のご相談のときに一緒に確認します。" },
  { q: "夜中に具合が悪くなったら？", a: "契約された方には24時間つながる電話番号をお伝えしています。必要に応じて看護師が伺います。" },
  { q: "ケアマネジャーがいなくても相談できますか？", a: "はい。ご本人やご家族から直接ご連絡いただいて大丈夫です。" },
];

export default function DesignFServices() {
  return (
    <>
      <section className={s.pageHero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Services</p>
          <h1 className={s.pageTitle}>暮らしに合わせて、<br />ケアを組み立てる。</h1>
          <p className={s.heroLead}>
            病院で受けていたケアの多くは、ご自宅でも続けられます。主治医やケアマネジャーと相談しながら、その方とご家族に合った訪問の形を一緒に考えます。
          </p>
        </div>
        <div className={s.pageHeroArt}>
          <span className={s.sun} aria-hidden="true" />
          <Photo src="scene-rehab" alt="リハビリの様子" className={s.pageHeroPhoto} pos="50% 40%" />
          <Sprig className={s.heroSprig2} />
        </div>
      </section>

      <Pattern />

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>Worries</p>
          <h2 className={s.h2}>こんなとき、ご相談ください</h2>
        </Reveal>
        <ul className={s.worries}>
          {worries.map((w, i) => (
            <li key={w}>
              <Reveal variant="zoom" delay={i * 60} className={s.worry}>{w}</Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${s.section} ${s.linen}`}>
        <Reveal>
          <p className={s.eyebrow}>4 Cares</p>
          <h2 className={s.h2}>4つのケア</h2>
        </Reveal>
        <div className={s.details}>
          {services.map((v, i) => {
            const d = details[i];
            return (
              <article key={v.no} className={`${s.detail} ${i % 2 ? s.detailRev : ""}`}>
                <Reveal variant={i % 2 ? "right" : "left"} className={s.detailArt}>
                  <Photo src={d.img} alt={d.alt} className={s.detailPhoto} pos={d.pos} />
                </Reveal>
                <Reveal delay={150} className={s.detailText}>
                  <p className={s.detailHead}>
                    <Icon name={d.icon} />
                    <span>{v.no}</span>
                  </p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className={s.checks}>
                    {d.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>A Week</p>
          <h2 className={s.h2}>訪問のある一週間（例）</h2>
          <p className={s.sectionLead}>週2回の看護と、週1回のリハビリを組み合わせた例です。回数や時間は、状態とご希望に合わせて決めます。</p>
        </Reveal>
        <ol className={s.week}>
          {week.map((w, i) => (
            <li key={w.day} className={w.visit ? s.weekOn : undefined}>
              <Reveal delay={i * 80} variant="up">
                <b>{w.day}</b>
                {w.visit ? (
                  <>
                    <span className={s.weekTag}>{w.visit}</span>
                    <small>{w.text}</small>
                  </>
                ) : (
                  <small className={s.weekOff}>ご家族と</small>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.section} ${s.linen}`}>
        <Reveal>
          <p className={s.eyebrow}>Insurance</p>
          <h2 className={s.h2}>使える保険</h2>
        </Reveal>
        <div className={s.insurance}>
          <Reveal className={s.card} delay={0}>
            <Icon name="doc" className={s.cardIcon} />
            <h3>介護保険</h3>
            <p>要支援・要介護の認定を受けている方。ケアマネジャーのケアプランに訪問看護を組み込んで利用します。</p>
          </Reveal>
          <Reveal className={s.card} delay={140}>
            <Icon name="drop" className={s.cardIcon} />
            <h3>医療保険</h3>
            <p>40歳未満の方や、厚生労働大臣が定める疾病の方など。主治医の指示書をもとに利用します。</p>
          </Reveal>
        </div>
        <p className={s.statsNote}>※制度の説明はデモ用の簡略な例示です</p>
      </section>

      <section className={s.section}>
        <Reveal>
          <p className={s.eyebrow}>Q&amp;A</p>
          <h2 className={s.h2}>よくあるご質問</h2>
        </Reveal>
        <div className={s.faq}>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 90}>
              <details className={s.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <p className={s.more}>
          <Link href="/hp/nursing/f/about/" className={s.moreLink}>ステーションのご案内へ <span aria-hidden="true">→</span></Link>
        </p>
      </section>

      <Contact tel={station.tel} hours={station.hours} />
    </>
  );
}
