import type { Metadata } from "next";
import Link from "next/link";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import Tilt from "../Tilt";
import { Icon, NextPage, PageHead, Photo, SecHead } from "../parts";
import { station } from "../../_shared/data";

export const metadata: Metadata = { title: "お問い合わせ | J案 Aurora Glass" };

const who = [
  { icon: "home", en: "For family", title: "ご本人・ご家族の方", text: "「訪問看護を使えるか知りたい」だけでも大丈夫です。使える保険や流れをご説明します。", points: ["ご利用前の相談は無料", "ご自宅での面談も可能"] },
  { icon: "team", en: "For care managers", title: "ケアマネジャーの方", text: "空き状況のご確認、ケアプランへの組み込み、サービス担当者会議への出席もご相談ください。", points: ["当日中に空き状況をご返答", "担当者会議に出席します"] },
  { icon: "doc", en: "For hospitals", title: "医療機関の方", text: "退院前カンファレンスへの参加、指示書の受け取り、急ぎの依頼にも対応します。", points: ["退院前からの調整", "特別指示書にも対応"] },
] as const;

const hours = [
  { k: "平日", v: "8:30〜17:30", n: "相談・訪問" },
  { k: "土曜", v: "9:00〜13:00", n: "訪問のみ（ご契約者）" },
  { k: "日曜・祝日", v: "—", n: "緊急時のみ" },
  { k: "夜間", v: "24時間", n: "ご契約者の緊急電話" },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        no="06"
        en="Contact"
        jp="お問い合わせ"
        lead="ご利用のご相談、空き状況の確認、見学のお申し込みはお電話で。ケアマネジャー・医療機関の方からのご連絡も受け付けています。"
        img="staff-nurse1"
        imgAlt="電話でのご相談に応じる看護師"
        pos="50% 22%"
      />

      {/* 電話 */}
      <section className={s.section}>
        <Reveal variant="zoom">
          <Tilt className={`${s.glassCard} ${u.telCard}`} max={4}>
            <span className={u.live}><i aria-hidden="true" />Now open — ただいま受付中（平日 8:30〜17:30）</span>
            <p className={s.eyebrow}><i aria-hidden="true" />Call us</p>
            <a href={`tel:${station.tel}`} className={u.telBig}>
              <Icon name="phone" />
              {station.tel}
            </a>
            <p className={u.muted}>{station.hours}<br />「ホームページを見て」とお伝えいただくとスムーズです。</p>
            <p className={s.note}>※デモ用の架空の番号です。このデモサイトに問い合わせフォームはありません。</p>
          </Tilt>
        </Reveal>
      </section>

      {/* 相談の種類 */}
      <section className={s.section}>
        <SecHead en="Who are you?" jp="ご相談の窓口" center />
        <div className={u.grid3}>
          {who.map((w, i) => (
            <Reveal key={w.title} variant="up" delay={i * 120}>
              <Tilt className={`${s.glassCard} ${u.whoCard}`}>
                <Icon name={w.icon} />
                <p className={u.valueEn}>{w.en}</p>
                <h3 className={u.cardTitle}>{w.title}</h3>
                <p className={u.muted}>{w.text}</p>
                <ul className={u.checks}>
                  {w.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 受付時間 */}
      <section className={s.section}>
        <div className={u.split}>
          <Reveal variant="left">
            <Photo src="scene-consult" alt="ご家族の相談を聞く看護師" pos="50% 40%" className={u.splitPhoto} />
          </Reveal>
          <Reveal variant="up" delay={150}>
            <div>
              <p className={s.eyebrow}><i aria-hidden="true" />Hours</p>
              <h2 className={u.splitTitle}>受付時間</h2>
              <ul className={u.hours}>
                {hours.map((h) => (
                  <li key={h.k}>
                    <span>{h.k}</span>
                    <b>{h.v}</b>
                    <small>{h.n}</small>
                  </li>
                ))}
              </ul>
              <p className={s.note}>※受付時間はデモ用の例示です。</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* アクセス */}
      <section className={s.section}>
        <SecHead en="Access" jp="アクセス" />
        <div className={u.outlineGrid}>
          <Reveal variant="up">
            <dl className={`${s.glassCard} ${u.table}`}>
              <div><dt>所在地</dt><dd>{station.address}</dd></div>
              <div><dt>最寄り駅</dt><dd>デモ線「サンプル駅」東口から徒歩6分（架空）</dd></div>
              <div><dt>駐車場</dt><dd>来所の方用に1台分あります</dd></div>
              <div><dt>訪問エリア</dt><dd>{station.area}</dd></div>
            </dl>
          </Reveal>
          <Reveal variant="zoom" delay={150}>
            <div className={`${s.glassCard} ${u.mapCard}`}>
              <svg viewBox="0 0 400 320" className={u.map} role="img" aria-label="事業所周辺の模式図（架空）">
                <path d="M0 210 L400 150" className={u.mapRail} />
                <path d="M0 210 L400 150" className={u.mapRailDash} />
                <path d="M120 0 L170 320" className={u.mapRoad} />
                <path d="M0 90 C140 110 260 70 400 90" className={u.mapRoad} />
                <path d="M150 196 C190 150 230 130 270 112" className={u.mapRoute} />
                <rect x="128" y="186" width="44" height="22" rx="6" className={u.mapStation} />
                <text x="112" y="232" className={u.mapLabel}>サンプル駅</text>
                <circle cx="272" cy="110" r="7" className={u.mapPin} />
                <circle cx="272" cy="110" r="22" className={u.mapRing} />
                <text x="286" y="104" className={u.mapLabel}>LUMINA</text>
                <text x="190" y="170" className={u.mapLabel}>徒歩6分</text>
              </svg>
              <p className={u.mapNote}><Icon name="map" />駅から事業所までの道（架空の模式図です）</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* よくある質問への導線 */}
      <section className={s.section}>
        <div className={u.grid2}>
          <Reveal variant="left">
            <Link href="/hp/nursing/j/flow/" className={u.linkCard}>
              <span className={s.eyebrow}><i aria-hidden="true" />FAQ</span>
              <span className={u.linkTitle}>ご利用の流れ・よくある質問 →</span>
              <span className={u.muted}>お問い合わせの前に、よくいただく質問をまとめています。</span>
            </Link>
          </Reveal>
          <Reveal variant="right">
            <Link href="/hp/nursing/recruit/" className={u.linkCard}>
              <span className={s.eyebrow}><i aria-hidden="true" />Recruit</span>
              <span className={u.linkTitle}>採用のお問い合わせ ↗</span>
              <span className={u.muted}>看護師・療法士の見学・応募は採用ページから。</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <NextPage current="/hp/nursing/j/contact/" />
    </>
  );
}
