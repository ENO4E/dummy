import type { Metadata } from "next";
import Link from "next/link";
import u from "../sub.module.css";
import DummyPhoto from "../../_shared/DummyPhoto";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import { services, station } from "../../_shared/data";

export const metadata: Metadata = { title: "サービス | B案 Bento Cool" };

const icons = ["✚", "↻", "☾", "☺"];

// 各サービスの詳しい内容（デモ用の架空の文言）
const details = [
  { photo: "血圧を測る看護師", checks: ["点滴・注射の管理", "カテーテル・胃ろう", "床ずれの予防と処置", "お薬の確認・整理", "在宅酸素・人工呼吸器", "主治医への報告"] },
  { photo: "リビングでリハビリの様子", checks: ["歩く・立つ練習", "家の中の動線づくり", "飲み込みの練習", "外出・散歩の練習", "福祉用具の相談", "ご家族への介助指導"] },
  { photo: "ご家族と笑い合う時間", checks: ["痛み・苦しさのケア", "ご家族の相談", "24時間の連絡体制", "主治医との連携", "お看取りの準備", "グリーフケア"] },
  { photo: "お子さんの手を取る看護師", checks: ["医療的ケア児の支援", "発達・育児の相談", "こころの不調の相談", "服薬の支え", "学校との連携", "ご家族の休息支援"] },
];

const worries = ["退院後の生活が不安", "床ずれが心配", "お薬の管理が大変", "介護でつかれてきた", "最期は家で過ごしたい", "子どもの医療的ケア", "ひとり暮らしの親が心配", "リハビリを続けたい", "夜中の急な体調変化"];

// 1回の訪問の流れ（デモ用の例示）
const steps = [
  { title: "体調チェック", min: "10分", text: "血圧・脈・体温などを測り、前回からの変化を確かめます。" },
  { title: "ケア・処置", min: "25分", text: "計画に沿って、処置や清拭、入浴の介助などを行います。" },
  { title: "リハビリ・相談", min: "15分", text: "体を動かす練習や、暮らしの困りごとの相談にのります。" },
  { title: "記録・共有", min: "10分", text: "タブレットでその場で記録し、ご家族にも様子をお伝えします。" },
];

export default function DesignBServices() {
  return (
    <>
      <section className={u.pageBento}>
        <div className={`${u.tile} ${u.pMain}`}>
          <p className={u.crumb}><Link href="/hp/nursing/b/">トップ</Link> / サービス</p>
          <span className={u.badge}>Services</span>
          <svg className={u.spark} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" /></svg>
          <span className={u.cube} aria-hidden="true" />
          <h1>
            おうちで受けられる、
            <br />
            <span className={u.grad}>4つのケア。</span>
          </h1>
          <p>看護師とリハビリ職が、主治医・ケアマネジャーと連携しながら、その人の暮らしに合ったケアをチームで組み立てます。</p>
        </div>
        <DummyPhoto label="ご自宅で利用者さんの手を取る看護師" tone="mono" cool className={`${u.tile} ${u.pPhoto}`} />
        <div className={`${u.tile} ${u.pS1}`}>
          <span className={u.big}><CountUp to={4} duration={1000} /><small>cares</small></span>
          <p>医療・リハビリ・看取り・小児/精神科</p>
          <span className={u.ring} aria-hidden="true" />
        </div>
        <div className={`${u.tile} ${u.pS2}`}>
          <span className={u.big}>OK</span>
          <p>医療保険でも、介護保険でも使えます</p>
        </div>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>こんなお悩み、ありませんか？</h2></Reveal>
        <Reveal variant="up" delay={100}><p className={u.sub}>ひとつでも当てはまれば、訪問看護がお手伝いできるかもしれません。</p></Reveal>
        <Reveal variant="zoom" delay={200}>
          <ul className={u.chips}>
            {worries.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>サービスの中身</h2></Reveal>
        <Reveal variant="up" delay={100}><p className={u.sub}>主治医の指示書にもとづいて、必要なケアを組み合わせます。</p></Reveal>
        {services.map((v, i) => {
          const d = details[i];
          return (
            <div key={v.no} className={`${u.svc} ${i % 2 ? u.svcRev : ""}`}>
              <Reveal variant={i % 2 ? "right" : "left"}>
                <DummyPhoto label={d.photo} tone="mono" cool className={`${u.svcPhoto} ${u.lift}`} />
              </Reveal>
              <Reveal variant="zoom" delay={150}>
                <article className={`${u.svcText} ${u.lift}`}>
                  <div className={u.svcHead}>
                    <span className={u.icon}>{icons[i]}</span>
                    <span className={u.svcNo}>{v.no}</span>
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className={u.checks}>
                    {d.checks.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </article>
              </Reveal>
            </div>
          );
        })}
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>1回の訪問は、こんな感じ</h2></Reveal>
        <Reveal variant="up" delay={100}><p className={u.sub}>60分の訪問の例です（デモ用の例示）。</p></Reveal>
        <ol className={u.steps}>
          {steps.map((st, i) => (
            <li key={st.title}>
              <Reveal variant="zoom" delay={i * 120}>
                <div className={`${u.card} ${u.lift}`}>
                  <span className={u.stepNo}>{i + 1}</span>
                  <h3>{st.title}<span className={u.min}>{st.min}</span></h3>
                  <p>{st.text}</p>
                  <div className={u.bar} aria-hidden="true"><i style={{ animationDelay: `${i * -0.6}s` }} /></div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={u.section}>
        <Reveal variant="up"><h2 className={u.h2}>使える保険</h2></Reveal>
        <div className={u.pair}>
          <Reveal variant="left">
            <div className={`${u.card} ${u.lift}`}>
              <span className={u.icon}>✚</span>
              <h3>医療保険</h3>
              <p>主治医が必要と認めた方なら、年齢を問わず使えます。</p>
              <ul className={u.rows}>
                <li><b>対象</b>主治医が訪問看護を必要と認めた方</li>
                <li><b>回数</b>原則週3回まで（病状により毎日も可）</li>
                <li><b>窓口</b>主治医・病院の地域連携室・当ステーション</li>
              </ul>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className={`${u.card} ${u.darkCard} ${u.lift}`}>
              <span className={u.icon}>↻</span>
              <h3>介護保険</h3>
              <p>要支援・要介護の認定を受けている方が対象です。</p>
              <ul className={u.rows}>
                <li><b>対象</b>要支援・要介護の認定を受けている方</li>
                <li><b>回数</b>ケアプランに沿って組み立てます</li>
                <li><b>窓口</b>担当のケアマネジャー・当ステーション</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={u.section}>
        <div className={u.cta}>
          <Reveal variant="zoom">
            <div className={u.ctaMain}>
              <span className={u.ctaBlob} aria-hidden="true" />
              <h2>まずは気軽に、<br />お電話でご相談ください。</h2>
              <a href={`tel:${station.tel}`} className={u.tel}>{station.tel}</a>
              <p>{station.hours}</p>
            </div>
          </Reveal>
          <div className={u.ctaSide}>
            <Reveal variant="left" delay={120}>
              <Link href="/hp/nursing/b/#flow" className={`${u.ctaLink} ${u.lift}`}>ご利用の流れ<span>↗</span></Link>
            </Reveal>
            <Reveal variant="left" delay={220}>
              <Link href="/hp/nursing/b/about/" className={`${u.ctaLink} ${u.ctaLinkDark} ${u.lift}`}>ステーション案内<span>↗</span></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
