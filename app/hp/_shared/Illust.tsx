import s from "./Illust.module.css";

// 写真の枠。今は仮のイラスト(public/images/{業種}/{名前}.svg)を表示する。大きさは className で指定する
export default function Illust({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`${s.fig} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${src}.svg`} alt={alt} loading="lazy" />
    </figure>
  );
}
