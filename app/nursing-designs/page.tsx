import Link from "next/link";
import { concepts } from "./concepts";

// デザイン案の一覧。各案は同じ内容（架空の訪問看護ステーション）をデザインだけ変えて表示する
export default function Designs() {
  return (
    <main style={{ minHeight: "100vh", background: "#f6f6f4", color: "#1d1d1f", padding: "64px 20px" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <p style={{ margin: 0, letterSpacing: "0.2em", fontSize: "0.8rem", fontWeight: 700, color: "#888" }}>DESIGN PROPOSALS</p>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", margin: "8px 0 12px" }}>訪問看護HP　デザイン案（5案）</h1>
        <p style={{ color: "#666", margin: "0 0 40px", lineHeight: 1.9 }}>
          内容（事業内容・できること・スタッフ・ご利用の流れ・採用）は共通で、デザインだけを変えています。写真はすべてダミーです。
          <br />
          ベースの案は <Link href="/nursing/">/nursing/</Link>、採用ページは <Link href="/nursing/recruit/">/nursing/recruit/</Link> です。
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {concepts.map((c) => (
            <Link
              key={c.id}
              href={`/nursing-designs/${c.id}/`}
              style={{
                display: "block", background: "#fff", borderRadius: 20, padding: 28, textDecoration: "none",
                color: "inherit", border: "1px solid #e5e5e0", borderTop: `6px solid ${c.color}`,
              }}
            >
              <span style={{ fontSize: "2.4rem", fontWeight: 800, color: c.color }}>{c.id.toUpperCase()}</span>
              <h2 style={{ margin: "4px 0 4px", fontSize: "1.2rem" }}>
                {c.name}
                <span style={{ fontWeight: 400, color: "#888", fontSize: "0.9rem", marginLeft: 8 }}>{c.jp}</span>
              </h2>
              <p style={{ margin: "0 0 16px", color: "#666", fontSize: "0.92rem", lineHeight: 1.8 }}>{c.text}</p>
              <code style={{ fontSize: "0.82rem", color: c.color }}>/nursing-designs/{c.id}/ →</code>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
