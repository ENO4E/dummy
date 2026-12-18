import type { Metadata } from "next";
import s from "../b.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import CountUp from "../../../_shared/CountUp";
import { Heading, PageHero, roman } from "../parts";
import { office, stats, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "事務所案内・所員紹介 | B案 Navy Prestige | ソラノ会計事務所（デモ）" };

const rows: [string, string][] = [
  ["名称", office.name],
  ["代表者", `税理士　${office.representative}`],
  ["開業", office.founded],
  ["所員", office.staff],
  ["所在地", office.address],
  ["電話", office.tel],
  ["受付時間", office.hours],
];

// 架空の沿革
const history = [
  { year: "2010", text: "代表 空野が開業。顧問先三社からのはじまり。" },
  { year: "2015", text: "相続・事業承継の専門部門を設置。" },
  { year: "2020", text: "オンライン面談とクラウド会計の導入支援を開始。" },
  { year: "2026", text: "顧問先が三百社を超える。" },
];

// 架空の所員（デモ用）
const staff = [
  { mark: "空", name: office.representative, role: "代表税理士", text: "開業以来、地域の経営者の相談役を務める。相続・事業承継を専門とする。" },
  { mark: "海", name: "海野 さくら", role: "税理士", text: "法人の顧問と決算申告を担当。創業間もない会社の伴走を得意とする。" },
  { mark: "森", name: "森下 健", role: "税理士", text: "資産税を担当。財産評価と生前対策のご提案に携わる。" },
  { mark: "星", name: "星川 遥", role: "経理支援", text: "クラウド会計の導入と、給与計算・年末調整の実務を担当。" },
];

export default function About() {
  return (
    <>
      <PageHero
        en="About Us"
        title="事務所案内"
        crumb="事務所案内・所員紹介"
        lead={`${office.founded}の開業以来、地域の経営者の皆さまとともに歩んでまいりました。`}
      />

      <section className={s.office}>
        <Reveal variant="fade" className={s.officeText}>
          <p className={s.en}>Message</p>
          <h2 className={s.officeTitle}>
            「数字の向こうにある、
            <br />
            想いを聴く。」
          </h2>
          <p>
            決算書の数字は、経営者の皆さまが積み重ねてきた日々の記録です。私どもは、その一つひとつに耳を傾け、税の専門家として誠実にお応えすることを信条としております。
          </p>
          <p>
            事業の今を支え、次の世代へと確かにつなぐ。その一助となれますよう、所員一同、研鑽を重ねてまいります。
          </p>
          <p className={s.sign}>代表税理士　{office.representative}</p>
        </Reveal>
        <Reveal variant="clip" className={s.officeArt}>
          <Illust src="accounting/consult" alt="面談でご相談を伺う代表税理士" className={s.officeImg} />
        </Reveal>
      </section>

      <section className={s.stats}>
        <div className={s.statsInner}>
          {stats.map((v, i) => (
            <Reveal key={v.label} variant="up" delay={i * 120} className={s.stat}>
              <p className={s.statNum}>
                <CountUp to={v.value} duration={2200} />
                <small>{v.unit}</small>
              </p>
              <p className={s.statLabel}>{v.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <Heading en="Philosophy" ja="三つのお約束" />
        <div className={s.feeGrid}>
          {strengths.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={i * 150}>
              <article className={s.svcCard}>
                <span className={s.svcNo}>{roman[i]}</span>
                <h3>{v.title}</h3>
                <p className={s.svcDetail}>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.dark}>
        <div className={s.darkSolo}>
          <Heading en="Our Members" ja="所員紹介" />
          <div className={s.staffGrid}>
            {staff.map((v, i) => (
              <Reveal key={v.name} variant="up" delay={i * 130}>
                <div className={s.staffCard}>
                  <span className={s.staffMark} aria-hidden="true">
                    {v.mark}
                  </span>
                  <p className={s.staffRole}>{v.role}</p>
                  <h3>{v.name}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className={s.darkNote}>※ 掲載の所員はデモ用の架空の人物です。</p>
        </div>
      </section>

      <section className={s.section}>
        <Heading en="History" ja="沿革" />
        <ol className={s.history}>
          {history.map((h, i) => (
            <li key={h.year}>
              <Reveal variant="up" delay={i * 150} className={s.historyItem}>
                <span className={s.historyYear}>{h.year}</span>
                <p>{h.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.newsWrap}>
        <div className={s.accessGrid}>
          <div>
            <Heading en="Office & Access" ja="事務所概要・アクセス" />
            <Reveal variant="fade">
              <dl className={s.dl}>
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal variant="clip" className={s.accessArt}>
            <Illust src="accounting/city" alt="事務所のある街並み" className={s.accessImg} />
            <p className={s.accessCap}>デモ駅より徒歩五分（地図はデモ用のイメージです）</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
