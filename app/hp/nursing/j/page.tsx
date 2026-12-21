import type { Metadata } from "next";
import Link from "next/link";
import s from "./j.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Tilt from "./Tilt";
import { Icon, Marquee, Photo, SecHead } from "./parts";
import { flow, news, services, station } from "../_shared/data";

export const metadata: Metadata = { title: "J案 Aurora Glass" };

const svcIcons = ["care", "rehab", "heart", "child"] as const;

// トップで紹介するスタッフ（すべて架空の人物）
const staff = [
  { img: "staff-manager", role: "Manager / Nurse", name: "管理者・看護師 Sさん", text: "看護師歴28年。地域の病院・ケアマネジャーとの連携窓口です。" },
  { img: "staff-nurse1", role: "Nurse", name: "看護師 Aさん", text: "病棟から転職して5年目。小児の医療的ケアも担当しています。" },
  { img: "staff-nurse2", role: "Nurse", name: "看護師 Kさん", text: "救急外来の経験を活かし、夜間のオンコールを支えます。" },
  { img: "staff-pt", role: "Physical Therapist", name: "理学療法士 Mさん", text: "「台所に立つ」「庭に出る」など暮らしの目標から考えます。" },
];

// ご利用者・ご家族の声（架空）
const familyVoices = [
  { img: "client-grandma", who: "ご利用者 80代・女性", text: "夜中に不安になっても、電話の向こうに看護師さんがいる。それだけで、家で眠れるようになりました。" },
  { img: "client-grandpa", who: "ご利用者 80代・男性", text: "リハビリの先生と決めた目標は「自分で新聞を取りに行く」。先月、できました。" },
  { img: "staff-manager", who: "ご家族（娘さま）", text: "仕事を続けながら父を看られたのは、毎回の報告がていねいで、相談しやすかったからです。", pos: "50% 30%" },
];

