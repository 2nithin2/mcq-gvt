"use server";

import { model } from "@/lib/gemini";
import { db } from "@/lib/firebase"; // Note: Firebase Admin SDK is usually preferred for server-side, but client SDK works in Next.js server components if configured for it, strictly typically we'd use firebase-admin. However, for this prototype, we'll try to stick to the client SDK if possible or switch to Admin SDK if auth issues arise. 
// Actually, using client SDK on server side (node) works for Firestore but Auth needs care. 
// For simplicity in this "mock" phase, let's assume we can write to DB. 
// PROPER WAY: use firebase-admin.
// Let's stick to generating the content here and returning it to the client to save, OR use an API route. 
// To keep it simple: Server Action generates JSON -> Client saves to Firestore (since client has the initialized SDK).
// This avoids setting up Service Account credentials for now.

export async function generateQuizAction(content: string, difficulty: string) {
    try {
        const prompt = `
      You are an expert teacher. Generate 5 Multiple Choice Questions (MCQs) based on the following text.
      Target Difficulty: ${difficulty}.
      
      Rules:
      1. Each question must have 1 correct answer and 3 plausible distractors.
      2. Provide a short explanation for the correct answer.
      3. Focus on conceptual understanding.
      
      Output format: JSON Array of objects with keys:
      - question (string)
      - options (array of strings)
      - correctAnswer (string - must match one of the options)
      - explanation (string)
      
      Text:
      ${content.substring(0, 5000)}
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up JSON if code blocks are included
        const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(jsonStr);
    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz");
    }
}
