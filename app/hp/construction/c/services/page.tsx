import type { Metadata } from "next";
import s from "../c.module.css";
import Shell, { H2, Hill, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import { flow, services } from "../../_shared/data";

export const metadata: Metadata = { title: "できること | C案 Stone & Forest | 株式会社テラス建設（デモ）" };

const svcOrder = ["03", "04", "01", "02"];
const svcList = svcOrder.map((no) => services.find((v) => v.no === no)!).filter(Boolean);
const svcLabel: Record<string, string> = { "03": "家づくり", "04": "住まいの手直し", "01": "まちの建物", "02": "まちの基盤" };
const svcPoints: Record<string, string[]> = {
  "03": ["地元の木を使った木造", "耐震等級3が標準", "構造見学会で中まで見られる"],
  "04": ["水回りは最短3日", "住みながらの工事", "耐震診断から補強まで"],
  "01": ["保育園や店舗の木造化", "事務所・集合住宅", "設計から点検まで一貫"],
  "02": ["生活道路の改良", "上下水道の工事", "災害時の応急対応"],
};

const kodawari = [
  { icon: "木", title: "構造", text: "柱や梁の太さを計算で確かめ、耐震等級3を標準にしています。金物の位置まで写真で記録します。" },
  { icon: "温", title: "断熱", text: "壁・天井・床をすき間なく包み、夏は涼しく冬は暖かい家に。気密測定も全棟で行います。" },
  { icon: "森", title: "素材", text: "床や建具には近くの森の木を。年月とともに色が深まり、手入れするほど味わいが出ます。" },
];

const menu = ["キッチン", "お風呂", "トイレ", "洗面所", "外壁の塗りかえ", "屋根", "床の張りかえ", "窓・断熱", "耐震補強", "バリアフリー", "間取りの変更", "お店の改装"];

const checkups = [
  { when: "1年", text: "建具の調整・クロスのすき間など、住みはじめの小さな気になる点を直します。" },
  { when: "5年", text: "外壁・屋根・水回りを点検。必要なら早めの手入れをご提案します。" },
  { when: "10年", text: "構造・防水・設備をくまなく確認。これからの暮らしの相談にものります。" },
];

export default function CServices() {
  return (
    <Shell current="services">
      <SubHero
        en="WHAT WE DO"
        title="テラス建設にできること"
        crumb="できること"
        lead="注文住宅・リフォームから、まちの建物・道路まで。48年続けてきた手しごとを、4つの仕事でご紹介します。"
        img="frame"
      />

      <section className={`${s.band} ${s.kinari}`}>
        <div className={s.inner}>
          <div className={s.svcDetail}>
            {svcList.map((v, i) => (
              <article key={v.no} id={`svc-${v.no}`} className={s.svcRow}>
                <Reveal variant={i % 2 ? "right" : "left"} className={s.svcRowArt}>
                  <Illust src={`construction/${v.img}`} alt={v.title} className={s.svcRowPhoto} />
                  <span className={s.svcRowNum}>{i + 1}</span>
                </Reveal>
                <Reveal variant="up" delay={150}>
                  <p className={s.svcTag}>{svcLabel[v.no]}</p>
                  <h3 className={s.svcRowTitle}>{v.title}</h3>
                  <p className={s.svcRowText}>{v.text}</p>
                  <ul className={s.points}>
                    {svcPoints[v.no].map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Hill fill="#e5e9ec" top />

      <section className={s.section}>
        <H2 en="OUR CRAFT" title="家づくりの3つのこだわり" />
        <div className={s.kodawari}>
          {kodawari.map((k, i) => (
            <Reveal key={k.title} variant="up" delay={i * 150}>
              <div className={s.kCard}>
                <span className={s.kIcon} aria-hidden="true">{k.icon}</span>
                <h3>{k.title}</h3>
                <p>{k.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${s.band} ${s.woodBand}`}>
        <div className={s.inner}>
          <div className={s.event}>
            <Reveal variant="zoom" className={s.eventArtWrap}>
              <Illust src="construction/frame" alt="構造見学会の様子（仮のイラスト）" className={s.eventArt} />
            </Reveal>
            <Reveal variant="right">
              <h2 className={`${s.h2} ${s.h2Left} ${s.h2Light}`}>
                <small>OPEN HOUSE</small>
                毎月ひらく、構造見学会
              </h2>
              <p className={s.eventText}>
                壁や天井でふさがる前の家を見ていただく見学会です。柱や金物、断熱材の入り方まで、大工さんと現場監督がご案内します。予約制・少人数なので、ゆっくりご覧いただけます。
              </p>
              <ul className={s.eventInfo}>
                <li><span>日時</span>毎月第2・第4土曜 10:00〜16:00（デモ用の例）</li>
                <li><span>場所</span>サンプル区内の建築中の現場</li>
                <li><span>ご予約</span>お電話で前日まで</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <H2 en="RENOVATION MENU" title="リフォームでできること" />
        <ul className={s.menu}>
          {menu.map((m, i) => (
            <li key={m} style={{ animationDelay: `${(i % 6) * -0.6}s` }}>{m}</li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <H2 en="AFTER SUPPORT" title="建てたあとも、ずっと" />
        <div className={s.checkups}>
          {checkups.map((c, i) => (
            <Reveal key={c.when} variant="zoom" delay={i * 200}>
              <div className={s.checkup}>
                <span className={s.checkWhen}>{c.when}<small>点検</small></span>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <H2 en="FLOW" title="家づくりの流れ" />
        <ol className={s.flow}>
          {flow.map((f, i) => (
            <li key={f.step} className={s.flowItem}>
              {i < flow.length - 1 && (
                <Reveal variant="clip" delay={i * 350 + 250} className={s.flowLine}>
                  <span />
                </Reveal>
              )}
              <Reveal variant="zoom" delay={i * 350}>
                <span className={s.flowNum}>{Number(f.step)}</span>
              </Reveal>
              <Reveal variant="up" delay={i * 350 + 120}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
