import type { Metadata } from "next";
import Link from "next/link";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import Tilt from "../Tilt";
import { Cta, NextPage, PageHead, Photo, SecHead } from "../parts";
import { day, voices } from "../../_shared/data";

export const metadata: Metadata = { title: "スタッフ | J案 Aurora Glass" };

// スタッフ紹介（すべて架空の人物）
const members = [
  { img: "staff-manager", role: "Manager / Nurse", name: "管理者・看護師 Sさん", career: "看護師歴28年・訪問看護14年", skill: ["緩和ケア", "多職種連携"], text: "地域の病院やケアマネジャーとの窓口。困ったときは、まず私に電話をください。" },
  { img: "staff-nurse1", role: "Nurse", name: "看護師 Aさん", career: "病棟8年・訪問看護5年", skill: ["小児の医療的ケア", "褥瘡ケア"], text: "お子さんのいるご家庭では、きょうだいの話も聞くようにしています。" },
  { img: "staff-nurse2", role: "Nurse", name: "看護師 Kさん", career: "救急外来6年・訪問看護3年", skill: ["急変時の対応", "在宅酸素・呼吸器"], text: "夜の電話は、まず落ち着いて話を聞くこと。それだけで安心される方も多いです。" },
  { img: "staff-pt", role: "Physical Therapist", name: "理学療法士 Mさん", career: "回復期病院10年・訪問7年", skill: ["歩行・移乗", "住宅改修の助言"], text: "目標は「できる」より「やりたい」。庭いじり、買い物、孫との散歩。" },
];

export default function StaffPage() {
  return (
    <>
      <PageHead
        no="03"
        en="Staff"
        jp="スタッフ紹介"
        lead="看護師・理学療法士・作業療法士・事務の18名。ひとりひとりの経験を持ち寄り、チームで訪問しています。"
        img="staff-pt"
        imgAlt="眼鏡をかけた理学療法士"
        pos="50% 22%"
      />

      {/* チーム写真 */}
      <section className={s.section}>
        <div className={u.teamBanner}>
          <Reveal variant="clip">
            <Photo src="scene-team" alt="ステーションのスタッフ3人" pos="50% 35%" className={u.teamPhoto} />
          </Reveal>
          <Reveal variant="up" delay={300} className={u.teamCaption}>
            <div className={s.glassCard}>
              <p className={s.eyebrow}><i aria-hidden="true" />Team Lumina</p>
              <h2 className={u.cardTitle}>毎朝のミーティングで、<br />全員が全員を知っている。</h2>
              <p className={u.muted}>担当以外のご利用者のことも共有しているから、急な代わりの訪問でも「はじめまして」になりません。</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* メンバー */}
      <section className={s.section}>
        <SecHead en="Members" jp="訪問するスタッフ" lead="※人物はすべて架空のイラストです。" />
        <div className={u.memberGrid}>
          {members.map((m, i) => (
            <Reveal key={m.name} variant="up" delay={(i % 2) * 140}>
              <Tilt className={`${s.glassCard} ${u.member}`} max={6}>
                <Photo src={m.img} alt={m.name} pos="50% 22%" className={u.memberPhoto} />
                <div>
                  <span className={s.staffRole}>{m.role}</span>
                  <h3 className={u.cardTitle}>{m.name}</h3>
                  <p className={u.career}>{m.career}</p>
                  <p className={u.muted}>{m.text}</p>
                  <ul className={u.chips}>
                    {m.skill.map((k) => <li key={k}>{k}</li>)}
                  </ul>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* スタッフの声 */}
      <section className={s.section}>
        <SecHead en="Voices" jp="スタッフの声" center />
        <div className={u.grid3}>
          {voices.map((v, i) => (
            <Reveal key={v.name} variant="up" delay={i * 130}>
              <Tilt className={`${s.glassCard} ${u.quote}`} max={6}>
                <span className={s.voiceMark} aria-hidden="true">“</span>
                <p>{v.text}</p>
                <span className={u.quoteWho}>{v.name}・{v.years}</span>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 1日の流れ */}
      <section className={s.section}>
        <SecHead en="A day" jp="看護師の1日" lead="直行直帰もできます。記録は訪問先のタブレットで。" />
        <ol className={u.dayList}>
          {day.map((d, i) => (
            <li key={d.time}>
              <Reveal variant="left" delay={i * 90}>
                <div className={u.dayRow}>
                  <span className={u.dayTime}>{d.time}</span>
                  <span className={u.dayDot} aria-hidden="true" />
                  <div>
                    <h3 className={u.dayTitle}>{d.title}</h3>
                    <p className={u.muted}>{d.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 採用への導線 */}
      <section className={s.section}>
        <Reveal variant="zoom">
          <Link href="/hp/nursing/recruit/" className={u.recruitBand}>
            <span className={s.eyebrow}><i aria-hidden="true" />Recruit</span>
            <span className={u.recruitTitle}>一緒に、夜を照らす人へ。</span>
            <span className={u.muted}>看護師・理学療法士・作業療法士を募集しています。採用情報を見る ↗</span>
          </Link>
        </Reveal>
      </section>

      <NextPage current="/hp/nursing/j/staff/" />
      <Cta title={<>スタッフに、<br />直接聞いてみませんか。</>} text="訪問の様子や担当スタッフのことなど、気になることはお気軽にどうぞ。" />
    </>
  );
}
