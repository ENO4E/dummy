import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHero, SecHead, kanji } from "../parts";
import { office, strengths } from "../../_shared/data";

export const metadata: Metadata = { title: "事務所案内・アクセス | D案 Wa Modern | ソラノ会計事務所（デモ）" };

const rows: [string, string][] = [
  ["名称", office.name],
  ["代表", `税理士　${office.representative}`],
  ["開業", office.founded],
  ["人員", office.staff],
  ["所在地", office.address],
  ["電話", office.tel],
  ["受付時間", office.hours],
];

// 架空の沿革
const history = [
  { year: "二〇一〇年", text: "代表の空野が開業。顧問先三社からのはじまり。" },
  { year: "二〇一五年", text: "相続・事業承継の専門チームを設ける。" },
  { year: "二〇二〇年", text: "オンライン面談とクラウド会計の導入支援を開始。" },
  { year: "二〇二六年", text: "顧問先が三百社を超える。" },
];

// 架空のスタッフ（デモ用）
const staff = [
  { mark: "空", name: office.representative, role: "代表税理士", text: "相続・事業承継を中心に、経営者のご家族の相談役を務めます。" },
  { mark: "海", name: "海野 さくら", role: "税理士", text: "法人の顧問と決算申告を担当。創業間もない会社の伴走が得意です。" },
  { mark: "森", name: "森下 健", role: "相続担当", text: "財産目録の作成と土地の評価を担当。現地の確認にも伺います。" },
];

export default function About() {
  return (
    <>
      <PageHero
        title="事務所のご案内"
        en="About & Access"
        kicker="事務所案内・アクセス"
        crumb="事務所案内・アクセス"
        lead={`${office.founded}の開業以来、地域の中小企業とそのご家族に寄り添ってまいりました。初めての方も、どうぞお気軽にお立ち寄りください。`}
      />

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="代表あいさつ" en="Message" />
          <div className={s.philo}>
            <Reveal variant="fade">
              <p className={s.philoBig}>
                数字の向こうにある、
                <br />
                ご家族の歩みを聴く。
              </p>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <p className={s.body}>
                決算書や財産の一覧は、ご家族が積み重ねてこられた日々の記録です。私どもは、その一つひとつに耳を傾け、税の専門家として誠実にお応えすることを信条としております。
              </p>
              <p className={s.sign}>代表税理士　{office.representative}</p>
            </Reveal>
            <Reveal variant="clip" delay={300}>
              <Illust src="accounting/team" alt="事務所のスタッフ（仮のイラスト）" className={s.philoImg} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="人と心がまえ" en="Staff" />
          <div>
            <div className={s.staff}>
              {staff.map((p, i) => (
                <Reveal key={p.name} variant="up" delay={i * 150}>
                  <article className={s.staffCard}>
                    <span className={s.staffSeal} aria-hidden="true">{p.mark}</span>
                    <p className={s.staffRole}>{p.role}</p>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <ul className={s.vows}>
              {strengths.map((v, i) => (
                <Reveal key={v.title} variant="right" delay={i * 150}>
                  <li>
                    <span className={s.promiseNo}>其の{kanji[i]}</span>
                    <strong>{v.title}</strong>
                    <span>{v.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <p className={s.small}>※掲載の人物はデモ用の架空の人物です。</p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="事務所の概要" en="Profile" />
          <div className={s.profile}>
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
            <InView className={s.history} onClass={s.on}>
              <ol>
                {history.map((h, i) => (
                  <li key={h.year} style={{ animationDelay: `${200 + i * 220}ms` }}>
                    <span className={s.historyYear}>{h.year}</span>
                    <span>{h.text}</span>
                  </li>
                ))}
              </ol>
            </InView>
          </div>
        </div>
      </section>

      <section id="access" className={`${s.section} ${s.sumiBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="交通のご案内" en="Access" />
          <div className={s.access}>
            <InView className={s.map} onClass={s.on}>
              <svg viewBox="0 0 400 280" role="img" aria-label="事務所周辺の略図（デモ用）">
                <rect className={s.mapBlock} x="20" y="20" width="110" height="80" />
                <rect className={s.mapBlock} x="160" y="20" width="90" height="80" />
                <rect className={s.mapBlock} x="280" y="20" width="100" height="80" />
                <rect className={s.mapBlock} x="20" y="150" width="110" height="110" />
                <rect className={s.mapBlock} x="280" y="150" width="100" height="110" />
                <path className={s.mapRiver} d="M-10 270 C 80 240 140 280 200 262 S 330 236 410 256" />
                <path className={s.mapRoad} d="M0 125 H400" />
                <path className={s.mapRoad} d="M145 0 V280" />
                <path className={s.mapRoad} d="M265 0 V280" />
                <path className={s.mapRail} d="M0 8 H400" />
                <path className={s.mapRoute} d="M60 8 V125 H200 V160" />
                <g className={s.mapStation}>
                  <rect x="40" y="0" width="44" height="16" rx="3" />
                  <text x="62" y="12">駅</text>
                </g>
                <g className={s.mapPin}>
                  <rect x="176" y="150" width="48" height="48" rx="4" />
                  <text x="200" y="182">空</text>
                </g>
              </svg>
            </InView>
            <div className={s.accessText}>
              <Reveal variant="up">
                <p className={s.accessAddr}>{office.address}</p>
                <ul className={s.accessList}>
                  <li>デモ線「サンプル駅」北口より徒歩五分</li>
                  <li>お車の方は近隣の有料駐車場をご利用ください</li>
                  <li>ご来所が難しい方は、オンライン面談・ご自宅への訪問も承ります</li>
                </ul>
                <p className={s.small}>※地図はデモ用の略図です。駅名・道順は架空のものです。</p>
                <Link href="/hp/accounting/d/inheritance/" className={s.moreLink}>
                  相続・事業承継のご案内
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
