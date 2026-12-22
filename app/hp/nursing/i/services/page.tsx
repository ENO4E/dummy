import type { Metadata } from "next";
import s from "../i.module.css";
import Reveal from "../../../_shared/Reveal";
import Show from "../Show";
import { BackCover, Columns, Flip, Folio, Opener, Photo, Pull } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "できること | I案 Photo Magazine" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const chapters = [
  {
    img: "/images/nursing-real/scene-visit.svg",
    alt: "看護師がご自宅でご利用者の体調を確認している様子（イメージ・架空の人物）",
    caption: "体調の確認は、世間話をしながら。（架空の人物）",
    title: "病院のケアを、\nそのまま家へ。",
    items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"],
  },
  {
    img: "/images/nursing-real/scene-rehab.svg",
    alt: "理学療法士がご利用者の歩く練習を支えている様子（イメージ・架空の人物）",
    caption: "玄関の段差は、いちばん身近なリハビリの場。（架空の人物）",
    title: "もう一度、\n台所に立つために。",
    items: ["歩く・立つ・座るの練習", "手すりや段差など住まいの助言", "飲み込み（嚥下）の練習", "近所への散歩・外出の練習"],
  },
  {
    img: "/images/nursing-real/scene-consult.svg",
    alt: "ご家族と看護師がこれからのことを相談している様子（イメージ・架空の人物）",
    caption: "ご家族の不安に耳を傾けるのも、大切なケア。（架空の人物）",
    title: "最期の時間を、\n住み慣れた部屋で。",
    items: ["痛みや苦しさをやわらげるケア", "ご家族の不安や疲れの相談", "24時間いつでも連絡できる体制", "主治医・ケアマネジャーとの連携"],
  },
  {
    img: "/images/nursing-real/staff-nurse2.svg",
    alt: "小児・精神科の訪問を担当する看護師（イメージ・架空の人物）",
    caption: "小児の在宅ケアを担当する看護師 Dさん。（架空の人物）",
    title: "小さな手と、\n揺れるこころに。",
    items: ["医療的ケア児の在宅ケア", "成長・発達や育児の相談", "こころの不調に寄り添う訪問", "学校や地域とのつなぎ"],
  },
];

// 1回の訪問（デモ用の例示）
const timetable = [
  { time: "10:00", title: "到着・ごあいさつ", text: "表情や声の調子から、いつもと違うところがないかを感じ取ります。" },
  { time: "10:10", title: "体調の確認", text: "血圧・脈・体温・呼吸を測り、前回からの変化を確かめます。" },
  { time: "10:20", title: "ケア・リハビリ", text: "処置や清拭、体を動かす練習を、その方のペースで行います。" },
  { time: "10:50", title: "記録と共有", text: "その場でタブレットに記録し、ご家族に今日の様子をお伝えします。" },
];

const qa = [
  { q: "どんな人が利用できますか？", a: "赤ちゃんからお年寄りまで、病気や障がいがあってご自宅で療養している方が対象です。主治医の指示書があれば利用できます。" },
  { q: "医療保険と介護保険、どちらを使いますか？", a: "年齢やご病気、介護認定の有無によって変わります。どちらになるかは、ご相談のときに一緒に確認します。" },
  { q: "夜中に具合が悪くなったら？", a: "24時間つながる電話で看護師が相談に乗り、必要なときはご自宅に伺います。" },
];

