import * as React from "react";

import { experienceContent } from "@/content/experienceC/experienceContent";

import ResumeCard from "@/components/ResumeCard";

export default function ExperiencePage() {
  return (
    <div className="md:size-fit md:mx-auto flex flex-col gap-10 p-5">
      {experienceContent.map((exp) => (
        <ResumeCard key={exp.index} type="experience" data={exp} />
      ))}
    </div>
  );
}
