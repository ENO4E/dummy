import type { Metadata } from "next";
import Link from "next/link";
import s from "./i.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Show from "./Show";
import { BackCover, Columns, Flip, Folio, Photo, Pull, Ticker } from "./parts";
import { sections } from "./toc";
import { flow, news, services } from "../_shared/data";

export const metadata: Metadata = { title: "I案 Photo Magazine" };

const tocImg = [
  "/images/nursing-real/scene-rehab.svg",
  "/images/nursing-real/staff-nurse2.svg",
  "/images/nursing-real/client-grandma.svg",
  "/images/nursing-real/scene-team.svg",
];

const people = [
  { src: "/images/nursing-real/staff-nurse2.svg", no: "01", role: "Nurse", name: "看護師 Dさん", text: "小児の在宅ケアを担当。お子さんと一緒に笑うのが仕事のうち。" },
  { src: "/images/nursing-real/staff-pt.svg", no: "02", role: "Physical therapist", name: "理学療法士 Bさん", text: "「家だからこそのリハビリ」を探して、台所や畑にも付き添う。" },
  { src: "/images/nursing-real/staff-manager.svg", no: "03", role: "Manager", name: "管理者 Mさん", text: "訪問看護歴20年。夜中の電話にも、落ち着いた声で応える。" },
];

const numbers = [
  { to: 24, unit: "hours", label: "いつでも電話がつながる体制" },
  { to: 18, unit: "staff", label: "看護師・リハビリ職" },
  { to: 1240, unit: "visits", label: "ひと月の訪問件数（例）" },
  { to: 9, unit: "years", label: "この町での訪問看護" },
];

