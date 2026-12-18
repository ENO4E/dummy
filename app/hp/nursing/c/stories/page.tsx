import type { Metadata } from "next";
import Link from "next/link";
import s from "../c.module.css";
import u from "../sub.module.css";
import DummyPhoto, { type Tone } from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import { Band, PageHero } from "../parts";
import { day, interviews, voices } from "../../_shared/data";

export const metadata: Metadata = { title: "ストーリー | C案 Cinematic" };

// 利用者さんとご家族の物語（すべてデモ用の架空のエピソード）
const stories: { label: string; title: string; photo: string; tone: Tone; text: string[] }[] = [
  {
    label: "STORY 01 — 訪問リハビリ",
    title: "台所に、\nもう一度立つ日。",
    photo: "リビングでリハビリの様子",
    tone: "sand",
    text: [
      "退院したとき、80代の女性は「もう料理はできない」と話していました。理学療法士は、台所までの数歩と、シンクの前で立ち続けることを目標にしました。",
      "三か月後、味噌汁の匂いがする家に伺うと、ご本人が少し照れくさそうに迎えてくれました。",
    ],
  },
  {
    label: "STORY 02 — ターミナルケア",
    title: "最期の夜、\n窓をあけて。",
    photo: "ご家族と笑い合う時間",
    tone: "peach",
    text: [
      "「庭の金木犀の匂いがする部屋で過ごしたい」。その願いを聞いてから、看護師は主治医やご家族と、痛みをやわらげる方法を何度も話し合いました。",
      "最期の夜は、ご家族が窓をあけ、みんなで思い出話をしていたそうです。",
    ],
  },
  {
    label: "STORY 03 — 小児訪問看護",
    title: "はじめての、\nおうちの春。",
    photo: "お子さんの手を取る看護師",
    tone: "apricot",
    text: [
      "医療的ケアが必要な赤ちゃんが、長い入院を経て家に帰ってきました。看護師は週に数回伺い、ケアの手順をご両親と一緒に確かめていきました。",
      "初めての春、ベランダで日なたぼっこをする写真を、お母さんが見せてくれました。",
    ],
  },
];

const castTones = ["peach", "rose", "apricot"] as const;

export default function DesignCStories() {
  return (
    <>
      <PageHero
        chapter="CHAPTER 03"
        crumb="ストーリー"
        lines={["その家にしかない、", "物語がある。"]}
        lead="訪問看護の現場で生まれた、いくつかの場面をご紹介します。どれも、ご本人とご家族が主人公の物語です。"
        photo="夕暮れ、家族の待つ家へ向かう後ろ姿（全画面写真）"
        code="17:42:08"
      />

      <Band words={["ただいま", "おかえりなさい", "台所の匂い", "窓からの景色", "金木犀", "はじめての春"]} />

      {stories.map((st, i) => (
        <section key={st.label} className={`${u.scene} ${i % 2 ? u.sceneRev : ""}`}>
          <div className={u.sceneArt}>
            <DummyPhoto label={st.photo} tone={st.tone} className={u.scenePhoto} />
          </div>
          <div className={u.sceneText}>
            <Reveal variant="fade"><p className={u.sceneLabel}>{st.label}</p></Reveal>
            <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
              <h2>{st.title.split("\n").map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</h2>
            </Reveal>
            <Reveal variant="fade" delay={400} style={{ transitionDuration: "1.6s" }}>
              {st.text.map((t) => <p key={t}>{t}</p>)}
              <p className={u.caption}>※ デモ用の架空のエピソードです</p>
            </Reveal>
          </div>
        </section>
      ))}

      <section className={u.wrap}>
        <Reveal variant="fade"><p className={s.eyebrow}>CAST</p></Reveal>
        <Reveal variant="up" delay={150}><h2 className={s.h2}>物語を支える人たち</h2></Reveal>
        <div className={u.cast}>
          {voices.map((v, i) => (
            <Reveal key={v.name} variant="up" delay={i * 200}>
              <figure className={u.castCard}>
                <div className={u.castArt}>
                  <DummyPhoto label={`${v.name}の写真`} tone={castTones[i]} className={u.castPhoto} />
                  <p className={u.castQuote}>{interviews[i]?.catch}</p>
                </div>
                <figcaption>
                  <small>{v.years}</small>
                  <strong>{v.name}</strong>
                  <p className={u.castText}>{v.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.reel} aria-label="スタッフのある一日">
        <div className={u.wrap} style={{ paddingBottom: 40, paddingTop: 0 }}>
          <Reveal variant="fade"><p className={s.eyebrow}>A DAY</p></Reveal>
          <Reveal variant="up" delay={150}><h2 className={s.h2}>スタッフの、ある一日</h2></Reveal>
        </div>
        <div className={s.reelTrack}>
          {day.map((d, i) => (
            <figure key={d.time} className={s.frame}>
              <Reveal variant="clip" delay={i * 140}>
                <DummyPhoto label={d.title} tone={castTones[i % 3]} className={s.framePhoto} />
              </Reveal>
              <figcaption>
                <time>{d.time}</time>
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className={s.reelHint}>← 横にスクロールして、ある一日を見る →</p>
      </section>

      <section className={s.voice}>
        <DummyPhoto label="利用者さんと笑い合う看護師（全幅写真）" tone="sand" className={s.voiceBg} />
        <div className={s.shadeLight} aria-hidden="true" />
        <Reveal variant="fade" style={{ transitionDuration: "2s" }} className={s.voiceWrap}>
          <figure className={s.voiceBody}>
            <blockquote>「{voices[1].text}」</blockquote>
            <figcaption>{voices[1].name}／{voices[1].years}</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className={s.recruit}>
        <DummyPhoto label="先輩と並んで歩く新人看護師（全幅写真）" tone="night" className={s.heroBg} />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.recruitBody}>
          <Reveal variant="fade"><p className={s.eyebrow}>RECRUIT</p></Reveal>
          <Reveal variant="up" delay={150} style={{ transitionDuration: "1.4s" }}>
            <h2 className={s.recruitTitle}>次の物語は、<br />あなたと。</h2>
          </Reveal>
          <Reveal variant="up" delay={400}>
            <p>看護師・理学療法士・作業療法士を募集しています。まずは同行見学から。</p>
            <Link href="/hp/nursing/recruit/" className={s.btn}>採用情報を見る　→</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
