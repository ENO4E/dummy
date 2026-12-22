import type { Metadata } from "next";
import Link from "next/link";
import s from "../i.module.css";
import Reveal from "../../../_shared/Reveal";
import { BackCover, Columns, Flip, Folio, Opener, Photo, Pull } from "../parts";
import { day, voices } from "../../_shared/data";

export const metadata: Metadata = { title: "ひと | I案 Photo Magazine" };

// インタビュー（架空）
const interview = [
  { q: "病院から訪問看護に移ったきっかけは？", a: "病棟にいたころ、退院していく方の「このあと」が気になっていました。家に帰ったら、どんな顔で暮らしているんだろうって。それを知りたくて、思い切って飛び込みました。" },
  { q: "実際に始めてみて、どうでしたか？", a: "最初はひとりで判断することが怖かったです。でも同行訪問が3か月あって、迷ったらすぐ管理者に電話できる。ひとりで抱えなくていいんだと分かってから、楽になりました。" },
  { q: "印象に残っている訪問は？", a: "台所に立てるようになったおばあちゃんが、お味噌汁をごちそうしてくれた日。病院では見られなかった笑顔でした。あの味は忘れられません。" },
];

const profiles = [
  { src: "/images/nursing-real/staff-manager.svg", role: "Manager / Nurse", name: "管理者 Mさん", meta: "訪問看護歴20年", text: "夜中の電話にも落ち着いた声で応える、チームの要。" },
  { src: "/images/nursing-real/staff-nurse1.svg", role: "Nurse", name: "看護師 Aさん", meta: "入職3年目", text: "緩和ケアの研修を修了。季節の花の話が得意。" },
  { src: "/images/nursing-real/staff-nurse2.svg", role: "Nurse", name: "看護師 Dさん", meta: "入職4年目", text: "小児の在宅ケアを担当。休日はキャンプ。" },
  { src: "/images/nursing-real/staff-pt.svg", role: "Physical therapist", name: "理学療法士 Bさん", meta: "入職5年目", text: "住まいの改修の相談も受ける、段差のプロ。" },
];

export default function DesignIPeople() {
  return (
    <>
      <Opener
        no="18"
        en="People"
        label="ひと"
        title={"この町の、\n看護師たち。"}
        lead="ご自宅に伺うのは、看護師とリハビリ職あわせて18人のスタッフです。病院から転職してきた人、子育てをしながら働く人。それぞれの理由で、訪問看護を選びました。"
        img="/images/nursing-real/scene-team.svg"
        alt="ステーションのスタッフ3人（イメージ・架空の人物）"
        credit="Photo: 写実寄りのイラスト（架空の人物）"
      />

      {/* インタビュー */}
      <section className={s.section}>
        <Folio no="19" en="Interview" label="インタビュー" />
        <div className={s.interview}>
          <Photo
            src="/images/nursing-real/staff-nurse1.svg"
            alt="インタビューに答える看護師 Aさん（イメージ・架空の人物）"
            fig="Fig.01"
            caption="看護師 Aさん。病棟勤務を経て、訪問看護3年目。（架空の人物）"
            tall
            pos="50% 35%"
            className={s.interviewImg}
          />
          <div>
            <p className={s.kicker}>Interview — Nurse A</p>
            <Flip text={"「その人の暮らし」まで、\n見られるようになった。"} className={s.h2} />
            {interview.map((x, i) => (
              <Reveal key={x.q} delay={i * 80}>
                <div className={s.qaItem}>
                  <p className={s.qaQ}><span>—</span>{x.q}</p>
                  <p className={s.qaA}>{x.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Pull by="看護師 Aさん">あの日のお味噌汁の味は、きっと一生忘れません。</Pull>
      </section>

      {/* プロフィール */}
      <section className={`${s.section} ${s.dark}`}>
        <Folio no="22" en="Profiles" label="スタッフ紹介" />
        <div className={s.profiles}>
          {profiles.map((p, i) => (
            <Reveal key={p.name} delay={i * 120}>
              <div className={s.profile}>
                <Photo src={p.src} alt={`${p.name}（イメージ・架空の人物）`} tall pos="50% 35%" />
                <span className={s.personNo}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.personRole}>{p.role}</span>
                <b className={s.personName}>{p.name}</b>
                <span className={s.personMeta}>{p.meta}</span>
                <span className={s.personText}>{p.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ある1日 */}
      <section className={s.section}>
        <Folio no="24" en="A day" label="ある1日" />
        <div className={s.dayWrap}>
          <div className={s.daySticky}>
            <Flip text={"看護師 Aさんの、\nある火曜日。"} className={s.h2} />
            <p className={s.lead}>直行直帰もできる、訪問看護の1日。記録は訪問先でタブレットに残すので、定時で帰れる日がほとんどです。（デモ用の例示）</p>
          </div>
          <div className={s.dayList}>
            {day.map((d, i) => (
              <Reveal key={d.time} delay={i * 60} variant="left">
                <div className={s.dayItem}>
                  <p className={s.dayTime}>{d.time}</p>
                  <div className={s.dayBody}>
                    <b>{d.title}</b>
                    <span>{d.text}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* スタッフの声 */}
      <section className={`${s.section} ${s.cream}`}>
        <Folio no="25" en="Voices" label="スタッフの声" />
        <div className={s.voices}>
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 120} variant="up">
              <figure className={s.voice}>
                <blockquote>{v.text}</blockquote>
                <figcaption>{v.name}（{v.years}）</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Columns>
          <p className={s.dropcap}>
            タックスでは、看護師・理学療法士・作業療法士を募集しています。訪問看護が初めての方も、ブランクのある方も、同行訪問から一緒に始めましょう。見学だけでも歓迎です。
          </p>
        </Columns>
        <p className={s.more}><Link href="/hp/nursing/recruit/" className={s.readMore}>採用情報を見る — P.46</Link></p>
      </section>

      <BackCover />
    </>
  );
}