export default function DesignI() {
  return (
    <>
      {/* 表紙 */}
      <section className={s.cover}>
        <h1 className={s.masthead} aria-label="LUMINA">
          {Array.from("LUMINA").map((c, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${700 + i * 90}ms` }}>{c}</span>
          ))}
        </h1>
        <div className={s.coverImg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/nursing-real/staff-nurse1.svg" alt="表紙：訪問看護師の女性（イメージ・架空の人物）" />
        </div>
        <div className={s.coverLines}>
          <p className={s.coverKicker}>Special issue</p>
          <p className={s.coverMain}>
            住み慣れた家で、<br />
            その人らしく。
          </p>
          <p className={s.coverSub}>訪問看護という、暮らしに寄り添う仕事。</p>
          <ul className={s.coverList}>
            <li><b>P.08</b>病院のケアを、そのまま家へ</li>
            <li><b>P.18</b>看護師・療法士 18人の素顔</li>
            <li><b>P.26</b>縁側で聞いた、花火の音</li>
          </ul>
        </div>
        <p className={s.coverVertical} aria-hidden="true">在宅療養を支える、まちの看護師たち</p>
        <svg className={s.seal} viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="iSealPath" d="M100 100 m -78 0 a 78 78 0 1 1 156 0 a 78 78 0 1 1 -156 0" />
          </defs>
          <text>
            <textPath href="#iSealPath">HOME NURSING • 24 HOURS • SINCE 2018 • LUMINA •</textPath>
          </text>
          <circle cx="100" cy="100" r="44" />
        </svg>
        <p className={s.sealText} aria-hidden="true">24<small>h</small></p>
        <p className={s.coverCredit}>Cover: 看護師 Aさん（写実寄りのイラスト・架空の人物）</p>
      </section>

      <Ticker words={["Care at home", "住み慣れた家で", "24 hours", "医療保険・介護保険", "Nurses & Therapists", "サンプル区・デモ市"]} />

      {/* 目次 */}
      <section className={s.section}>
        <Folio no="02" en="Contents" label="目次" />
        <div className={s.toc}>
          <Flip text={"Contents\n今号の目次"} className={s.tocTitle} />
          <div className={s.tocList}>
            {sections.map((it, i) => (
              <Reveal key={it.href} delay={i * 100}>
                <Link href={it.href} className={s.tocItem}>
                    <span className={s.tocNo}>{it.no}</span>
                    <span className={s.tocBody}>
                      <em>{it.en}</em>
                      <b>{it.label}</b>
                      <span>{it.lead}</span>
                    </span>
                    <span className={s.tocThumb} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={tocImg[i]} alt="" loading="lazy" />
                    </span>
                    <span className={s.tocArrow} aria-hidden="true">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 巻頭特集 */}
      <section className={s.section}>
        <Folio no="04" en="Feature" label="巻頭特集" />
        <Photo
          src="/images/nursing-real/scene-visit.svg"
          alt="ご自宅のリビングで看護師とご利用者が話している様子（イメージ・架空の人物）"
          fig="Fig.01"
          caption="火曜日の午前10時。お茶を飲みながら、今週の体調を聞く。（写実寄りのイラスト・架空の人物）"
          className={s.wide}
        />
        <div className={s.featureHead}>
          <p className={s.kicker}>Feature — Care at home</p>
          <Flip text={"看護は、\n暮らしのなかに。"} className={s.h2} />
        </div>
        <Columns>
          <p className={s.dropcap}>
            朝の光が差し込むリビング。テーブルの上には、使い込まれた湯のみと、孫の写真。ルミナの看護師が伺うのは、病院の病室ではなく、その人が何十年も暮らしてきた家です。
          </p>
          <p>
            血圧を測り、薬を確かめ、傷の手当てをする。やっていることは病院と変わりません。けれど、ここでは主役が入れ替わります。ケアの計画は、その人の「こうしたい」から始まるのです。
          </p>
          <p>
            「もう一度、自分で台所に立ちたい」「最期は、この部屋で」。そんな願いを、主治医やケアマネジャー、ご家族と一緒にかたちにしていく。それが私たちの考える訪問看護です。
          </p>
          <p>
            {services.map((v) => v.title).join("・")}。ルミナでは4つの柱で、赤ちゃんからお年寄りまで、地域の在宅療養を支えています。
          </p>
        </Columns>
        <Pull by="管理者 Mさん（架空の人物）">家に伺うと、その人の人生が見えてくる。看護は、そこから始まります。</Pull>
        <p className={s.more}><Link href="/hp/nursing/i/services/" className={s.readMore}>続きを読む — P.08 できること</Link></p>
      </section>

      {/* ひと */}
      <section className={`${s.section} ${s.dark}`}>
        <Folio no="18" en="People" label="ひと" />
        <div className={s.peopleHead}>
          <Flip text={"この町の、\n看護師たち。"} className={s.h2} />
          <p>看護師とリハビリ職、あわせて18人。病院から転職してきた人、子育てしながら働く人。それぞれの理由で、訪問看護を選んだ人たちです。</p>
        </div>
        <div className={s.peopleGrid}>
          {people.map((p, i) => (
            <Reveal key={p.no} delay={i * 140} variant="up">
              <Link href="/hp/nursing/i/people/" className={s.person}>
                <Photo src={p.src} alt={`${p.name}（イメージ・架空の人物）`} tall pos="50% 35%" />
                <span className={s.personNo}>{p.no}</span>
                <span className={s.personRole}>{p.role}</span>
                <b className={s.personName}>{p.name}</b>
                <span className={s.personText}>{p.text}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 数字 */}
      <section className={s.section}>
        <Folio no="22" en="By the numbers" label="数字で見る" />
        <div className={s.numbers}>
          {numbers.map((n, i) => (
            <Show key={n.unit} className={s.number} style={{ transitionDelay: `${i * 120}ms` }}>
              <p className={s.numberValue}><CountUp to={n.to} /></p>
              <p className={s.numberUnit}>{n.unit}</p>
              <p className={s.numberLabel}>{n.label}</p>
            </Show>
          ))}
        </div>
        <p className={s.note}>※数字はデモ用の例示です</p>
      </section>

      {/* ものがたり */}
      <section className={s.section}>
        <Folio no="26" en="Stories" label="ものがたり" />
        <div className={s.storyTeaser}>
          <Photo
            src="/images/nursing-real/client-grandpa.svg"
            alt="ご利用者の男性（イメージ・架空の人物）"
            fig="Fig.02"
            caption="Sさん（80代）。春に植える玉ねぎの話になると、目が輝く。（架空の人物）"
            tall
            pos="50% 35%"
          />
          <div>
            <p className={s.kicker}>Story 01 — Spring</p>
            <Flip text={"畑に、\nもう一度。"} className={s.h2} />
            <Columns>
              <p className={s.dropcap}>
                退院のとき「もう畑は無理だろう」と言われたSさん。理学療法士と一緒に、玄関の段差から練習を始めました。庭の飛び石、そして畑のあぜ道へ。三か月後、Sさんは自分の足で畑の土を踏みました。
              </p>
            </Columns>
            <p className={s.more}><Link href="/hp/nursing/i/stories/" className={s.readMore}>ほかのものがたり — P.26</Link></p>
          </div>
        </div>
      </section>

      {/* ご利用の流れ */}
      <section className={`${s.section} ${s.cream}`} id="flow">
        <Folio no="34" en="How to start" label="ご利用の流れ" />
        <Flip text="はじめての方へ" className={s.h2} />
        <div className={s.howto}>
          {flow.map((f, i) => (
            <Reveal key={f.step} delay={i * 120} variant="up">
              <p className={s.howtoItem}>
                <span className={s.howtoNo}>{String(i + 1).padStart(2, "0")}</span>
                <b>{f.title}</b>
                <span>{f.text}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* お知らせ */}
      <section className={s.section} id="news">
        <Folio no="44" en="Information" label="お知らせ" />
        <div className={s.newsList}>
          {news.map((n, i) => (
            <Reveal key={n.title} delay={i * 100}>
              <p className={s.newsItem}>
                <time>{n.date}</time>
                <span className={s.newsLabel}>{n.label}</span>
                <span className={s.newsTitle}>{n.title}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <BackCover />
    </>
  );
}
