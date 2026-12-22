import type { Metadata } from "next";
import s from "../h.module.css";
import Reveal from "../../../_shared/Reveal";
import Paint from "../Paint";
import { Contact, PageHero, PaintedImg, Ribbon, Title, Wash } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "できること | H案 Watercolor" };

// 各サービスの詳しい内容（デモ用の架空の文言）
const details = [
  {
    img: "/images/nursing-real/scene-visit.svg",
    alt: "看護師がご自宅でご利用者と話している様子（イメージ・架空の人物）",
    color: "var(--peach)",
    hand: "病院のケアを、そのまま家へ。",
    items: ["点滴・注射の管理", "胃ろう・カテーテルの管理", "床ずれ（褥瘡）の予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器の管理"],
  },
  {
    img: "/images/nursing-real/scene-rehab.svg",
    alt: "理学療法士がご利用者のリハビリを支えている様子（イメージ・架空の人物）",
    color: "var(--sage)",
    hand: "もう一度、台所に立つために。",
    items: ["歩く・立つ・座るの練習", "手すりや段差など住まいの助言", "飲み込み（嚥下）の練習", "近所への散歩・外出の練習"],
  },
  {
    img: "/images/nursing-real/scene-consult.svg",
    alt: "ご家族と看護師が相談している様子（イメージ・架空の人物）",
    color: "var(--rose)",
    hand: "最期の時間を、住み慣れた部屋で。",
    items: ["痛みや苦しさをやわらげるケア", "ご家族の不安や疲れの相談", "24時間いつでも連絡できる体制", "主治医・ケアマネジャーとの連携"],
  },
  {
    img: "/images/nursing-real/staff-nurse2.svg",
    alt: "小児・精神科の訪問を担当する看護師（イメージ・架空の人物）",
    color: "var(--ochre)",
    hand: "小さな手と、揺れるこころに。",
    items: ["医療的ケア児の在宅ケア", "成長・発達や育児の相談", "こころの不調に寄り添う訪問", "学校や地域とのつなぎ"],
  },
];

// 1回の訪問（デモ用の例示）
const visit = [
  { time: "0分", title: "ごあいさつ", text: "表情や声の調子から、いつもと違うところがないかを感じ取ります。" },
  { time: "10分", title: "体調の確認", text: "血圧・脈・体温・呼吸を測り、前回からの変化を確かめます。" },
  { time: "20分", title: "ケア・リハビリ", text: "処置や清拭、体を動かす練習を、その方のペースで行います。" },
  { time: "50分", title: "記録とお伝え", text: "その場で記録し、ご家族に今日の様子と気をつけたいことをお伝えします。" },
];

const faq = [
  { q: "どんな人が利用できますか？", a: "赤ちゃんからお年寄りまで、病気や障がいがあってご自宅で療養している方が対象です。主治医の指示書があれば利用できます。" },
  { q: "医療保険と介護保険、どちらを使いますか？", a: "年齢やご病気、介護認定の有無によって変わります。どちらになるかは、ご相談のときに一緒に確認します。" },
  { q: "1回の訪問はどのくらいの時間ですか？", a: "30分〜90分の間で、ケアの内容に合わせて決めます。回数も週1回から毎日まで、状態に合わせて調整します。" },
  { q: "夜中に具合が悪くなったら？", a: "24時間つながる電話で看護師が相談に乗り、必要なときはご自宅に伺います。" },
];

