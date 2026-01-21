import QuizInterface from "@/components/QuizInterface";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "var(--background)",
      paddingTop: "var(--header-height)"
    }}>
      <div className="container" style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 className="animate-fade-in" style={{
          fontSize: "3.5rem",
          marginBottom: "10px",
          background: "linear-gradient(to right, var(--primary), var(--accent))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Mastery Learning
        </h1>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>
          AI-Powered Assessment Engine
        </p>
      </div>

      <QuizInterface />
    </main>
  );
}

