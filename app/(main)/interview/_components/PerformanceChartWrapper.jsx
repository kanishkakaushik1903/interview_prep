"use client";

import dynamic from "next/dynamic";

// ✅ Dynamically import the chart client-side only
const PerformanceChart = dynamic(() => import("./performace-chart"), {
  ssr: false,
});

export default function PerformanceChartWrapper({ assessments }) {
  return <PerformanceChart assessments={assessments} />;
}
