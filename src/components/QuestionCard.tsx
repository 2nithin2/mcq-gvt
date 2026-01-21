import { Question } from "@/types";
import { motion } from "framer-motion";

interface QuestionCardProps {
    question: Question;
    selectedAnswer: number | null;
    onSelectAnswer: (index: number) => void;
    isSubmitted: boolean;
}

export default function QuestionCard({
    question,
    selectedAnswer,
    onSelectAnswer,
    isSubmitted,
}: QuestionCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-panel"
            style={{ padding: "30px", maxWidth: "800px", width: "100%", margin: "0 auto" }}
        >
            <div style={{ marginBottom: "20px" }}>
                <span style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    background: "var(--primary-glow)",
                    borderRadius: "20px",
                    fontSize: "0.8rem",
                    color: "var(--primary)",
                    marginBottom: "10px"
                }}>
                    {question.concept}
                </span>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 600 }}>{question.question}</h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {question.options.map((option, index) => {
                    let borderColor = "rgba(255, 255, 255, 0.1)";
                    let bgColor = "rgba(255, 255, 255, 0.03)";

                    if (selectedAnswer === index) {
                        borderColor = "var(--primary)";
                        bgColor = "rgba(99, 102, 241, 0.1)";
                    }

                    if (isSubmitted) {
                        if (index === question.correctAnswer) {
                            borderColor = "var(--success)";
                            bgColor = "rgba(16, 185, 129, 0.1)";
                        } else if (selectedAnswer === index && index !== question.correctAnswer) {
                            borderColor = "var(--error)";
                            bgColor = "rgba(239, 68, 68, 0.1)";
                        }
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => !isSubmitted && onSelectAnswer(index)}
                            style={{
                                textAlign: "left",
                                padding: "16px",
                                borderRadius: "12px",
                                border: `1px solid ${borderColor}`,
                                background: bgColor,
                                color: "var(--text-main)",
                                cursor: isSubmitted ? "default" : "pointer",
                                transition: "all 0.2s ease",
                                fontSize: "1rem"
                            }}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            {isSubmitted && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    style={{ marginTop: "20px", padding: "15px", background: "rgba(255,255,255,0.05)", borderRadius: "12px" }}
                >
                    <p style={{ fontWeight: 600, color: "var(--text-main)", marginBottom: "5px" }}>Explanation:</p>
                    <p style={{ color: "var(--text-secondary)" }}>{question.explanation}</p>
                </motion.div>
            )}
        </motion.div>
    );
}
