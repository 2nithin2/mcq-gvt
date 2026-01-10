"use client";

import { useState } from "react";
import { generateQuizAction } from "../actions";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function AdminPage() {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleGenerate = async () => {
        if (!content) return;
        setLoading(true);
        try {
            // 1. Generate Questions via Server Action (Gemini)
            const questions = await generateQuizAction(content, "Medium");

            // 2. Save to Firebase (Client-side SDK)
            const docRef = await addDoc(collection(db, "quizzes"), {
                title: "Generated Quiz " + new Date().toLocaleDateString(),
                createdAt: new Date(),
                questions: questions, // Array of Question objects
                status: "ready"
            });

            alert("Quiz Created! ID: " + docRef.id);
            // router.push("/quiz/" + docRef.id); // Optional: go to quiz
        } catch (e) {
            console.error(e);
            alert("Error generating quiz");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container" style={{ paddingTop: "40px" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Admin: Create Quiz</h1>

            <div className="glass-panel" style={{ padding: "30px" }}>
                <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", marginBottom: "10px", color: "var(--text-secondary)" }}>
                        Paste Study Material (Text)
                    </label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Paste your notes or syllabus here..."
                        style={{
                            width: "100%",
                            height: "300px",
                            background: "rgba(0,0,0,0.3)",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                            padding: "20px",
                            color: "white",
                            fontSize: "1rem",
                            fontFamily: "inherit",
                            resize: "vertical"
                        }}
                    />
                </div>

                <button
                    className="btn-primary"
                    onClick={handleGenerate}
                    disabled={loading}
                    style={{ width: "100%", opacity: loading ? 0.7 : 1 }}
                >
                    {loading ? "Generating AI Quiz..." : "✨ Generate Questions"}
                </button>
            </div>
        </main>
    );
}
