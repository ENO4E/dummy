import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHero, SecHead, kanji } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "相続・事業承継 | D案 Wa Modern | ソラノ会計事務所（デモ）" };

const obi = ["相続税の申告", "生前贈与", "遺言書の作成支援", "土地の評価", "自社株の評価", "事業承継税制", "二次相続の試算"];

// 相続が始まってからの期限（一般的な目安）
const deadlines = [
  { when: "七日以内", title: "死亡届の提出", text: "市区町村へ。葬儀社が代行することも多い手続きです。" },
  { when: "三か月以内", title: "相続放棄・限定承認", text: "借入金などが多い場合は、家庭裁判所への申述を検討します。" },
  { when: "四か月以内", title: "準確定申告", text: "亡くなった方のその年の所得について、所得税の申告を行います。" },
  { when: "十か月以内", title: "相続税の申告・納付", text: "財産の評価、遺産分割、申告書の作成まで。当事務所がまとめて承ります。" },
];

const measures = [
  { title: "暦年贈与の計画", text: "毎年の贈与を計画的に。贈与契約書の作り方からお手伝いします。" },
  { title: "相続時精算課税", text: "まとまった財産を早めに渡したいときの選択肢。暦年贈与との比較をご提示します。" },
  { title: "遺言書の作成支援", text: "財産目録づくりと、税負担を踏まえた分け方の検討。専門家と連携して進めます。" },
  { title: "生命保険の活用", text: "非課税枠や納税資金の準備として。現在のご契約の見直しも行います。" },
  { title: "不動産の評価見直し", text: "土地の形状や利用状況を現地で確認し、適正な評価額を算定します。" },
  { title: "二次相続の試算", text: "配偶者の次の相続まで見据えて、ご家族全体の税負担を比べます。" },
];

const succession = [
  { kanji: "知", title: "現状を知る", text: "自社株の評価、会社の財務、後継者候補の状況を整理し、課題を一覧にします。" },
  { kanji: "計", title: "計画を立てる", text: "いつ・誰に・どの方法で引き継ぐか。贈与・譲渡・事業承継税制を比べ、承継計画書にまとめます。" },
  { kanji: "継", title: "実行し、見守る", text: "株式の移転、役員の交代、金融機関への説明まで。承継後の数年間も顧問として伴走します。" },
];

const fees = [
  { plan: "相続税の申告", price: "遺産総額の0.8%〜", note: "最低報酬 30万円。土地の評価が多い場合は加算があります" },
  { plan: "相続税の簡易試算", price: "5万円〜", note: "申告をご依頼いただいた場合は報酬に充当します" },
  { plan: "生前対策のご提案", price: "10万円〜", note: "財産目録の作成と対策案の報告書を含みます" },
  { plan: "事業承継の計画づくり", price: "30万円〜", note: "自社株評価・承継計画書の作成を含みます" },
];

const faq = [
  { q: "相続税がかかるか分からないのですが、相談できますか。", a: "はい。基礎控除の範囲内かどうかの確認だけでも承ります。初回の面談は無料です。" },
  { q: "家族が遠方に住んでいます。", a: "オンライン面談と郵送で進められます。ご家族それぞれと個別にお話しすることも可能です。" },
  { q: "申告期限が迫っています。", a: "まずはお電話ください。期限までの段取りをその場でご説明します。" },
];

export default function Inheritance() {
  return (
    <>
      <PageHero
        title="相続と事業承継"
        en="Inheritance & Succession"
        kicker="相続・事業承継のご案内"
        crumb="相続・事業承継"
        lead={`${services[3].summary}ご家族の事情をうかがい、揉めずに・損なく引き継ぐための道筋を一緒に考えます。`}
      />

      <div className={s.obi} aria-hidden="true">
        <div className={s.obiTrack}>
          {[...obi, ...obi].map((w, i) => (
            <span key={i}>
              {w}
              <i>◆</i>
            </span>
          ))}
        </div>
      </div>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="相続の期限" en="Deadlines" />
          <div>
            <Reveal variant="fade">
              <p className={s.philoBig}>相続には、守るべき期限があります。</p>
            </Reveal>
            <InView className={s.timeline} onClass={s.on}>
              <svg className={s.timelineLine} viewBox="0 0 20 1000" preserveAspectRatio="none" aria-hidden="true">
                <path d="M10 0 C 2 120 18 220 10 340 S 2 580 10 700 S 18 900 10 1000" />
              </svg>
              <ol>
                {deadlines.map((d, i) => (
                  <li key={d.title} style={{ animationDelay: `${300 + i * 260}ms` }}>
                    <span className={s.tlWhen}>{d.when}</span>
                    <div>
                      <h3>{d.title}</h3>
                      <p>{d.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </InView>
            <p className={s.small}>※期限は一般的な目安です。個別の事情により異なりますので、詳しくはご相談ください。</p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="生前にできること" en="Planning" />
          <div className={s.svc}>
            {measures.map((m, i) => (
              <Reveal key={m.title} variant="up" delay={i * 90}>
                <article className={s.svcCard}>
                  <span className={s.svcNum}>{kanji[i]}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <span className={s.svcCorner} aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sumiBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="事業承継の進め方" en="Succession" />
          <div className={s.steps3}>
            {succession.map((v, i) => (
              <Reveal key={v.title} variant="up" delay={i * 180}>
                <article className={s.pairCard}>
                  <span className={s.pairKanji}>{v.kanji}</span>
                  <p className={s.stepNo}>其の{kanji[i]}</p>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="報酬の目安" en="Fees" />
          <div className={s.feeWrap}>
            <div className={s.menu}>
              {fees.map((p, i) => (
                <Reveal key={p.plan} variant="up" delay={i * 120}>
                  <div className={s.menuRow}>
                    <span className={s.menuPlan}>{p.plan}</span>
                    <span className={s.menuDots} aria-hidden="true" />
                    <span className={s.menuPrice}>{p.price}</span>
                    <span className={s.menuNote}>{p.note}</span>
                  </div>
                </Reveal>
              ))}
              <p className={s.small}>※金額はデモ用の例示です。財産の内容をうかがい、事前に書面でお見積りいたします。</p>
            </div>
            <Reveal variant="clip" delay={200}>
              <Illust src="accounting/seminar" alt="相続セミナーの様子（仮のイラスト）" className={s.feeImg} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="よくあるご質問" en="Q & A" />
          <div className={s.faq}>
            {faq.map((f, i) => (
              <Reveal key={f.q} variant="fade" delay={i * 120}>
                <details className={s.faqItem}>
                  <summary>
                    <span className={s.faqQ} aria-hidden="true">問</span>
                    {f.q}
                  </summary>
                  <p>
                    <span className={s.faqA} aria-hidden="true">答</span>
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
            <Link href="/hp/accounting/d/about/" className={s.moreLink}>
              事務所のご案内・アクセス
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
