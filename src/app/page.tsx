import Link from "next/link";

export default function Home() {
  return (
    <main className="container" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center"
    }}>
      <h1 className="animate-fade-in" style={{ fontSize: "4rem", marginBottom: "20px", background: "linear-gradient(to right, var(--primary), var(--accent))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        Mastery Learning
      </h1>
      <p style={{ fontSize: "1.5rem", color: "var(--text-secondary)", marginBottom: "50px", maxWidth: "600px" }}>
        Outcome-driven assessments that adapt to your knowledge gaps.
        Testing is not the end. Correction is the learning.
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/admin">
          <button className="btn-primary" style={{ fontSize: "1.2rem", padding: "15px 40px" }}>
            Teacher Admin
          </button>
        </Link>
        {/* In updates, we can add a Student Dashboard link */}
      </div>
    </main>
  );
}
