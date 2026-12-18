import styles from "./nursing.module.css";

// 写真の差し替え用ダミー。実際の写真が用意できたら <img> に置き換える
export default function Photo({
  label,
  tone = "apricot",
  className = "",
}: {
  label: string;
  tone?: "apricot" | "peach" | "rose" | "sand";
  className?: string;
}) {
  return (
    <figure className={`${styles.photo} ${styles[tone]} ${className}`} role="img" aria-label={`ダミー写真：${label}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.photoIcon}>
        <rect x="3" y="6" width="18" height="14" rx="3" />
        <circle cx="12" cy="13" r="3.5" />
        <path d="M8.5 6l1.5-2.5h4L15.5 6" />
      </svg>
      <figcaption>{label}</figcaption>
      <span className={styles.photoTag}>DUMMY PHOTO</span>
    </figure>
  );
}