export default function DesignIServices() {
  return (
    <>
      <Opener
        no="08"
        en="Care"
        label="できること"
        title={"暮らしの場で、\n看護をする。"}
        lead="病院で受けていたケアの多くは、ご自宅でも続けられます。看護師とリハビリ職が、主治医・ケアマネジャーと連携しながら、その人に合ったケアを組み立てます。"
        img="/images/nursing-real/scene-rehab.svg"
        alt="ご自宅でリハビリをする理学療法士とご利用者（イメージ・架空の人物）"
        credit="Photo: 写実寄りのイラスト（架空の人物）"
      />

      <section className={s.section}>
        <Folio no="09" en="Introduction" label="はじめに" />
        <Columns cols={3}>
          <p className={s.dropcap}>
            訪問看護は、看護師などがご自宅に伺い、療養生活を支えるサービスです。病院のように毎日医師がそばにいるわけではないからこそ、看護師が「目」となり、小さな変化を見つけて主治医につなぎます。
          </p>
          <p>
            タックスが大切にしているのは、ケアの内容を「その人の暮らし」から考えることです。お風呂が好きな方には入浴のお手伝いを、散歩が日課だった方には外を歩く練習を。
          </p>
          <p>
            ここでは、私たちが行っている4つのケアを、実際の訪問の様子とともにご紹介します。（掲載の人物・エピソードはすべて架空です）
          </p>
        </Columns>
      </section>

      {/* 4つのケア（誌面の見開きのように） */}
      {services.map((v, i) => {
        const c = chapters[i];
        return (
          <section key={v.no} className={`${s.section} ${i % 2 ? s.cream : ""}`}>
            <Folio no={String(10 + i * 2).padStart(2, "0")} en={`Care ${v.no}`} label={v.title} />
            <article className={`${s.chapter} ${i % 2 ? s.chapterRev : ""}`}>
              <Photo src={c.img} alt={c.alt} fig={`Fig.${v.no}`} caption={c.caption} tall={i === 3} pos={i === 3 ? "50% 30%" : "50% 40%"} className={s.chapterImg} />
              <div className={s.chapterText}>
                <p className={s.bigNo} aria-hidden="true">{v.no}</p>
                <p className={s.kicker}>{v.title}</p>
                <Flip text={c.title} className={s.h2} />
                <p className={s.lead}>{v.text}</p>
                <Show as="ul" className={s.checklist}>
                  {c.items.map((it, j) => (
                    <li key={it} style={{ transitionDelay: `${j * 90}ms` }}>{it}</li>
                  ))}
                </Show>
              </div>
            </article>
          </section>
        );
      })}

      {/* タイムテーブル */}
      <section className={`${s.section} ${s.dark}`}>
        <Folio no="18" en="Time table" label="1回の訪問" />
        <Flip text={"ある日の、\n60分。"} className={s.h2} />
        <div className={s.timetable}>
          {timetable.map((t, i) => (
            <Reveal key={t.time} delay={i * 140} variant="up">
              <div className={s.tt}>
                <p className={s.ttTime}>{t.time}</p>
                <p className={s.ttTitle}>{t.title}</p>
                <p className={s.ttText}>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※時間はデモ用の例示です。ケアの内容によって変わります</p>
      </section>

      {/* 保険のコラム */}
      <section className={s.section}>
        <Folio no="20" en="Column" label="使える保険のこと" />
        <div className={s.columnBox}>
          <Reveal variant="left">
            <div className={s.columnCard}>
              <p className={s.kicker}>Column A</p>
              <h3>介護保険で利用する</h3>
              <p>要支援・要介護の認定を受けている方。ケアマネジャーが作るケアプランに組み込んで利用します。ほかの介護サービスと組み合わせることもできます。</p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className={s.columnCard}>
              <p className={s.kicker}>Column B</p>
              <h3>医療保険で利用する</h3>
              <p>介護認定のない方、小児の方、厚生労働大臣が定める病気の方など。主治医の指示書をもとに、状態によっては毎日の訪問も行います。</p>
            </div>
          </Reveal>
        </div>
        <p className={s.note}>※どちらの保険になるか、ご負担がどのくらいかは、ご相談のときに個別にご説明します</p>
      </section>

      {/* Q&A */}
      <section className={`${s.section} ${s.cream}`}>
        <Folio no="22" en="Q & A" label="よくある質問" />
        <div className={s.qa}>
          {qa.map((x, i) => (
            <Reveal key={x.q} delay={i * 100}>
              <div className={s.qaItem}>
                <p className={s.qaQ}><span>Q.</span>{x.q}</p>
                <p className={s.qaA}><span>A.</span>{x.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Pull by="看護師 Aさん（架空の人物）">迷ったら、まず電話を。使うかどうかは、そのあとで一緒に決めればいいんです。</Pull>
      </section>

      <BackCover />
    </>
  );
}
