import type { Metadata } from "next";
import s from "../b.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import { Heading, PageHero, roman } from "../parts";
import { office } from "../../_shared/data";

export const metadata: Metadata = { title: "よくあるご質問 | B案 Navy Prestige | ソラノ会計事務所（デモ）" };

// 架空のよくある質問
const faqs = [
  {
    group: "ご相談について",
    items: [
      { q: "初回の相談に費用はかかりますか。", a: "初回のご相談は無料です。お見積りを書面でご提示し、ご納得いただいてからのご契約となります。" },
      { q: "事務所へ伺わなくても相談できますか。", a: "オンラインでの面談も承っております。資料のやり取りもオンラインで完結いたします。" },
      { q: "家族と一緒に相談してもよいですか。", a: "もちろんです。相続のご相談では、ご家族おそろいでお越しになる方も多くいらっしゃいます。" },
    ],
  },
  {
    group: "ご契約について",
    items: [
      { q: "今の税理士からの切り替えはできますか。", a: "決算の区切りに合わせて切り替える方が多く、前任の先生からの引き継ぎも丁寧に進めます。" },
      { q: "顧問料のほかに費用はかかりますか。", a: "決算申告料などは別途となります。追加の費用が生じる場合は、必ず事前にご説明いたします。" },
      { q: "途中で解約することはできますか。", a: "所定の期間を置いてご解約いただけます。詳しくはご契約時の書面でご案内いたします。" },
    ],
  },
];

// 架空のご相談事例
const cases = [
  { tag: "相続・事業承継", title: "三代目への株式の引き継ぎ", text: "自社株の評価と納税資金の見通しを立て、五年をかけて計画的に承継を進めた事例。" },
  { tag: "税務顧問", title: "月次の数字で、早めの判断を", text: "試算表を毎月お届けし、設備投資の時期と資金繰りを経営会議でご一緒に検討した事例。" },
  { tag: "会社設立", title: "個人事業からの法人化", text: "税負担の比較から設立の時期を定め、創業融資の事業計画づくりまでお手伝いした事例。" },
];

const bring = ["直近の決算書・申告書（三期分）", "総勘定元帳または会計データ", "ご相談の内容のメモ", "相続の場合は財産の一覧（分かる範囲で）"];

export default function Faq() {
  return (
    <>
      <PageHero
        en="Questions"
        title="よくあるご質問"
        crumb="よくあるご質問・ご相談事例"
        lead="ご相談の前にお寄せいただくことの多いご質問と、これまでのご相談事例をご紹介いたします。"
      />

      {faqs.map((g, gi) => (
        <section key={g.group} className={gi === 0 ? s.section : s.sectionTight}>
          {gi === 0 && <Heading en="Frequently Asked" ja="よくあるご質問" />}
          <h3 className={s.faqGroup}>
            <span>{roman[gi]}</span>
            {g.group}
          </h3>
          <div className={s.faq}>
            {g.items.map((f, i) => (
              <Reveal key={f.q} variant="fade" delay={i * 120}>
                <details className={s.faqItem}>
                  <summary>
                    <span className={s.faqQ} aria-hidden="true">Q</span>
                    {f.q}
                  </summary>
                  <p>
                    <span className={s.faqA} aria-hidden="true">A</span>
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <section className={s.dark}>
        <div className={s.darkSolo}>
          <Heading en="Case Studies" ja="ご相談事例" />
          <div className={s.clientGrid}>
            {cases.map((c, i) => (
              <Reveal key={c.title} variant="up" delay={i * 150}>
                <div className={s.clientCard}>
                  <p className={s.clientEn}>Case {roman[i]}</p>
                  <span className={s.caseTag}>{c.tag}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className={s.darkNote}>※ 事例はデモ用の架空のものです。</p>
        </div>
      </section>

      <section className={s.office}>
        <Reveal variant="clip" className={s.officeArt}>
          <Illust src="accounting/desk" alt="書類をそろえる様子" className={s.officeImg} />
        </Reveal>
        <Reveal variant="fade" className={s.officeText}>
          <p className={s.en}>Preparation</p>
          <h2 className={s.officeTitle}>ご相談の際にお持ちいただくもの</h2>
          <ul className={s.bring}>
            {bring.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p>ご用意が難しいものがあっても構いません。お電話（{office.tel}）でお気軽にお尋ねください。</p>
        </Reveal>
      </section>
    </>
  );
}
