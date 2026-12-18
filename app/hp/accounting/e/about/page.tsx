import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHead, SecHead } from "../parts";
import { office, stats } from "../../_shared/data";

export const metadata: Metadata = { title: "事務所・スタッフ | E案 Data Dark | ソラノ会計事務所（デモ）" };

type V = CSSProperties & Record<`--${string}`, string | number>;

// 架空のスタッフ（デモ用）
const staff = [
  { id: "SK", name: office.representative, role: "代表税理士", text: "事業承継と経営計画が専門。数字で語れる経営を一緒につくります。", skills: [["税務", 95], ["経営計画", 90], ["相続", 85]] },
  { id: "UM", name: "海野 さくら", role: "税理士", text: "創業期の会社の伴走が得意。融資の事業計画づくりもお任せください。", skills: [["法人税", 92], ["創業支援", 95], ["融資", 80]] },
  { id: "MK", name: "森下 健", role: "クラウド会計担当", text: "自動仕訳のルールづくりで、経理の時間を半分にするのが目標です。", skills: [["クラウド", 98], ["業務改善", 88], ["給与", 75]] },
  { id: "HN", name: "林 なつみ", role: "給与・労務担当", text: "毎月の給与計算と年末調整を担当。細かな確認を欠かしません。", skills: [["給与計算", 96], ["年末調整", 94], ["社会保険", 78]] },
];

// 架空の沿革を git log 風に
const log = [
  { hash: "a1f3c9e", date: "2026-04", msg: "顧問先 300社を突破" },
  { hash: "7be20d4", date: "2023-10", msg: "インボイス制度の対応チームを設置" },
  { hash: "4c9a1b2", date: "2020-06", msg: "オンライン面談・ダッシュボードの提供を開始" },
  { hash: "e05d7f1", date: "2015-04", msg: "相続・事業承継の専門チームを設置" },
  { hash: "0000001", date: "2010-04", msg: "initial commit：ソラノ会計事務所を開業" },
];

const rows: [string, string][] = [
  ["名称", office.name],
  ["代表", `税理士 ${office.representative}`],
  ["開業", office.founded],
  ["人員", office.staff],
  ["所在地", office.address],
  ["電話", office.tel],
  ["受付時間", office.hours],
];

export default function About() {
  return (
    <>
      <PageHead
        path="about"
        tag="// ABOUT"
        title="数字に強いチームが、経営のそばに。"
        lead={`${office.founded}の開業以来、${office.staff}のチームで中小企業の経営を支えてきました。税理士とクラウド会計の専門スタッフが、一社ごとに担当を組みます。`}
      />

      <section className={s.section}>
        <InView className={s.stats} onClass={s.on}>
          {stats.map((v, i) => (
            <div key={v.label} className={s.stat}>
              <p className={s.statLabel}>{v.label}</p>
              <p className={s.statVal}>
                <CountUp to={v.value} duration={1800} />
                <small>{v.unit}</small>
              </p>
              <span className={s.meter}>
                <span style={{ "--p": `${[64, 80, 98, 30][i]}%`, "--d": `${i * 150}ms` } as V} />
              </span>
            </div>
          ))}
        </InView>
      </section>

      <section className={s.section}>
        <div className={s.split}>
          <Reveal variant="left">
            <Illust src="accounting/team" alt="事務所のチーム（仮のイラスト）" className={s.darkImg} />
          </Reveal>
          <div>
            <SecHead tag="01 / MESSAGE">代表メッセージ</SecHead>
            <Reveal variant="up">
              <p className={s.body}>
                「今月どうだった？」に、すぐ数字で答えられる会社は強い。私たちはそう考えています。申告書をつくるだけの事務所ではなく、経営の判断に使える数字を、いちばん早くお届けする事務所でありたい。そのために、クラウド会計と税務の知識を組み合わせて仕組みを整えてきました。
              </p>
              <p className={s.sign}>
                <span className={s.cardNo}>CEO</span> 代表税理士　{office.representative}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <SecHead tag="02 / TEAM">スタッフ紹介</SecHead>
        <div className={s.team}>
          {staff.map((p, i) => (
            <Reveal key={p.id} variant="up" delay={i * 110}>
              <InView className={`${s.card} ${s.member}`} onClass={s.on}>
                <div className={s.avatar} data-spot>
                  <span>{p.id}</span>
                </div>
                <p className={s.cardNo}>{p.role}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul className={s.skills}>
                  {p.skills.map(([k, v], j) => (
                    <li key={k as string}>
                      <span>{k}</span>
                      <span className={s.meter}>
                        <span style={{ "--p": `${v}%`, "--d": `${300 + j * 150}ms` } as V} />
                      </span>
                    </li>
                  ))}
                </ul>
              </InView>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※掲載の人物はデモ用の架空の人物です。</p>
      </section>

      <section className={s.section}>
        <div className={s.split2}>
          <div>
            <SecHead tag="03 / HISTORY">あゆみ</SecHead>
            <Reveal variant="fade">
              <div className={s.term}>
                <div className={s.dashBar}>
                  <span className={s.dots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>git log --oneline</span>
                </div>
                <ul>
                  {log.map((l) => (
                    <li key={l.hash}>
                      <span className={s.hash}>{l.hash}</span>
                      <time>{l.date}</time>
                      <span>{l.msg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div>
            <SecHead tag="04 / PROFILE">事務所概要</SecHead>
            <Reveal variant="up">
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
        </div>
      </section>

      <section id="access" className={s.section}>
        <SecHead tag="05 / ACCESS">アクセス</SecHead>
        <div className={s.split}>
          <InView className={s.radar} onClass={s.on}>
            <svg viewBox="0 0 400 300" role="img" aria-label="事務所周辺の略図（デモ用）">
              <defs>
                <pattern id="eMapGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke="rgba(34,211,238,0.12)" />
                </pattern>
              </defs>
              <rect width="400" height="300" fill="url(#eMapGrid)" />
              <path className={s.mapRoad} d="M0 150 H400 M130 0 V300 M290 0 V300" />
              <path className={s.mapRail} d="M0 40 H400" />
              <path className={s.mapRoute} d="M70 40 V150 H210 V190" />
              <rect className={s.mapStation} x="48" y="30" width="44" height="20" rx="4" />
              <text className={s.mapText} x="70" y="44">ST</text>
              <circle className={s.pingRing} cx="210" cy="200" r="10" />
              <circle className={s.pin} cx="210" cy="200" r="8" />
              <text className={s.mapText} x="210" y="232">SORANO</text>
            </svg>
            <span className={s.sweep} aria-hidden="true" />
          </InView>
          <Reveal variant="right">
            <p className={s.accessAddr}>{office.address}</p>
            <ul className={s.checks}>
              <li>
                <span className={s.check} aria-hidden="true">→</span>
                <div>
                  <h3>電車でお越しの方</h3>
                  <p>デモ線「サンプル駅」北口から徒歩5分（架空の駅です）</p>
                </div>
              </li>
              <li>
                <span className={s.check} aria-hidden="true">→</span>
                <div>
                  <h3>オンラインのご相談</h3>
                  <p>ご来所が難しい方は、ビデオ会議でご相談いただけます。</p>
                </div>
              </li>
            </ul>
            <p className={s.moreRow}>
              <Link href="/hp/accounting/e/faq/" className={s.moreLink}>よくあるご質問</Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
