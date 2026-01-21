import { GoogleGenerativeAI } from "@google/generative-ai";

// Sanitize key: remove spaces and extra quotes if present
const rawKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "MISSING_KEY";
const apiKey = rawKey.replace(/["']/g, "").trim();

if (apiKey === "MISSING_KEY" || !apiKey) {
    console.warn("⚠️ GEMINI_API_KEY is missing. Quiz generation will fail.");
} else {
    console.log("✅ API Key loaded. Length:", apiKey.length);
}

export const genAI = new GoogleGenerativeAI(apiKey);
export const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
