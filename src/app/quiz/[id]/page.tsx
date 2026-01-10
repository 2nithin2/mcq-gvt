"use client";

import { useEffect, useState, use } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import QuestionCard from "@/components/QuestionCard";
import { useRouter } from "next/navigation";

// Define Types
type Question = {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
};

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params);

    const [loading, setLoading] = useState(true);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [wrongQueue, setWrongQueue] = useState<Question[]>([]);
    const [completed, setCompleted] = useState(false);
    const [stats, setStats] = useState({ correct: 0, wrong: 0 });

    const router = useRouter();

    useEffect(() => {
        async function fetchQuiz() {
            if (!id) return;
            try {
                const docRef = doc(db, "quizzes", id);
                const snap = await getDoc(docRef);
                if (snap.exists()) {
                    const data = snap.data();
                    // Initially, questions are just the generated ones
                    setQuestions(data.questions || []);
                } else {
                    alert("Quiz not found");
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        fetchQuiz();
    }, [id]);

    const handleNext = (isCorrect: boolean) => {
        if (isCorrect) {
            setStats(prev => ({ ...prev, correct: prev.correct + 1 }));
        } else {
            setStats(prev => ({ ...prev, wrong: prev.wrong + 1 }));
            // ADAPTIVE LOGIC: Add to end of queue (or handling specifically)
            // We will append this current question to the END of the `questions` array via state
            // so it appears again.
            const currentQuestion = questions[currentQIndex];
            setQuestions(prev => [...prev, currentQuestion]);
        }

        // Move to next
        if (currentQIndex + 1 < questions.length) {
            setCurrentQIndex(prev => prev + 1);
        } else {
            setCompleted(true);
        }
    };

    if (loading) return <div className="container" style={{ padding: "50px", textAlign: "center" }}>Loading Quiz...</div>;
    if (completed) return (
        <div className="container" style={{ textAlign: "center", paddingTop: "100px" }}>
            <div className="glass-panel" style={{ padding: "50px" }}>
                <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>🎉 Quiz Completed!</h1>
                <p style={{ fontSize: "1.5rem", color: "var(--text-secondary)" }}>
                    You mastered {stats.correct} concepts.
                </p>
                <div style={{ marginTop: "40px" }}>
                    <button className="btn-primary" onClick={() => router.push("/admin")}>Create Another</button>
                </div>
            </div>
        </div>
    );

    const currentQuestion = questions[currentQIndex];
    // Calculate progress: current index / total (Note: total grows if we add wrong questions, 
    // so maybe use initial total or just dynamic logic)
    // For 'Outcome-Driven', we want 100% mastery, so bar should reflect Correct / Initial Total?
    // Let's keep it simple: Current / Current Total
    const progress = ((currentQIndex) / questions.length) * 100;

    return (
        <main className="container" style={{ paddingTop: "40px", paddingBottom: "100px" }}>
            <div style={{ marginBottom: "30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1 style={{ fontSize: "1.5rem", color: "var(--text-secondary)" }}>Topic Mastery</h1>
                <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "20px", width: "200px", height: "10px", overflow: "hidden" }}>
                    <div style={{ width: `${progress}%`, background: "var(--primary)", height: "100%", transition: "width 0.5s ease" }} />
                </div>
            </div>

            {currentQuestion && (
                <QuestionCard
                    // Add key to force re-mount on index change so state resets
                    key={currentQIndex}
                    question={currentQuestion}
                    onNext={handleNext}
                />
            )}
        </main>
    );
}
