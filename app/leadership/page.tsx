import * as React from "react";

import { leadershipContent } from "@/content/leadershipC/leadershipContent";

import ResumeCard from "@/components/ResumeCard";

export default function LeadershipPage() {
  return (
    <div className="md:size-fit md:mx-auto flex flex-col gap-10 p-5">
      {leadershipContent.map((lead) => (
        <ResumeCard key={lead.index} type="leadership" data={lead} />
      ))}
    </div>
  );
}
