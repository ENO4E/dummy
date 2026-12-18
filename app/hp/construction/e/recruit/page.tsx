import type { Metadata } from "next";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import Spotlight from "../Spotlight";
import Shell, { H2, SubHero } from "../Shell";
import { company } from "../../_shared/data";

export const metadata: Metadata = { title: "採用情報 | E案 Night Kinetic | 株式会社テラス建設（デモ）" };

// 採用の数字・社員の声・募集職種（すべて架空）
const numbers = [
  { value: 32, unit: "歳", label: "社員の平均年齢" },
  { value: 94, unit: "%", label: "3年後の定着率" },
  { value: 21, unit: "名", label: "1級施工管理技士" },
  { value: 124, unit: "日", label: "年間休日（2027年度）" },
];

const voices = [
  { name: "A.S.", role: "建築施工管理／入社4年目", img: "worker", text: "最初の現場で先輩が図面の読み方を一から教えてくれました。今は保育園の新築を任されています。" },
  { name: "K.T.", role: "土木施工管理／入社2年目", img: "civil", text: "ドローンで測った3Dデータで建機が動くのが面白い。若手でも新しい技術にすぐ触れられます。" },
  { name: "M.Y.", role: "設計・積算／入社7年目", img: "blueprint", text: "設計と現場が同じフロアなので、図面の意図がそのまま伝わります。子育てとも両立できています。" },
];

const jobs = [
  { title: "建築施工管理", type: "正社員", text: "事務所ビル・集合住宅などの工程・品質・安全・原価の管理。", req: "経験者歓迎／未経験は第二新卒まで" },
  { title: "土木施工管理", type: "正社員", text: "道路・上下水道・造成などの公共工事の施工管理。", req: "2級土木施工管理技士以上歓迎" },
  { title: "住宅・リフォーム営業", type: "正社員", text: "住宅の新築・改修のご相談から、プラン提案・契約まで。", req: "業界未経験も可" },
  { title: "現場スタッフ（技能職）", type: "正社員／契約", text: "木造の大工・型枠・重機オペレーターなど。", req: "資格取得を全額支援" },
];

const benefits = ["資格取得費用を全額負担", "社用車・携帯貸与", "完全週休2日（現場により土曜隔週）", "退職金制度", "子育て中の時短勤務", "社員寮あり"];

export default function ERecruit() {
  return (
    <Shell current="recruit" introWord="RECRUIT">
      <SubHero en="JOIN OUR TEAM" ja="採用情報" crumb="RECRUIT" lead="地図に残る仕事を、一緒に。若手が現場を任され、資格を取り、育っていける会社です。" />

      {/* 数字 */}
      <section className={s.stats}>
        {numbers.map((v, i) => (
          <Reveal key={v.label} delay={i * 120} variant="zoom" className={s.statCell}>
            <p className={s.statValue}>
              <CountUp to={v.value} duration={1800} />
              <small>{v.unit}</small>
            </p>
            <p className={s.statLabel}>{v.label}</p>
          </Reveal>
        ))}
      </section>

      {/* 社員の声 */}
      <section className={s.section}>
        <H2 en="VOICES" ja="社員の声" />
        <div className={s.voices}>
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 140} variant="up">
              <article className={s.voice} data-cursor>
                <Illust src={`construction/${v.img}`} alt={`${v.role}のイメージ（仮のイラスト）`} className={s.voicePhoto} />
                <div className={s.voiceBody}>
                  <p className={s.voiceQuote}>“{v.text}”</p>
                  <p className={s.voiceName}>
                    {v.name}
                    <small>{v.role}</small>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※掲載の社員・コメントはデモ用の架空のものです。</p>
      </section>

      {/* 募集職種 */}
      <section className={s.flowSec}>
        <div className={s.section}>
          <H2 en="POSITIONS" ja="募集職種" />
          <div className={s.jobs}>
            {jobs.map((j, i) => (
              <Reveal key={j.title} delay={i * 90} variant="left">
                <div className={s.job}>
                  <span className={s.jobNo}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>
                      {j.title}
                      <small>{j.type}</small>
                    </h3>
                    <p>{j.text}</p>
                    <p className={s.jobReq}>{j.req}</p>
                  </div>
                  <i aria-hidden="true">→</i>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 福利厚生 */}
      <section className={s.section}>
        <H2 en="BENEFITS" ja="働く環境" />
        <ul className={s.benefits}>
          {benefits.map((b, i) => (
            <li key={b}>
              <Reveal delay={i * 70} variant="zoom">
                <Spotlight className={s.benefit}>{b}</Spotlight>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* エントリー */}
      <section className={s.section}>
        <Reveal variant="clip">
          <div className={s.entry}>
            <p className={s.entryEn}>ENTRY</p>
            <p className={s.entryText}>
              採用のご応募・会社見学のお申し込みは、お電話で総務部 採用担当までご連絡ください。
              <br />
              TEL {company.tel}（{company.hours}）
            </p>
          </div>
        </Reveal>
      </section>
    </Shell>
  );
}
