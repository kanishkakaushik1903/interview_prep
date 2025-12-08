// testGeminiFix.js
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

console.log("🔑 GEMINI_API_KEY loaded?", !!process.env.GEMINI_API_KEY);

async function run() {
  try {
    // ✅ Force API to use v1 explicitly
    const genAI = new GoogleGenerativeAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiEndpoint: "https://generativelanguage.googleapis.com/v1",
    });

    // ✅ Correct model name for the free tier
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // ✅ Simple generation test
    const result = await model.generateContent("Say 'Hello from Gemini v1 API!'");
    console.log("✅ Gemini says:", result.response.text());
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

run();
