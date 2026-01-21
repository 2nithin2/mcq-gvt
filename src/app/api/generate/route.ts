import { model } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json(
                { error: "Study material text is required" },
                { status: 400 }
            );
        }

        const prompt = `
      You are an expert educational assessment creator. Your task is to generate 22 high-quality Multiple Choice Questions (MCQs) based on the provided study material.
      
      Rules:
      1. Generate exactly 22 questions.
      2. Questions should cover: execution understanding, common mistakes, and conceptual clarity.
      3. Focus on "why" and "how" rather than just dry facts.
      4. Provide 4 options for each question.
      5. Identify the correct answer (0-indexed).
      6. Provide a concise explanation for the correct answer to be used for feedback.
      
      Study Material:
      ${text}

      Output strict JSON format:
      [
        {
          "question": "Question text here",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": 0,
          "explanation": "Explanation here",
          "concept": "Core concept tested"
        }
      ]
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textData = response.text();

        // Clean up potential markdown formatting in response (```json ... ```)
        const cleanedText = textData.replace(/```json|```/g, "").trim();

        const questions = JSON.parse(cleanedText);

        return NextResponse.json({ questions });
    } catch (error) {
        console.error("Error generating questions:", error);
        return NextResponse.json(
            { error: "Failed to generate questions" },
            { status: 500 }
        );
    }
}
