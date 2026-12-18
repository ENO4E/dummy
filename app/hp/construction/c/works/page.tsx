import type { Metadata } from "next";
import s from "../c.module.css";
import Shell, { H2, Hill, SubHero } from "../Shell";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Illust from "../../../_shared/Illust";
import { stats, works } from "../../_shared/data";

export const metadata: Metadata = { title: "施工例・お客様の声 | C案 Stone & Forest | 株式会社テラス建設（デモ）" };

const homeWorks = [...works].sort((a, b) => Number(["住宅", "リフォーム"].includes(b.cat)) - Number(["住宅", "リフォーム"].includes(a.cat)));
const notes: Record<string, string> = {
  住宅: "吹き抜けのリビングに、近くの森の杉をたっぷり使いました。",
  リフォーム: "住みながら、共用部を少しずつ新しくしていきました。",
  建築: "子どもたちの声が響く、木のぬくもりのある建物です。",
  土木: "毎日の通学路を、安心して歩ける道に整えました。",
};

const voices = [
  { name: "M様ご家族（架空）", tag: "注文住宅", text: "構造見学会で柱や金物を自分の目で見られたのが決め手でした。住んで2年、冬の朝もあたたかいです。" },
  { name: "K様（架空）", tag: "キッチン・浴室", text: "住みながらの工事でしたが、毎日きれいに片付けてくださって、ほとんど不便を感じませんでした。" },
  { name: "保育園の園長先生（架空）", tag: "木造平屋", text: "木の香りがする園舎になって、子どもたちが裸足で走り回っています。点検にもすぐ来てくれます。" },
];

const numbers = [
  { value: stats[1].value, unit: "件", label: "これまでの施工" },
  { value: 98, unit: "%", label: "またお願いしたい（アンケート・架空）" },
  { value: 120, unit: "回", label: "これまでの構造見学会" },
];

export default function CWorks() {
  return (
    <Shell current="works">
      <SubHero
        en="WORKS & VOICES"
        title="施工例とお客様の声"
        crumb="施工例・お客様の声"
        lead="これまでに建てた家、手直しした住まい、まちの建物。住んでいる方の声といっしょにご紹介します。"
        img="house"
      />

      <section className={`${s.band} ${s.kinari}`}>
        <div className={s.inner}>
          <H2 en="PICK UP" title="今月のおすすめ施工例" />
          <div className={s.pick}>
            <Reveal variant="zoom" className={s.pickArtWrap}>
              <Illust src={`construction/${homeWorks[0].img}`} alt={homeWorks[0].title} className={s.pickArt} />
            </Reveal>
            <Reveal variant="right" delay={150}>
              <span className={s.workCat}>{homeWorks[0].cat}</span>
              <h3 className={s.pickTitle}>{homeWorks[0].title}</h3>
              <p className={s.svcRowText}>
                「子どもが走り回れる、明るい家に」というご要望から、南側に大きな窓と吹き抜けを設けました。床と天井には近くの森の杉、壁は調湿する塗り壁。家族が自然と集まるリビングになりました（架空の事例）。
              </p>
              <ul className={s.points}>
                <li>木造2階建て・延床 約120㎡</li>
                <li>耐震等級3・長期優良住宅</li>
                <li>工期 約5か月</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
      <Hill fill="#e5e9ec" top />

      <section className={s.section}>
        <H2 en="GALLERY" title="施工例いろいろ" />
        <div className={s.works}>
          {homeWorks.map((w, i) => (
            <Reveal key={w.title} variant="up" delay={(i % 3) * 120}>
              <article className={s.work}>
                <Illust src={`construction/${w.img}`} alt={w.title} className={s.workPhoto} />
                <span className={s.workStamp} aria-hidden="true">{w.year}</span>
                <div className={s.workBody}>
                  <span className={s.workCat}>{w.cat}</span>
                  <h3>{w.title}</h3>
                  <p className={s.workNote}>{notes[w.cat]}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <H2 en="BEFORE / AFTER" title="リフォームの前と後" />
        <Reveal variant="zoom">
          <div className={s.ba}>
            <Illust src="construction/renovation" alt="リフォーム前（仮のイラスト）" className={s.baPhoto} />
            <div className={s.baAfter}>
              <Illust src="construction/house" alt="リフォーム後（仮のイラスト）" className={s.baPhoto} />
            </div>
            <span className={s.baHandle} aria-hidden="true" />
            <span className={`${s.baLabel} ${s.baL}`}>BEFORE</span>
            <span className={`${s.baLabel} ${s.baR}`}>AFTER</span>
          </div>
          <p className={s.baNote}>※マウスを乗せると「後」の写真に切りかわります（写真は仮のイラスト）</p>
        </Reveal>
      </section>

      <section className={`${s.band} ${s.woodBand}`}>
        <div className={s.inner}>
          <H2 en="VOICES" title="住んでいる方の声" light />
          <div className={s.voices}>
            {voices.map((v, i) => (
              <Reveal key={v.name} variant="up" delay={i * 150}>
                <figure className={s.voice}>
                  <blockquote>{v.text}</blockquote>
                  <figcaption>
                    <span className={s.voiceFace} aria-hidden="true">{["家", "台", "園"][i]}</span>
                    <span>
                      <small>{v.tag}</small>
                      {v.name}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.stats} ${s.stats3}`}>
          {numbers.map((v, i) => (
            <Reveal key={v.label} variant="zoom" delay={i * 120}>
              <div className={s.stat}>
                <p className={s.statNum}>
                  <CountUp to={v.value} />
                  <small>{v.unit}</small>
                </p>
                <p className={s.statLabel}>{v.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </Shell>
  );
}
