import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import u from "../sub.module.css";
import DummyPhoto, { type Tone } from "../../_shared/DummyPhoto";
import { services, station } from "../../_shared/data";
import { Bubbles, Marquee, Wave } from "../parts";
import Pop from "../Pop";

export const metadata: Metadata = { title: "できること | D案 Organic" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details: { items: string[]; photo: string; tone: Tone; color: string; sticker: string }[] = [
  { items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"], photo: "血圧を測る看護師", tone: "lemon", color: "#ffe39a", sticker: "主治医と\nいっしょに" },
  { items: ["歩く・立つ・座る練習", "手すりや段差のアドバイス", "飲み込み（嚥下）の練習", "お散歩・外出の練習"], photo: "リビングでリハビリの様子", tone: "peach", color: "#c8ecd5", sticker: "PT・OTが\n伺います" },
  { items: ["痛みや苦しさをやわらげるケア", "ご家族の不安や疲れの相談", "24時間いつでも連絡できる体制", "主治医・ケアマネジャーとの連携"], photo: "ご家族と笑い合う時間", tone: "rose", color: "#ffd3c8", sticker: "おうちで\nさいごまで" },
  { items: ["医療的ケア児のおうちケア", "成長や発達の相談", "お薬や生活リズムのサポート", "学校・社会への復帰の相談"], photo: "お子さんの手を取る看護師", tone: "apricot", color: "#ffd9e0", sticker: "こどもも\nこころも" },
];

const worries = ["退院後の生活が不安…", "床ずれが心配", "お薬の管理が大変", "介護でつかれてきた", "さいごは家で過ごしたい", "こどもの医療的ケア", "ひとり暮らしの親が心配", "リハビリを続けたい"];

export default function DesignDServices() {
  return (
    <>
      <section className={u.pageHero}>
        <div>
          <p className={s.bubble}>できること</p>
          <h1 className={u.pageTitle}>
            おうちで受けられる
            <br />
            <span className={s.u1}>ケア</span>のこと。
          </h1>
          <p className={s.heroLead}>
            病院で受けていたケアの多くは、おうちでも続けられます。看護師とリハビリの先生が、主治医やケアマネジャーと連携しながら、その人に合ったケアを考えます。
          </p>
        </div>
        <div className={u.pageArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <DummyPhoto label="リハビリの様子" tone="peach" className={s.blobPhoto} />
          <span className={`${s.sticker} ${s.st1} ${u.float}`}>医療保険も<br />介護保険も</span>
          <svg className={s.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2v36M2 20h36M7 7l26 26M33 7 7 33" /></svg>
          <Bubbles />
        </div>
      </section>

      <Marquee />

      <section className={s.section}>
        <h2 className={s.h2}><span>4つのケア</span></h2>
        <div className={u.details}>
          {services.map((v, i) => {
            const d = details[i];
            return (
              <article key={v.no} className={`${u.detail} ${i % 2 ? u.detailRev : ""}`}>
                <div className={u.detailArt}>
                  <div className={u.detailBlob} style={{ background: d.color }} aria-hidden="true" />
                  <DummyPhoto label={d.photo} tone={d.tone} className={u.detailPhoto} />
                  <span className={u.detailSticker}>{d.sticker}</span>
                </div>
                <Pop className={u.detailText} style={{ background: d.color }} delay={120}>
                  <span className={s.svcNo}>{v.no}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className={u.checks}>
                    {d.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </Pop>
              </article>
            );
          })}
        </div>
      </section>

      <Wave fill="#fff4dc" />
      <section className={`${s.section} ${s.cream}`}>
        <h2 className={s.h2}><span>こんなとき、ご相談ください</span></h2>
        <ul className={u.worries}>
          {worries.map((w, i) => (
            <li key={w} style={{ animationDelay: `${i * -0.7}s` }}>{w}</li>
          ))}
        </ul>
        <div className={u.insurance}>
          <Pop>
            <article>
              <span className={u.insIcon} aria-hidden="true">🏥</span>
              <h3>医療保険でのご利用</h3>
              <p>主治医が訪問看護が必要と判断した方。年齢を問わず、赤ちゃんから利用できます。</p>
            </article>
          </Pop>
          <Pop delay={140}>
            <article>
              <span className={u.insIcon} aria-hidden="true">🏠</span>
              <h3>介護保険でのご利用</h3>
              <p>要支援・要介護の認定を受けている方。ケアプランに組み込んで利用します。</p>
            </article>
          </Pop>
        </div>
        <p className={u.note}>※ ご利用の保険や負担の割合で費用は変わります。くわしくはお問い合わせください（デモ用の説明）。</p>
      </section>
      <Wave fill="#fff4dc" flip />

      <Marquee reverse words={["まずはお電話で", "ケアマネさん経由もOK", "見学・相談だけでも", "土日の相談もどうぞ"]} />

      <section className={u.cta}>
        <div className={u.ctaInner}>
          <p className={s.bubble}>まずはお気軽に！</p>
          <h2 className={s.recruitTitle}>どんなことでも、<br />まずはおはなしから。</h2>
          <p className={u.ctaTel}>📞 {station.tel}</p>
          <p className={s.small}>{station.hours}</p>
          <div className={u.ctaBtns}>
            <Link href="/hp/nursing/d/flow/" className={s.btn}>ご利用の流れをみる</Link>
            <Link href="/hp/nursing/d/about/" className={u.btnGhost}>ステーション案内へ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
