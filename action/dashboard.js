// "use server";

// import { db } from "@/lib/prisma";
// // import { db } from "@/lib/prisma";
// import { auth } from "@clerk/nextjs/server";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// export const generateAIInsights = async (industry) => {
//     // 
//     console.log("🔍 GEMINI_API_KEY loaded?", !!process.env.GEMINI_API_KEY);
//   console.log("🔑 GEMINI_API_KEY (first 10 chars):", process.env.GEMINI_API_KEY?.slice(0, 10));

//   const prompt = `
//           Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
//           {
//             "salaryRanges": [
//               { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
//             ],
//             "growthRate": number,
//             "demandLevel": "High" | "Medium" | "Low",
//             "topSkills": ["skill1", "skill2"],
//             "marketOutlook": "Positive" | "Neutral" | "Negative",
//             "keyTrends": ["trend1", "trend2"],
//             "recommendedSkills": ["skill1", "skill2"]
//           }
          
//           IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
//           Include at least 5 common roles for salary ranges.
//           Growth rate should be a percentage.
//           Include at least 5 skills and trends.
//         `;

//   const result = await model.generateContent(prompt);
//   const response = result.response;
//   const text = response.text();
//   const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();

//   return JSON.parse(cleanedText);
// };


// export async function getIndustryInsights() {
//   const { userId } = await auth();
//   if (!userId) throw new Error("Unauthorized");

//   const user = await db.user.findUnique({
//     where: { clerkUserId: userId },
//     include: {
//       industryInsight: true,
//     },
//   });

//   if (!user) throw new Error("User not found");

//   // If no insights exist, generate them
//   if (!user.industryInsight) {
//     const insights = await generateAIInsights(user.industry);

//     const industryInsight = await db.industryInsight.create({
//       data: {
//         industry: user.industry,
//         ...insights,
//         nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//       },
//     });

//     return industryInsight;
//   }

//   return user.industryInsight;
// }
// --- In action/dashboard.js ---

// --- In action/dashboard.js ---

// --- In action/dashboard.js ---

// --- In action/dashboard.js ---

"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Configure the model
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  generationConfig: { temperature: 0 },
});

/**
 * Calls the Gemini AI to generate industry insights.
 */
export const generateAIInsights = async (industry) => {
  console.log(`[AI-STEP-1] Generating insights for: ${industry}. Key loaded: ${!!process.env.GEMINI_API_KEY}`);

  // This prompt matches your schema (Json, String, String[], Float)
  const prompt = `
    Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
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

    // Robust JSON Extraction
    const jsonMatch = text.match(/\{[\s\S]*\}/); 
    if (!jsonMatch || !jsonMatch[0]) {
      console.error("[AI-STEP-2] No valid JSON object found in response text:", text);
      throw new Error("No valid JSON object found in the API response.");
    }

    const insights = JSON.parse(jsonMatch[0]);
    console.log("[AI-STEP-2] Successfully extracted and parsed JSON insights.");
    
    return insights;

  } catch (error) {
    console.error("❌ GEMINI AI ERROR:", error);
    return null; 
  }
};

/**
 * Gets industry insights for the logged-in user.
 * This function finds a SHARED insight record based on the user's industry.
 */
export async function getIndustryInsights() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");
  
  console.log(`[USER-CHECK] Found user: ${user.email}. Industry: ${user.industry}`);

  if (!user.industry) {
    console.error("❌ USER HAS NO INDUSTRY SET. Cannot generate insights.");
    // This is not an error, the user just needs to onboard.
    return null; 
  }

  // Find the shared insight for this user's industry
  const cachedInsight = await db.industryInsight.findUnique({
    where: { industry: user.industry },
  });

  // --- Caching Logic ---
  // Check if insights are missing OR if they are stale
  // This is the correct logic (if(true) is removed)
  if (!cachedInsight || cachedInsight.nextUpdate < new Date()) {
    
    console.log(`[AI-TRIGGER] Cache miss or stale. Generating new insights for: ${user.industry}`);
    const insights = await generateAIInsights(user.industry);
    
    if (!insights) {
      console.error("[DB-STEP-1] AI insights were null. Returning old data or null.");
      return cachedInsight; 
    }

    // --- Database Write ---
    try {
      // Use UPSERT: This will CREATE a new record if one doesn't exist
      // or UPDATE the existing one, all based on the 'industry' field.
      const nextUpdateTime = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now

      console.log(`[DB-STEP-2] Upserting insights for industry: ${user.industry}`);
      
      const newIndustryInsight = await db.industryInsight.upsert({
        where: { industry: user.industry }, // Find by industry
        update: {
          ...insights, // Update with all new AI data
          nextUpdate: nextUpdateTime,
        },
        create: {
          industry: user.industry,
          ...insights, // Create with all new AI data
          nextUpdate: nextUpdateTime,
        },
      });

      console.log("[DB-STEP-3] Successfully upserted new insight.");
      return newIndustryInsight;

    } catch (error) {
      console.error("❌ DATABASE UPSERT ERROR:", error);
      return cachedInsight; // Return old data if upsert fails
    }
  }

  // --- Cache Hit ---
  console.log("[DB-STEP-FINAL] Returning cached insights.");
  return cachedInsight;
}