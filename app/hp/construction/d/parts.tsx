import s from "./d.module.css";

// ヒーローのタワークレーン：トロリーがジブの上を行き来し、吊った鋼材がゆっくり揺れる
export function Crane() {
  return (
    <svg className={s.crane} viewBox="0 0 260 180" aria-hidden="true">
      {/* マスト（トラス） */}
      <g className={s.craneMast}>
        <line x1="176" y1="30" x2="176" y2="180" />
        <line x1="192" y1="30" x2="192" y2="180" />
        <path d="M176 40 L192 56 L176 72 L192 88 L176 104 L192 120 L176 136 L192 152 L176 168" />
      </g>
      {/* ジブとカウンタージブ */}
      <g className={s.craneJib}>
        <line x1="10" y1="30" x2="250" y2="30" />
        <line x1="10" y1="40" x2="192" y2="40" />
        <path d="M10 40 L22 30 L34 40 L46 30 L58 40 L70 30 L82 40 L94 30 L106 40 L118 30 L130 40 L142 30 L154 40 L166 30 L176 40" />
        <path d="M184 30 L184 6 L10 30 M184 6 L250 30" className={s.craneTie} />
      </g>
      <rect x="214" y="30" width="30" height="16" className={s.craneWeight} />
      <rect x="168" y="40" width="32" height="18" className={s.craneCab} />
      <rect x="172" y="44" width="12" height="8" className={s.craneWindow} />
      <circle cx="184" cy="5" r="3" className={s.craneLamp} />
      {/* トロリー＋吊り荷 */}
      <g className={s.craneTrolley}>
        <rect x="56" y="38" width="16" height="6" className={s.craneCab} />
        <g className={s.craneHook}>
          <line x1="64" y1="44" x2="64" y2="104" className={s.craneCable} />
          <path d="M64 104 L48 116 M64 104 L80 116" className={s.craneCable} />
          <rect x="30" y="116" width="68" height="9" className={s.craneLoad} />
          <rect x="30" y="116" width="68" height="3" className={s.craneLoadTop} />
        </g>
      </g>
    </svg>
  );
}

// 「デモ用」の注記
export function DemoNote({ children }: { children: string }) {
  return <p className={s.note}>{children}</p>;
}
