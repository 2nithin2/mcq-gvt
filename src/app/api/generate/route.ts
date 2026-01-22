import { model } from "@/lib/gemini";
import { NextResponse } from "next/server";


// Previous code

// export async function POST(req: Request) {
//     try {
//         const { text } = await req.json();

//         if (!text) {
//             return NextResponse.json(
//                 { error: "Study material text is required" },
//                 { status: 400 }
//             );
//         }

//         const prompt = `
//       You are an expert educational assessment creator. Your task is to generate 22 high-quality Multiple Choice Questions (MCQs) based on the provided study material.

//       Rules:
//       1. Generate exactly 22 questions.
//       2. Questions should cover: execution understanding, common mistakes, and conceptual clarity.
//       3. Focus on "why" and "how" rather than just dry facts.
//       4. Provide 4 options for each question.
//       5. Identify the correct answer (0-indexed).
//       6. Provide a concise explanation for the correct answer to be used for feedback.

//       Study Material:
//       ${text}

//       Output strict JSON format:
//       [
//         {
//           "question": "Question text here",
//           "options": ["Option A", "Option B", "Option C", "Option D"],
//           "correctAnswer": 0,
//           "explanation": "Explanation here",
//           "concept": "Core concept tested"
//         }
//       ]
//     `;

//         const result = await model.generateContent(prompt);
//         const response = await result.response;
//         const textData = response.text();

//         // Clean up potential markdown formatting in response (```json ... ```)
//         const cleanedText = textData.replace(/```json|```/g, "").trim();

//         const questions = JSON.parse(cleanedText);

//         return NextResponse.json({ questions });
//     } catch (error) {
//         console.error("Error generating questions:", error);
//         return NextResponse.json(
//             { error: "Failed to generate questions" },
//             { status: 500 }
//         );
//     }
// }




// Helper to wait between batches to clear TPM window
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: "Study material text is required" }, { status: 400 });
        }


        const allQuestions: any[] = [];
        // We'll split 22 questions into batches: 8, 7, 7
        const batchSizes = [7, 7, 7];

        for (let i = 0; i < batchSizes.length; i++) {
            const count = batchSizes[i];

            const prompt = `
                You are an expert educator. Based on the Study Material below, generate ${count} high-quality MCQs.
                This is batch ${i + 1} of 3. Ensure these questions are unique.
                
                Rules:
                1. Focus on execution, common mistakes, and conceptual clarity.
                2. Provide 4 options per question.
                3. Identify the correct answer (0-indexed).
                4. Provide a concise explanation.

                Study Material:
                ${text}

                Output strict JSON format:
                [
                  {
                    "question": "text",
                    "options": ["A", "B", "C", "D"],
                    "correctAnswer": 0,
                    "explanation": "why",
                    "concept": "topic"
                  }
                ]
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const textData = response.text();

            // Clean and Parse
            const cleanedText = textData.replace(/```json|```/g, "").trim();
            const batchQuestions = JSON.parse(cleanedText);

            allQuestions.push(...batchQuestions);

            // Wait 1.5 seconds between batches to reset the "Per Minute" token bucket
            if (i < batchSizes.length - 1) {
                await delay(1500);
            }
        }

        // Final verification: If AI under-delivered, we can log it here
        return NextResponse.json({
            questions: allQuestions.slice(0, 22),
            totalGenerated: allQuestions.length
        });

    } catch (error: any) {
        console.error("Error generating questions:", error);

        // Handle the specific 429 error if it still occurs
        if (error.message?.includes("429")) {
            return NextResponse.json(
                { error: "Rate limit reached. Please wait a moment and try again." },
                { status: 429 }
            );
        }

        return NextResponse.json({ error: "Failed to generate questions" }, { status: 500 });
    }
}




//Basic working code

// export async function POST(req) {
//     try {

//         const { prompt } = await req.json();
//         const result = await model.generateContent(prompt);
//         const response = result.response;

//         return new Response(JSON.stringify({ text: response.text() }));
//     } catch (error) {
//         // 2. Specialized error logging for Quota/Model issues
//         if (error.message.includes("429")) {
//             return new Response("Quota Locked: Please link a billing account in AI Studio to activate your free limit.", { status: 429 });
//         }
//         if (error.message.includes("404")) {
//             return new Response("Model Retired: gemini-1.5 is no longer available. Switched to gemini-2.5.", { status: 404 });
//         }
//         return new Response("Internal Server Error", { status: 500 });
//     }
// }
