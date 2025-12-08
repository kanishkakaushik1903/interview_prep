// import { getResume } from "@/actions/resume";
// import ResumeBuilder from "./_components/resume-builder";

import { getResume } from "@/action/resume";
import ResumeBuilder from "./_component/resume-builder";

export default async function ResumePage() {
  const resume = await getResume();

  return (
    <div className="container mx-auto py-6">
      <ResumeBuilder initialContent={resume?.content} />
    </div>
  );
}