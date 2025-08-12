import * as React from "react"

import { projectContent } from "@/content/projectsC/projectContent";

import ResumeCard from "@/components/ResumeCard";

export default function ProjectsPage() {
  return (
    <div className="md:size-fit md:mx-auto flex flex-col gap-10 p-5">
      {projectContent.map((proj) => (
        <ResumeCard key={proj.index} type="project" data={proj} />
      ))}
    </div>
  );
}