export default function DesignHServices() {
  return (
    <>
      <PageHero
        crumb="できること"
        en="What we do"
        title={["暮らしの場で、", "看護をする。"]}
        lead="病院で受けていたケアの多くは、ご自宅でも続けられます。看護師とリハビリ職が、主治医・ケアマネジャーと連携しながら、その人に合ったケアを組み立てます。"
        img="/images/nursing-real/scene-visit.svg"
        alt="ご自宅で看護師とご利用者が笑顔で話す様子（イメージ・架空の人物）"
        seed={5}
      />

      <Ribbon words={services.map((v) => v.title).concat(["医療保険・介護保険", "24時間365日"])} />

      {/* サービスごとの詳しい内容 */}
      <section className={s.section}>
        <Title en="Four kinds of care">4つのケア</Title>
        {services.map((v, i) => {
          const d = details[i];
          return (
            <article key={v.no} className={`${s.detail} ${i % 2 ? s.detailRev : ""}`}>
              <PaintedImg src={d.img} alt={d.alt} seed={30 + i} className={s.detailImg} tint={d.color} pos={i === 3 ? "50% 30%" : "50% 40%"} />
              <div className={s.detailText}>
                <Reveal variant={i % 2 ? "left" : "right"}>
                  <p className={s.detailNo}>{v.no}</p>
                  <h3>{v.title}</h3>
                  <p className={s.detailHand}>{d.hand}</p>
                  <p>{v.text}</p>
                </Reveal>
                <Paint as="ul" className={s.checks}>
                  {d.items.map((it) => (
                    <li key={it}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13 C 6 15, 8 18, 9 20 C 12 13, 16 8, 22 4" pathLength={1} /></svg>
                      {it}
                    </li>
                  ))}
                </Paint>
              </div>
            </article>
          );
        })}
      </section>

      {/* 1回の訪問：縦の筆の線が引かれていく */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="One visit" color="var(--sage)" center>1回の訪問は、こんなふうに</Title>
        <Paint className={s.timeline}>
          <svg className={s.timelineLine} viewBox="0 0 20 400" preserveAspectRatio="none" aria-hidden="true" style={{ filter: "url(#hRough)" }}>
            <path d="M10 2 C 4 80, 16 160, 10 240 S 6 340, 10 398" pathLength={1} />
          </svg>
          {visit.map((v, i) => (
            <div key={v.time} className={s.timelineItem} style={{ ["--d" as string]: `${300 + i * 300}ms` }}>
              <span className={s.timelineTime}>{v.time}</span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </div>
          ))}
        </Paint>
        <p className={s.small}>※時間はデモ用の例示です。ケアの内容によって変わります</p>
      </section>

      {/* 保険のこと */}
      <section className={s.section}>
        <Title en="Insurance" color="var(--ochre)">使える保険のこと</Title>
        <div className={s.papers}>
          {[
            { h: "介護保険で", c: "var(--peach)", t: "要支援・要介護の認定を受けている方。ケアマネジャーが作るケアプランに組み込んで利用します。", l: ["65歳以上の方が中心", "ケアプランに沿って訪問", "ほかの介護サービスと組み合わせ"] },
            { h: "医療保険で", c: "var(--sage)", t: "介護認定のない方、小児の方、厚生労働大臣が定める病気の方など。主治医の指示書をもとに訪問します。", l: ["年齢を問わず利用できる", "難病・末期のがんなどの方", "状態が悪いときは毎日の訪問も"] },
          ].map((p, i) => (
            <Reveal key={p.h} variant={i ? "right" : "left"}>
              <div className={s.paper} style={{ ["--r" as string]: i ? "1deg" : "-1deg" }}>
                <Wash color={p.c} className={s.paperWash} />
                <h3>{p.h}</h3>
                <p>{p.t}</p>
                <ul>{p.l.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※どちらの保険になるか、自己負担がどのくらいかは、ご相談のときに個別にご説明します</p>
      </section>

      {/* 訪問エリア：手描きの地図 */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="Area" color="var(--rose)">訪問するエリア</Title>
        <div className={s.areaWrap}>
          <Paint className={s.map}>
            <svg viewBox="0 0 400 300" aria-label="訪問エリアの手描き地図（架空）" role="img">
              <path className={s.mapRiver} d="M0 220 C 80 200, 140 250, 220 210 S 340 170, 400 190" pathLength={1} />
              <path className={s.mapRoad} d="M60 0 C 90 90, 70 180, 110 300 M0 110 C 120 120, 260 90, 400 120" pathLength={1} />
              <circle className={s.mapArea} cx="200" cy="140" r="110" />
              <g className={s.mapPin}>
                <path d="M200 120 c -14 0 -22 10 -22 22 c 0 16 22 34 22 34 s 22 -18 22 -34 c 0 -12 -8 -22 -22 -22 Z" />
                <circle cx="200" cy="142" r="7" fill="#fffaf2" />
              </g>
              <text x="230" y="120">タックス</text>
              <text x="40" y="60">デモ市</text>
              <text x="300" y="260">サンプル区</text>
            </svg>
          </Paint>
          <Reveal variant="right" className={s.areaText}>
            <h3>事業所から車で20分ほどの範囲</h3>
            <p>サンプル区・デモ市の全域に伺います。エリアの外でも、ご相談いただければ調整できる場合があります。</p>
            <p className={s.small}>※地図は架空のイメージです</p>
          </Reveal>
        </div>
      </section>

      {/* よくある質問 */}
      <section className={`${s.section} ${s.narrow}`}>
        <Title en="Q & A" color="var(--sage)">よくあるご質問</Title>
        {faq.map((f, i) => (
          <Reveal key={f.q} delay={i * 80}>
            <details className={s.faq}>
              <summary><span className={s.faqQ}>Q.</span>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          </Reveal>
        ))}
      </section>

      <Contact />
    </>
  );
}
