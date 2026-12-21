import type { Metadata } from "next";
import s from "../j.module.css";
import u from "../sub.module.css";
import Reveal from "../../../_shared/Reveal";
import Tilt from "../Tilt";
import { Cta, Icon, NextPage, PageHead, Photo, SecHead } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "サービス | J案 Aurora Glass" };

// サービスごとの詳しい内容（デモ用の文言）
const details = [
  { img: "scene-visit", pos: "50% 40%", items: ["血圧・脈拍・呼吸・体温の確認", "点滴・在宅酸素・カテーテルの管理", "褥瘡（床ずれ）の予防と処置", "お薬の整理と飲み忘れの対策"] },
  { img: "scene-rehab", pos: "50% 45%", items: ["歩行・立ち上がりの練習", "トイレ・入浴など生活動作の練習", "福祉用具・住宅改修のアドバイス", "ご家族への介助方法のお伝え"] },
  { img: "scene-consult", pos: "50% 40%", items: ["痛みや息苦しさを和らげるケア", "ご本人・ご家族の意思決定の支え", "24時間の電話相談と緊急訪問", "お看取り後のご家族のケア"] },
  { img: "client-grandpa", pos: "50% 26%", items: ["医療的ケア児の在宅生活の支え", "こころの不調がある方への訪問", "服薬・生活リズムの相談", "学校・相談支援事業所との連携"] },
];

const needs = [
  { icon: "home", title: "退院後の生活が不安", text: "退院前のカンファレンスから参加し、家に戻る準備を一緒に進めます。" },
  { icon: "clock", title: "夜間や休日が心配", text: "24時間つながる電話と、必要なときの緊急訪問で支えます。" },
  { icon: "rehab", title: "歩く力を取り戻したい", text: "理学療法士が、ご自宅の段差や動線に合わせて練習します。" },
  { icon: "heart", title: "家で最期を迎えたい", text: "ご本人の想いを大切に、痛みを和らげるケアを行います。" },
  { icon: "child", title: "子どもの医療的ケア", text: "吸引・経管栄養など、ご家族の負担を一緒に分け合います。" },
  { icon: "team", title: "介護する家族が疲れている", text: "ご家族の体調や気持ちにも目を向け、相談にのります。" },
] as const;

const tags = ["点滴管理", "在宅酸素", "人工呼吸器", "胃ろう・経管栄養", "膀胱留置カテーテル", "ストーマケア", "褥瘡処置", "インスリン注射", "痰の吸引", "疼痛コントロール", "服薬管理", "排便コントロール", "嚥下訓練", "認知症ケア"];

export default function ServicesPage() {
  return (
    <>
      <PageHead
        no="01"
        en="Services"
        jp="サービス"
        lead="医療的ケア・リハビリ・ターミナルケア・小児と精神科。4つの領域を、看護師と療法士のチームで担当します。"
        img="staff-nurse2"
        imgAlt="聴診器を持つ訪問看護師"
        pos="50% 22%"
      />

      {/* 4つのサービスの詳細 */}
      <section className={s.section}>
        <SecHead en="What we do" jp="4つのケア" />
        <div className={u.detailList}>
          {services.map((sv, i) => (
            <article key={sv.no} className={`${u.detail} ${i % 2 ? u.detailRev : ""}`}>
              <Reveal variant={i % 2 ? "right" : "left"}>
                <Photo src={details[i].img} alt={sv.title} pos={details[i].pos} className={u.detailPhoto} />
              </Reveal>
              <Reveal variant="up" delay={150}>
                <Tilt className={`${s.glassCard} ${u.detailCard}`} max={5}>
                  <span className={u.bigNo} aria-hidden="true">{sv.no}</span>
                  <h3 className={u.cardTitle}>{sv.title}</h3>
                  <p className={u.muted}>{sv.text}</p>
                  <ul className={u.checks}>
                    {details[i].items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </Tilt>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* こんな方へ */}
      <section className={s.section}>
        <SecHead en="For you" jp="こんなときに、ご相談ください。" center />
        <div className={u.grid3}>
          {needs.map((n, i) => (
            <Reveal key={n.title} variant="up" delay={(i % 3) * 110}>
              <Tilt className={`${s.glassCard} ${u.needCard}`}>
                <Icon name={n.icon} />
                <h3 className={u.cardTitle}>{n.title}</h3>
                <p className={u.muted}>{n.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 対応できる処置 */}
      <section className={s.section}>
        <SecHead en="Medical care" jp="対応できる主な医療処置" lead="主治医の指示書にもとづいて行います。ここにない処置もご相談ください。" />
        <ul className={u.tagCloud}>
          {tags.map((t, i) => (
            <li key={t} style={{ animationDelay: `${(i % 5) * -1.2}s` }}>
              <Reveal variant="zoom" delay={i * 50}>
                <span className={u.tag}>{t}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 保険 */}
      <section className={s.section}>
        <SecHead en="Insurance" jp="使える保険" lead="介護保険・医療保険のどちらでもご利用いただけます。どちらになるかは、病名や要介護認定の有無で決まります。" />
        <div className={u.grid2}>
          {[
            { en: "Long-term care insurance", jp: "介護保険で利用する", items: ["要支援・要介護の認定を受けている方", "ケアプランに訪問看護を組み込みます", "まずは担当のケアマネジャーにご相談ください"] },
            { en: "Medical insurance", jp: "医療保険で利用する", items: ["厚生労働大臣が定める疾病等の方", "退院直後や病状が悪化したときの特別指示", "40歳未満の方・要介護認定のない方"] },
          ].map((c, i) => (
            <Reveal key={c.jp} variant={i ? "right" : "left"}>
              <Tilt className={`${s.glassCard} ${u.insCard}`} max={5}>
                <p className={s.eyebrow}><i aria-hidden="true" />{c.en}</p>
                <h3 className={u.cardTitle}>{c.jp}</h3>
                <ul className={u.checks}>
                  {c.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <p className={s.note}>※ご利用料金は保険の種類・負担割合により異なります。くわしくはお問い合わせください。</p>
      </section>

      <NextPage current="/hp/nursing/j/services/" />
      <Cta title={<>どのケアが合うか、<br />一緒に考えます。</>} text="ご本人の状態やご家族のご事情をうかがい、必要なサービスをご提案します。" />
    </>
  );
}
