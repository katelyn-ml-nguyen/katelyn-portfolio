import * as React from "react";
import { leadershipContent } from "@/content/leadershipC/leadershipContent";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import ResumeCard from "@/components/ui/ResumeCard";

export default function LeadershipPage() {
  return (
    <div className="md:size-fit md:mx-auto flex flex-col gap-10 p-5">
      {leadershipContent.map((lead) => (
        <ResumeCard key={lead.index} type="leadership" data={lead} />
      ))}
      {/* {leadershipContent.map((exp) => (
        <Card key={exp.index} className="p-4 shadow-md rounded-lg border border-muted">
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg font-semibold">{exp.org+" ("+exp.abbreviation+")"}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
                {exp.positionAndDates.map((entry, i) => (
                    <div
                        key={i}
                        className="flex flex-col md:flex-row md:justify-between md:items-center my-3 md:my-0"
                    >
                        <i className="text-sm">{entry.pos}</i>
                        <i className="text-sm text-muted-foreground md:text-right">{entry.date}</i>
                    </div>
                    ))}

                    {exp.location && (
                    <div className="text-xs text-muted-foreground mt-1">{exp.location}</div>
                )}

            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {exp.bullets.length > 0 && (
              <ul className="list-disc list-inside text-sm text-foreground/80">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              {exp.skills.map((skill, i) => (
                <span
                  key={i}
                  className="skill-bubble"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>

          {exp.detailsLink && (
            <CardFooter className="pt-2">
              <a href={exp.detailsLink} className="text-sm text-violet-500 hover:underline">
                {"> "}Read more about my experience as a leader in {exp.abbreviation}!
              </a>
            </CardFooter>
          )}
        </Card>
      ))} */}
    </div>
  );
}
