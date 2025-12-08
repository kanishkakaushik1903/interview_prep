"use client";

export default function TestPage() {
  console.log("Gemini Key:", process.env.NEXT_PUBLIC_GEMINI_API_KEY);
  return <div>Check console</div>;
}
