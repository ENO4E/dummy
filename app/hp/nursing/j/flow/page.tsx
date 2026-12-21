import type { Metadata } from "next";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import Tilt from "../Tilt";
import { Cta, Icon, NextPage, PageHead, Photo, SecHead } from "../parts";
import { flow } from "../../_shared/data";

export const metadata: Metadata = { title: "ご利用の流れ | J案 Aurora Glass" };

const stepMore = [
  "「まだ使うか決めていない」段階でも大丈夫です。お話をうかがい、使える制度をご案内します。",
  "看護師がご自宅に伺い、体の状態・お住まいの様子・ご家族の想いをお聞きします（30〜60分）。",
  "主治医に「訪問看護指示書」をご依頼します。病院とのやりとりは私たちが行います。",
  "訪問の曜日・時間を決めて開始。毎月の報告書で、主治医・ケアマネジャーと状態を共有します。",
];

const prepare = [
  { icon: "doc", title: "保険証・介護保険証", text: "医療保険・介護保険の被保険者証をご用意ください。" },
  { icon: "care", title: "お薬手帳", text: "今飲んでいるお薬を確認し、管理の方法を考えます。" },
  { icon: "chat", title: "困っていること", text: "メモでかまいません。小さなことでもお聞かせください。" },
] as const;

const faqs = [
  { q: "主治医がいなくても利用できますか？", a: "訪問看護には主治医の指示書が必要です。かかりつけ医がいない場合は、訪問診療をしている医療機関をご紹介します。" },
  { q: "1回の訪問は何分くらいですか？", a: "30分・60分・90分が目安です。ご本人の状態と保険の種類に合わせて決めます。" },
  { q: "家族が不在でも訪問できますか？", a: "はい。鍵の受け渡し方法や連絡のルールを事前に決めておけば、おひとりの時間でも訪問できます。" },
  { q: "夜中に具合が悪くなったら？", a: "24時間つながる電話で看護師が対応し、必要なときはご自宅に伺います（24時間対応体制の契約が必要です）。" },
  { q: "途中でやめたり、回数を変えたりできますか？", a: "できます。状態に合わせて、いつでも計画を見直します。" },
];

export default function FlowPage() {
  return (
    <>
      <PageHead
        no="04"
        en="Flow"
        jp="ご利用の流れ・よくある質問"
        lead="ご相談から訪問開始まで、早ければ3日。むずかしい手続きは、私たちが間に入って進めます。"
        img="scene-consult"
        imgAlt="ご家族と相談する看護師"
        pos="45% 40%"
      />

      {/* ステップ */}
      <section className={s.section}>
        <SecHead en="4 steps" jp="訪問開始までの4ステップ" />
        <div className={u.stepsWrap}>
        <span className={u.stepsLine} aria-hidden="true" />
        <ol className={u.steps}>
          {flow.map((f, i) => (
            <li key={f.step} className={u.step}>
              <Reveal variant="zoom" delay={i * 120}>
                <span className={u.stepNode}>{i + 1}</span>
              </Reveal>
              <Reveal variant="up" delay={i * 120 + 80}>
                <Tilt className={`${s.glassCard} ${u.stepCard}`} max={5}>
                  <span className={u.stepLabel}>{f.step}</span>
                  <h3 className={u.cardTitle}>{f.title}</h3>
                  <p className={u.muted}>{f.text}</p>
                  <p className={u.stepMore}>{stepMore[i]}</p>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {/* 準備 */}
      <section className={s.section}>
        <SecHead en="Prepare" jp="面談の日にご用意いただくもの" center />
        <div className={u.grid3}>
          {prepare.map((p, i) => (
            <Reveal key={p.title} variant="up" delay={i * 120}>
              <Tilt className={`${s.glassCard} ${u.needCard}`}>
                <Icon name={p.icon} />
                <h3 className={u.cardTitle}>{p.title}</h3>
                <p className={u.muted}>{p.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 24時間体制 */}
      <section className={s.section}>
        <div className={u.split}>
          <Reveal variant="left">
            <Photo src="scene-visit" alt="夜間に訪問する看護師" pos="50% 40%" className={u.splitPhoto} />
          </Reveal>
          <Reveal variant="up" delay={150}>
            <div>
              <p className={s.eyebrow}><i aria-hidden="true" />24h support</p>
              <h2 className={u.splitTitle}>夜も、休日も、<br /><span className={s.auroraText}>電話一本</span>で。</h2>
              <ul className={u.nightList}>
                <li><b>22:00</b>「熱が下がらない」— 看護師が電話で状態を確認し、解熱の方法をお伝え</li>
                <li><b>02:30</b>「呼吸が苦しそう」— 当番の看護師がご自宅へ。主治医に報告</li>
                <li><b>08:30</b>朝のミーティングで共有し、日中の担当者が引き継ぎ</li>
              </ul>
              <p className={s.note}>※対応の例です（デモ用）。</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={s.section}>
        <SecHead en="FAQ" jp="よくある質問" />
        <div className={u.faq}>
          {faqs.map((f, i) => (
            <Reveal key={f.q} variant="up" delay={i * 80}>
              <details className={u.faqItem}>
                <summary>
                  <span className={u.faqQ}>Q</span>
                  {f.q}
                  <i className={u.faqPlus} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <NextPage current="/hp/nursing/j/flow/" />
      <Cta title={<>手続きのことも、<br />まとめてご相談ください。</>} text="指示書の手配、ケアマネジャーとの調整まで、ステーションが間に入って進めます。" />
    </>
  );
}
