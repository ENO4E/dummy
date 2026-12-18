import styles from "./DummyPhoto.module.css";
import { illustrationFor } from "./illustration";

export type Tone = "apricot" | "peach" | "rose" | "sand" | "mono" | "night" | "lemon";

// 写真の枠。今は仮のイラストを表示する(説明文 label から選ぶ)。実際の写真が用意できたら src を差し替える
export default function DummyPhoto({
  label,
  tone = "apricot",
  className = "",
  cool = false,
}: {
  label: string;
  tone?: Tone;
  className?: string;
  hideLabel?: boolean;
  /** 寒色系の案で使う色違いのイラストにする */
  cool?: boolean;
}) {
  return (
    <figure className={`${styles.photo} ${styles[tone]} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={illustrationFor(label, cool)} alt={label} className={styles.img} loading="lazy" />
    </figure>
  );
}
