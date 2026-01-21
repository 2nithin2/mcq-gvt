"use client";

import { useState } from "react";
import { Question } from "@/types";
import QuestionCard from "./QuestionCard";
import { motion, AnimatePresence } from "framer-motion";

export default function QuizInterface() {
    const [step, setStep] = useState<"input" | "loading" | "quiz" | "result">("input");
    const [inputText, setInputText] = useState("");
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
    const [score, setScore] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);

    const generateQuiz = async () => {
        if (!inputText.trim()) return;
        setStep("loading");

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: inputText }),
            });

            const data = await res.json();
            if (data.questions) {
                setQuestions(data.questions);
                setSelectedAnswers(new Array(data.questions.length).fill(-1));
                setStep("quiz");
            } else {
                alert("Failed to generate questions. Please try again.");
                setStep("input");
            }
        } catch (error) {
            console.error(error);
            alert("Error generating quiz.");
            setStep("input");
        }
    };

    const handleAnswerSelect = (index: number) => {
        const newAnswers = [...selectedAnswers];
        newAnswers[currentIndex] = index;
        setSelectedAnswers(newAnswers);
        setShowFeedback(true);

        // Update score if correct
        if (index === questions[currentIndex].correctAnswer) {
            setScore(s => s + 1);
        }
    };

    const nextQuestion = () => {
        setShowFeedback(false);
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(c => c + 1);
        } else {
            setStep("result");
        }
    };

    if (step === "input") {
        return (
            <div className="container" style={{ maxWidth: "800px", padding: "40px 0" }}>
                <h1 style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "30px" }}>
                    Paste Your Study Material
                </h1>
                <div className="glass-panel" style={{ padding: "30px" }}>
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Paste text here (articles, notes, documentation)..."
                        style={{
                            width: "100%",
                            height: "300px",
                            background: "rgba(0,0,0,0.2)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "12px",
                            color: "white",
                            padding: "20px",
                            fontSize: "1rem",
                            resize: "vertical",
                            outline: "none",
                            marginBottom: "20px"
                        }}
                    />
                    <button
                        className="btn-primary"
                        onClick={generateQuiz}
                        style={{ width: "100%", fontSize: "1.1rem" }}
                        disabled={!inputText.trim()}
                    >
                        Generate Quiz with Gemini
                    </button>
                </div>
            </div>
        );
    }

    if (step === "loading") {
        return (
            <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
                <div style={{ textAlign: "center" }}>
                    <div className="loader" style={{
                        width: "50px",
                        height: "50px",
                        border: "4px solid rgba(255,255,255,0.1)",
                        borderTopColor: "var(--primary)",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite",
                        margin: "0 auto 20px"
                    }}></div>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>
                        Analyzing content & crafting questions...
                    </p>
                    <style jsx>{`
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
          `}</style>
                </div>
            </div>
        );
    }

    if (step === "result") {
        const percentage = Math.round((score / questions.length) * 100);
        return (
            <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
                <div className="glass-panel" style={{ padding: "50px", maxWidth: "600px", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "3rem", marginBottom: "10px" }}>
                        {percentage}%
                    </h2>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", marginBottom: "30px" }}>
                        You scored {score} out of {questions.length}
                    </p>
                    <button
                        className="btn-primary"
                        onClick={() => {
                            setStep("input");
                            setQuestions([]);
                            setCurrentIndex(0);
                            setScore(0);
                            setInputText("");
                        }}
                    >
                        Create New Quiz
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: "40px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", alignItems: "center" }}>
                <span style={{ color: "var(--text-secondary)" }}>
                    Question {currentIndex + 1} of {questions.length}
                </span>
                <span style={{ fontWeight: 600, color: "var(--primary)" }}>
                    Score: {score}
                </span>
            </div>

            <AnimatePresence mode="wait">
                <QuestionCard
                    key={currentIndex}
                    question={questions[currentIndex]}
                    selectedAnswer={selectedAnswers[currentIndex]}
                    onSelectAnswer={handleAnswerSelect}
                    isSubmitted={showFeedback}
                />
            </AnimatePresence>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "30px", maxWidth: "800px", margin: "30px auto" }}>
                {showFeedback && (
                    <button className="btn-primary" onClick={nextQuestion}>
                        {currentIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}
                    </button>
                )}
            </div>
        </div>
    );
}
