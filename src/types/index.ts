export interface Question {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    concept: string;
}

export interface QuizState {
    questions: Question[];
    currentIndex: number;
    score: number;
    showResults: boolean;
    answers: number[]; // Index of selected answer for each question
}
