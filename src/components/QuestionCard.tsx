"use client";

import { useState } from "react";

interface Question {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
}

interface QuestionCardProps {
    question: Question;
    onNext: (isCorrect: boolean) => void;
}

export default function QuestionCard({ question, onNext }: QuestionCardProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Derive status
    const isCorrect = selectedOption === question.correctAnswer;

    const handleSelect = (option: string) => {
        if (isSubmitted) return;
        setSelectedOption(option);
        setIsSubmitted(true);
    };

    return (
        <div className="glass-panel" style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "30px", lineHeight: "1.4" }}>
                {question.question}
            </h2>

            <div style={{ display: "grid", gap: "15px" }}>
                {question.options.map((option, idx) => {
                    let style: React.CSSProperties = {
                        padding: "20px",
                        borderRadius: "12px",
                        background: "rgba(30, 41, 59, 0.5)",
                        border: "2px solid transparent",
                        cursor: "pointer",
                        textAlign: "left",
                        fontSize: "1.1rem",
                        color: "var(--text-main)",
                        transition: "all 0.2s ease"
                    };

                    if (isSubmitted) {
                        if (option === question.correctAnswer) {
                            style.borderColor = "var(--success)";
                            style.background = "rgba(16, 185, 129, 0.1)";
                        } else if (option === selectedOption && option !== question.correctAnswer) {
                            style.borderColor = "var(--error)";
                            style.background = "rgba(239, 68, 68, 0.1)";
                        } else {
                            style.opacity = 0.5;
                        }
                    } else {
                        // Hover effect handled by CSS class or inline style
                        // We'll leave it simple for inline
                    }

                    return (
                        <button
                            key={idx}
                            onClick={() => handleSelect(option)}
                            style={style}
                            className="option-btn"
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span>{option}</span>
                                {isSubmitted && option === question.correctAnswer && (
                                    <span style={{ color: "var(--success)", fontWeight: "bold" }}>✓</span>
                                )}
                                {isSubmitted && option === selectedOption && option !== question.correctAnswer && (
                                    <span style={{ color: "var(--error)", fontWeight: "bold" }}>✕</span>
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>

            {isSubmitted && (
                <div className="animate-fade-in" style={{ marginTop: "30px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px" }}>
                    <div style={{ marginBottom: "20px" }}>
                        <h3 style={{
                            color: isCorrect ? "var(--success)" : "var(--error)",
                            fontSize: "1.2rem",
                            marginBottom: "10px",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px"
                        }}>
                            {isCorrect ? "✅ Correct!" : "❌ Incorrect"}
                        </h3>
                        <p style={{ color: "var(--text-secondary)", fontSize: "1rem" }}>
                            {question.explanation}
                        </p>
                    </div>

                    <button
                        className="btn-primary"
                        onClick={() => {
                            // Reset local state for next mount (if key changes) or parent handles unmount
                            // But here we just call onNext
                            onNext(isCorrect);
                            setSelectedOption(null);
                            setIsSubmitted(false);
                        }}
                        style={{ width: "100%" }}
                    >
                        {isCorrect ? "Next Question →" : "Got it, Next →"}
                    </button>
                </div>
            )}
        </div>
    );
}
