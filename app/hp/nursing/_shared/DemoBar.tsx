import Link from "next/link";

// 全デザイン案の最上部に出す、デモである旨と案の切り替え
const ids = ["a", "b", "c", "d", "e", "f"] as const;

export default function DemoBar({ current }: { current?: (typeof ids)[number] }) {
  return (
    <div
      style={{
        background: "#2a1d17", color: "#fff", fontSize: "0.78rem", padding: "6px 12px",
        display: "flex", gap: 12, justifyContent: "center", alignItems: "center", flexWrap: "wrap",
        position: "relative", zIndex: 50,
      }}
    >
      <span>営業デモ用の架空の事業所サイト（画像は仮のイラスト）</span>
      <span style={{ display: "flex", gap: 6 }}>
        <Link href="/hp/nursing/" style={{ color: "#bbb" }}>案の一覧</Link>
        {ids.map((id) => (
          <Link
            key={id}
            href={`/hp/nursing/${id}/`}
            style={{
              color: id === current ? "#111" : "#fff", background: id === current ? "#fff" : "transparent",
              border: "1px solid #555", borderRadius: 999, padding: "0 8px", textDecoration: "none",
            }}
          >
            {id.toUpperCase()}
          </Link>
        ))}
      </span>
    </div>
  );
}
