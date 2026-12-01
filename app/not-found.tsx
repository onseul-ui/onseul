import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container" style={{ padding: "120px var(--gutter) 40px" }}>
      <p className="tag">404</p>
      <h1 style={{ fontSize: "clamp(28px,4vw,40px)", marginTop: 16, letterSpacing: "-0.02em" }}>
        페이지를 찾을 수 없습니다
      </h1>
      <p style={{ color: "var(--ink-3)", marginTop: 8 }}>주소가 바뀌었거나 삭제된 페이지입니다.</p>
      <div style={{ display: "flex", gap: 10, marginTop: 28, flexWrap: "wrap" }}>
        <Link href="/" className="btn">메인으로</Link>
        <Link href="/#work" className="btn btn--ghost">프로젝트 보기</Link>
      </div>
    </section>
  );
}