export default function DesignJ() {
  return (
    <>
      {/* ===== ヒーロー ===== */}
      <section className={s.hero}>
        <div>
          <p className={s.kicker}><i aria-hidden="true" />HOME NURSING · 24H / 365D</p>
          <h1 className={s.heroTitle}>
            <span className={s.line}><span>夜が長い日も、</span></span>
            <span className={s.line}><span className={s.auroraText}>そばに光を。</span></span>
          </h1>
          <p className={s.heroLead}>
            {station.name}は、看護師と理学療法士がご自宅に伺い、医療的ケアからリハビリ、看取りまでを支える訪問看護ステーションです。夜も休日も、電話一本でつながります。
          </p>
          <div className={s.heroBtns}>
            <Link href="/hp/nursing/j/contact/" className={`${s.btn} ${s.btnPrimary}`}>無料で相談する <span aria-hidden="true">→</span></Link>
            <Link href="/hp/nursing/j/services/" className={`${s.btn} ${s.btnGhost}`}>サービスを見る</Link>
          </div>
          <ul className={s.heroStats}>
            <li><b><CountUp to={24} duration={1400} />h</b><small>緊急時の電話対応</small></li>
            <li><b><CountUp to={18} duration={1400} /></b><small>在籍スタッフ（名）</small></li>
            <li><b><CountUp to={12} duration={1400} />yrs</b><small>地域での訪問実績</small></li>
          </ul>
        </div>
        <div className={s.heroVisual}>
          <span className={s.ring} aria-hidden="true" />
          <span className={s.ringThin} aria-hidden="true" />
          <Tilt className={s.heroCard} max={8}>
            <Photo src="staff-nurse1" alt="聴診器を下げた訪問看護師" pos="50% 22%" className={s.heroPhoto} label="看護師 Aさん" eager />
          </Tilt>
          <div className={`${s.chip} ${s.chip1}`}>
            <i className={s.chipDot} aria-hidden="true" />
            <span>ただいま相談受付中<small>平日 8:30〜17:30</small></span>
          </div>
          <div className={`${s.chip} ${s.chip2}`}>
            <Icon name="doc" />
            <span>主治医と連携<small>指示書の手配まで</small></span>
          </div>
          <div className={`${s.chip} ${s.chip3}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/nursing-real/client-grandma.svg" alt="" />
            <span>「今日も、家で。」<small>ご利用者 80代</small></span>
          </div>
        </div>
        <span className={s.scrollCue} aria-hidden="true"><i />SCROLL</span>
      </section>

      <Marquee />

      {/* ===== サービス ===== */}
      <section className={s.section}>
        <SecHead
          en="Services"
          jp={<>家だからできるケアを、<br />専門職のチームで。</>}
          lead="主治医の指示のもと、看護師・理学療法士・作業療法士が、ご本人とご家族の暮らしに合わせて訪問します。"
          href="/hp/nursing/j/services/"
        />
        <div className={s.svcGrid}>
          {services.map((sv, i) => (
            <Reveal key={sv.no} variant="up" delay={i * 110}>
              <Tilt className={`${s.glassCard} ${s.svcCard}`}>
                <span className={s.svcNo}>{sv.no} / 04</span>
                <Icon name={svcIcons[i]} />
                <h3>{sv.title}</h3>
                <p>{sv.text}</p>
                <span className={s.svcLine} aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 場面＋数字 ===== */}
      <section className={s.section}>
        <div className={s.scene}>
          <Reveal variant="clip">
            <Photo src="scene-visit" alt="ご自宅で血圧を測る看護師とご利用者" className={s.scenePhoto} pos="50% 40%" label="ご自宅での訪問のようす" />
          </Reveal>
          <Reveal variant="right" delay={150} className={s.sceneText}>
            <div className={s.glassCard}>
              <p className={s.eyebrow}><i aria-hidden="true" />Care at home</p>
              <h3>病院のケアを、<br />いつもの部屋で。</h3>
              <p>血圧や呼吸の確認、点滴やカテーテルの管理、お薬の整理。ご本人が慣れた椅子に座ったまま、看護師が状態を見守ります。気づいたことは主治医・ケアマネジャーとすぐに共有します。</p>
            </div>
          </Reveal>
        </div>
        <div className={s.stats}>
          {[
            { to: 1240, unit: "件", label: "月あたりの訪問件数", w: "86%" },
            { to: 96, unit: "%", label: "ご家族の満足度", w: "96%" },
            { to: 15, unit: "分", label: "緊急時の平均到着", w: "60%" },
            { to: 42, unit: "名", label: "ご自宅での看取り（年）", w: "70%" },
          ].map((st, i) => (
            <Reveal key={st.label} variant="up" delay={i * 100}>
              <Tilt className={`${s.glassCard} ${s.stat}`} max={6} style={{ ["--w" as string]: st.w }}>
                <b><CountUp to={st.to} /><small>{st.unit}</small></b>
                <span>{st.label}</span>
                <span className={s.statBar} aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※数値はデモ用の例示です。</p>
      </section>

      <Marquee reverse list={["NURSE", "看護師", "PHYSICAL THERAPIST", "理学療法士", "OCCUPATIONAL THERAPIST", "作業療法士", "CARE TEAM", "チーム"]} />

      {/* ===== スタッフ ===== */}
      <section className={s.section}>
        <SecHead en="Our team" jp="顔の見える、18人のチーム。" lead="訪問するのは、いつも決まった数名のスタッフ。だから小さな変化にも気づけます。" href="/hp/nursing/j/staff/" />
        <div className={s.staffGrid}>
          {staff.map((st, i) => (
            <Reveal key={st.name} variant="up" delay={i * 110}>
              <Tilt className={`${s.glassCard} ${s.staffCard}`}>
                <Photo src={st.img} alt={st.name} pos="50% 24%" className={s.staffPhoto} />
                <div className={s.staffMeta}>
                  <span className={s.staffRole}>{st.role}</span>
                  <h3 className={s.staffName}>{st.name}</h3>
                  <p>{st.text}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== ご利用の流れ ===== */}
      <section className={s.section}>
        <SecHead en="Flow" jp="ご相談から訪問開始まで、最短3日。" href="/hp/nursing/j/flow/" />
        <div className={s.flowWrap}>
          <Reveal variant="clip">
            <span className={s.flowLine} aria-hidden="true" />
          </Reveal>
          <ol className={s.flowList}>
            {flow.map((f, i) => (
              <li key={f.step}>
                <Reveal variant="zoom" delay={300 + i * 180}>
                  <span className={s.flowNode}>0{i + 1}</span>
                </Reveal>
                <Reveal variant="up" delay={400 + i * 180}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 声 ===== */}
      <section className={s.section}>
        <SecHead en="Voices" jp="ご利用者・ご家族の声" lead="※デモ用の架空の声です。" center />
        <div className={s.voiceGrid}>
          {familyVoices.map((v, i) => (
            <Reveal key={v.who} variant="up" delay={i * 140}>
              <Tilt className={`${s.glassCard} ${s.voice}`} max={6}>
                <span className={s.voiceMark} aria-hidden="true">“</span>
                <blockquote>{v.text}</blockquote>
                <div className={s.voiceWho}>
                  <Photo src={v.img} alt={v.who} pos={v.pos ?? "50% 26%"} className={s.voiceAvatar} />
                  {v.who}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== お知らせ ===== */}
      <section className={s.section}>
        <SecHead en="News" jp="お知らせ" href="/hp/nursing/j/news/" />
        <ul className={s.newsList}>
          {news.map((n, i) => (
            <li key={n.title}>
              <Reveal variant="left" delay={i * 100}>
                <Link href={n.label === "採用" ? "/hp/nursing/recruit/" : "/hp/nursing/j/news/"} className={s.newsRow}>
                  <span className={s.newsDate}>{n.date}</span>
                  <span className={s.newsTag}>{n.label}</span>
                  <span>{n.title}</span>
                  <span className={s.newsArrow} aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== CTA ===== */}
      <Reveal variant="zoom">
        <section className={s.cta}>
          <p className={s.eyebrow}><i aria-hidden="true" />Contact</p>
          <h2 className={s.ctaTitle}>まずは、<span className={s.auroraText}>話すこと</span>から。</h2>
          <p className={s.ctaText}>介護保険・医療保険のどちらが使えるか、主治医への相談の仕方など、ご利用前のご質問にもお答えします。ケアマネジャーさまからのご連絡も歓迎です。</p>
          <a href={`tel:${station.tel}`} className={s.ctaTel}>{station.tel}</a>
          <p className={s.ctaText}>{station.hours}</p>
          <div className={s.ctaBtns}>
            <Link href="/hp/nursing/j/contact/" className={`${s.btn} ${s.btnPrimary}`}>お問い合わせ方法を見る →</Link>
            <Link href="/hp/nursing/recruit/" className={`${s.btn} ${s.btnGhost}`}>採用情報 ↗</Link>
          </div>
        </section>
      </Reveal>
    </>
  );
}
