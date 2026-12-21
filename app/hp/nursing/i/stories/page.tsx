import type { Metadata } from "next";
import s from "../i.module.css";
import Reveal from "../../../_shared/Reveal";
import { BackCover, Columns, Flip, Folio, Opener, Photo, Pull } from "../parts";

export const metadata: Metadata = { title: "ものがたり | I案 Photo Magazine" };

// ご利用者とご家族のものがたり（すべて架空・デモ用）
const stories = [
  {
    no: "27",
    season: "Spring",
    img: "/images/nursing-real/client-grandpa.svg",
    alt: "ご利用者の男性 Sさん（イメージ・架空の人物）",
    caption: "Sさん（80代）。自宅の縁側で。（架空の人物）",
    title: "畑に、\nもう一度。",
    who: "Sさん（80代・男性）",
    body: [
      "脳梗塞で入院していたSさん。退院のとき「もう畑は無理だろう」と言われ、すっかり口数が減っていました。",
      "理学療法士は、まず玄関の段差、次に庭の飛び石、そして畑のあぜ道と、少しずつ練習の場所を広げていきました。看護師は血圧とお薬を見守り、無理のない計画を一緒に考えました。",
      "三か月後、Sさんは自分で植えた玉ねぎの苗の前で、照れくさそうに笑っていました。",
    ],
    quote: "土のにおいをかいだら、体が思い出したんよ。",
  },
  {
    no: "30",
    season: "Summer",
    img: "/images/nursing-real/client-grandma.svg",
    alt: "ご利用者の女性 Tさん（イメージ・架空の人物）",
    caption: "Tさん（80代）。お孫さんの浴衣の話をしながら。（架空の人物）",
    title: "縁側で聞いた、\n花火の音。",
    who: "Tさん（80代・女性）とご家族",
    body: [
      "がんの終末期を迎えたTさんは「最後は家で、孫たちの声を聞きながら」と望まれました。",
      "痛みをやわらげるお薬の調整、夜中の不安な時間の電話、ご家族への介護の手ほどき。チームで24時間を支えました。",
      "夏祭りの夜、Tさんは縁側で遠くの花火の音を聞き、お孫さんの浴衣姿を見届けました。",
    ],
    quote: "家族のなかで、いつものわたしでいられました。",
  },
  {
    no: "34",
    season: "Autumn",
    img: "/images/nursing-real/scene-consult.svg",
    alt: "ご家族と看護師が相談している様子（イメージ・架空の人物）",
    caption: "娘さんとの面談。話すうちに、表情がやわらいでいく。（架空の人物）",
    title: "ひとりで、\n抱えないで。",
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
  { from: "ご利用者のご家族より", text: "母の好きな歌を一緒に口ずさんでくださったこと、ずっと忘れません。" },
  { from: "ご利用者より", text: "看護師さんが来る火曜日が、一週間で一番の楽しみでした。" },
  { from: "ケアマネジャーより", text: "小さな変化もすぐに共有してくれるので、安心してお任せできます。" },
];

export default function DesignIStories() {
  return (
    <>
      <Opener
        no="26"
        en="Stories"
        label="ものがたり"
        title={"季節のなかの、\n小さなものがたり。"}
        lead="訪問看護の毎日は、ひとつひとつのお宅の、ひとつひとつの暮らしと出会うことです。ご利用者とご家族、そしてスタッフの記憶に残る時間をご紹介します。（掲載のお話・人物はすべて架空です）"
        img="/images/nursing-real/client-grandma.svg"
        alt="ご利用者の女性の笑顔（イメージ・架空の人物）"
        pos="50% 30%"
        credit="Photo: 写実寄りのイラスト（架空の人物）"
      />

      {stories.map((st, i) => (
        <section key={st.no} className={`${s.section} ${i % 2 ? s.cream : ""}`}>
          <Folio no={st.no} en={`Story 0${i + 1} — ${st.season}`} label={st.who} />
          <article className={`${s.story} ${i % 2 ? s.chapterRev : ""}`}>
            <Photo src={st.img} alt={st.alt} fig={`Fig.0${i + 1}`} caption={st.caption} tall pos="50% 35%" className={s.storyImg} />
            <div className={s.storyBody}>
              <p className={s.season} aria-hidden="true">{st.season}</p>
              <Flip text={st.title} className={s.storyTitle} />
              <p className={s.storyWho}>{st.who}</p>
              <Columns>
                {st.body.map((b, j) => (
                  <p key={j} className={j === 0 ? s.dropcap : undefined}>{b}</p>
                ))}
              </Columns>
              <Pull>{st.quote}</Pull>
            </div>
          </article>
        </section>
      ))}

      {/* お便り */}
      <section className={`${s.section} ${s.dark}`}>
        <Folio no="36" en="Letters" label="読者のお便り" />
        <Flip text="いただいた、お便り" className={s.h2} />
        <div className={s.letters}>
          {letters.map((l, i) => (
            <Reveal key={i} delay={i * 140} variant="up">
              <figure className={s.voice}>
                <blockquote>{l.text}</blockquote>
                <figcaption>{l.from}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※お便りの内容は架空のものです</p>
      </section>

      <BackCover />
    </>
  );
}
