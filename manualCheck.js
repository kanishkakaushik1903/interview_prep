// --- In manualCheck.js ---

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

// 1. REMOVED responseMimeType - it was being ignored and causing confusion
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  generationConfig: { temperature: 0 },
});

const TEST_INDUSTRY = "Web Development";

async function runManualCheck() {
  console.log("--- Starting Manual API Check (v3) ---");
  console.log(`🔑 API Key Loaded: ${!!apiKey}`);
  console.log(`🤖 Testing for industry: "${TEST_INDUSTRY}"...`);

  // 2. USE YOUR ORIGINAL, STRICT PROMPT
  const prompt = `
    Analyze the current state of the ${TEST_INDUSTRY} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
    {
      "salaryRanges": [
        { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
      ],
      "growthRate": number,
      "demandLevel": "High" | "Medium" | "Low",
      "topSkills": ["skill1", "skill2"],
      "marketOutlook": "Positive" | "Neutral" | "Negative",
      "keyTrends": ["trend1", "trend2"],
      "recommendedSkills": ["skill1", "skill2"]
    }
    
    IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
    Include at least 5 common roles for salary ranges.
    Growth rate should be a percentage.
    Include at least 5 skills and trends.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // 3. ROBUST JSON EXTRACTION
    const jsonMatch = text.match(/\{[\s\S]*\}/); // Find text between first { and last }
    
    if (!jsonMatch || !jsonMatch[0]) {
      throw new Error("No valid JSON object found in the API response.");
    }

    const insights = JSON.parse(jsonMatch[0]);
    // --- END FIX ---

    console.log("\n✅ SUCCESS! Extracted the following JSON object:");
    console.log(JSON.stringify(insights, null, 2));

  } catch (error) {
    console.error("\n❌ API CALL FAILED:");
    console.error(error);
  }
}

runManualCheck();