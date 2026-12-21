import type { Metadata } from "next";
import Link from "next/link";
import s from "../h.module.css";
import Reveal from "../../../_shared/Reveal";
import Paint from "../Paint";
import { Brush, Contact, PageHero, PaintedImg, Title, Wash } from "../parts";
import { voices } from "../../_shared/data";

export const metadata: Metadata = { title: "ものがたり | H案 Watercolor" };

// ご利用者とご家族のものがたり（すべて架空・デモ用）
const stories = [
  {
    season: "春",
    date: "3月のある朝",
    img: "/images/nursing-real/client-grandpa.svg",
    alt: "ご利用者の男性（イメージ・架空の人物）",
    color: "var(--sage)",
    title: "畑に、もう一度。",
    who: "Sさん（80代・男性）",
    body: [
      "脳梗塞で入院していたSさん。退院のとき「もう畑は無理だろう」と言われ、すっかり口数が減っていました。",
      "理学療法士は、まず玄関の段差、次に庭の飛び石、そして畑のあぜ道と、少しずつ練習の場所を広げていきました。看護師は血圧とお薬を見守り、無理のない計画を一緒に考えました。",
      "三か月後、Sさんは自分で植えた玉ねぎの苗の前で、照れくさそうに笑っていました。",
    ],
    quote: "土のにおいをかいだら、体が思い出したんよ。",
  },
  {
    season: "夏",
    date: "8月の夕暮れ",
    img: "/images/nursing-real/client-grandma.svg",
    alt: "ご利用者の女性（イメージ・架空の人物）",
    color: "var(--peach)",
    title: "縁側で、花火の音を。",
    who: "Tさん（80代・女性）とご家族",
    body: [
      "がんの終末期を迎えたTさんは「最後は家で、孫たちの声を聞きながら」と望まれました。",
      "痛みをやわらげるお薬の調整、夜中の不安な時間の電話、ご家族への介護の手ほどき。チームで24時間を支えました。",
      "夏祭りの夜、Tさんは縁側で遠くの花火の音を聞き、お孫さんの浴衣姿を見届けました。",
    ],
    quote: "家族のなかで、いつものわたしでいられました。",
  },
  {
    season: "秋",
    date: "10月の昼下がり",
    img: "/images/nursing-real/scene-consult.svg",
    alt: "ご家族と看護師が相談している様子（イメージ・架空の人物）",
    color: "var(--ochre)",
    title: "ひとりで抱えないで。",
    who: "Uさんのご家族",
    body: [
      "認知症のお母さまを一人で介護していた娘さん。眠れない日が続き、相談の電話の声は震えていました。",
      "看護師はお母さまの体調だけでなく、娘さんの話にもじっくり耳を傾けました。ケアマネジャーと相談し、デイサービスとショートステイを組み合わせることに。",
      "「久しぶりに、ゆっくりお風呂に入れました」。次の訪問で、娘さんはそう話してくれました。",
    ],
    quote: "看てもらっていたのは、わたしの方だったのかもしれません。",
  },
];

const letters = [
  { from: "ご利用者のご家族より", text: "母の好きな歌を一緒に口ずさんでくださったこと、ずっと忘れません。", color: "var(--rose)" },
  { from: "ご利用者より", text: "看護師さんが来る火曜日が、一週間で一番の楽しみでした。", color: "var(--sage)" },
  { from: "ケアマネジャーより", text: "小さな変化もすぐに共有してくれるので、安心してお任せできます。", color: "var(--ochre)" },
  { from: "ご利用者のご家族より", text: "夜中の電話にも、いつも落ち着いた声で応えてもらえて心強かった。", color: "var(--peach)" },
];

export default function DesignHStories() {
  return (
    <>
      <PageHero
        crumb="ものがたり"
        en="Stories"
        title={["季節のなかの、", "小さなものがたり。"]}
        lead="訪問看護の毎日は、ひとつひとつのお宅の、ひとつひとつの暮らしと出会うことです。ご利用者とご家族、そしてスタッフの記憶に残る時間をご紹介します。（掲載のお話はすべて架空です）"
        img="/images/nursing-real/client-grandma.svg"
        alt="ご利用者の女性の笑顔（イメージ・架空の人物）"
        color="var(--rose)"
        seed={8}
      />

      {/* 季節ごとのものがたり（日記のページのように） */}
      {stories.map((st, i) => (
        <section key={st.title} className={`${s.section} ${i % 2 ? s.tinted : ""}`}>
          <article className={`${s.diary} ${i % 2 ? s.detailRev : ""}`}>
            <div className={s.diaryArt}>
              <Paint className={s.season}>
                <Wash color={st.color} className={s.seasonWash} />
                <span>{st.season}</span>
              </Paint>
              <PaintedImg src={st.img} alt={st.alt} seed={40 + i} className={s.diaryImg} tint={st.color} pos="50% 35%" />
            </div>
            <div className={s.diaryText}>
              <Reveal variant="fade">
                <p className={s.storyDate}>{st.date}</p>
                <h2 className={s.diaryTitle}>{st.title}</h2>
                <p className={s.diaryWho}>{st.who}</p>
              </Reveal>
              <Paint className={s.diaryBrush}><Brush color={st.color} /></Paint>
              {st.body.map((b, j) => (
                <Reveal key={j} delay={j * 120}>
                  <p>{b}</p>
                </Reveal>
              ))}
              <Reveal variant="zoom" delay={300}>
                <blockquote className={s.quote}>{st.quote}</blockquote>
              </Reveal>
            </div>
          </article>
        </section>
      ))}

      {/* お手紙 */}
      <section className={s.section}>
        <Title en="Letters" color="var(--peach)" center>いただいた、お手紙</Title>
        <div className={s.letters}>
          {letters.map((l, i) => (
            <Reveal key={i} variant="up" delay={i * 120}>
              <div className={s.letter} style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i]}deg`, ["--c" as string]: l.color }}>
                <p>{l.text}</p>
                <span>— {l.from}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※お手紙の内容は架空のものです</p>
      </section>

      {/* スタッフのひとこと */}
      <section className={`${s.section} ${s.tinted}`}>
        <Title en="From our staff" color="var(--sage)">スタッフのひとこと</Title>
        <div className={s.voiceRow}>
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 120} className={s.voice}>
              <p>「{v.text}」</p>
              <span>{v.name}（{v.years}）</span>
            </Reveal>
          ))}
        </div>
        <p className={s.center}><Link href="/hp/nursing/recruit/" className={s.btnGhost}>一緒に働きませんか（採用情報）</Link></p>
      </section>

      <Contact />
    </>
  );
}
