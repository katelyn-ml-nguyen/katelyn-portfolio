import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type RoleEntry = {
  pos: string;
  date: string;
};

type ProjectCredit = {
  title: string;
  name: string;
};

type ResumeCardProps =
  | {
      type: "project";
      data: {
        index: number;
        projectName: string;
        sponsor: string;
        positionAndDates: RoleEntry[];
        location?: string;
        bullets: string[];
        skills: string[];
        projectCredits: ProjectCredit[];
        detailsLink?: string;
      };
    }
  | {
      type: "experience";
      data: {
        index: number;
        workplace: string;
        positionAndDates: RoleEntry[];
        location?: string;
        bullets: string[];
        skills: string[];
        detailsLink?: string;
      };
    }
  | {
      type: "leadership";
      data: {
        index: number;
        org: string;
        abbreviation: string;
        positionAndDates: RoleEntry[];
        location?: string;
        bullets: string[];
        skills: string[];
        detailsLink?: string;
      };
    };

const ResumeCard: React.FC<ResumeCardProps> = ({ type, data }) => {
  const renderHeader = () => {
    if (type === "project") {
      return (
        <>
          <CardTitle className="text-lg font-semibold">{data.projectName}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground dark:text-white">
            <div className="pb-3 italic dark:text-white">{data.sponsor}</div>
            {data.positionAndDates.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:justify-between md:items-center my-3 md:my-0"
              >
                <i className="text-sm">{entry.pos}</i>
                <i className="text-sm text-muted-foreground md:text-right dark:text-white">{entry.date}</i>
              </div>
            ))}
            {data.location && (
              <div className="text-xs text-muted-foreground mt-1 dark:text-white/60">{data.location}</div>
            )}
          </CardDescription>
        </>
      );
    }

    if (type === "experience") {
      return (
        <>
          <CardTitle className="text-lg font-semibold">{data.workplace}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground dark:text-white">
            {data.positionAndDates.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:justify-between md:items-center my-3 md:my-0"
              >
                <i className="text-sm">{entry.pos}</i>
                <i className="text-sm text-muted-foreground md:text-right dark:text-white">{entry.date}</i>
              </div>
            ))}
            {data.location && (
              <div className="text-xs text-muted-foreground mt-1 dark:text-white/60">{data.location}</div>
            )}
          </CardDescription>
        </>
      );
    }

    if (type === "leadership") {
      return (
        <>
          <CardTitle className="text-lg font-semibold">
            {data.org} ({data.abbreviation})
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground dark:text-white">
            {data.positionAndDates.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:justify-between md:items-center my-3 md:my-0"
              >
                <i className="text-sm">{entry.pos}</i>
                <i className="text-sm text-muted-foreground md:text-right dark:text-white">{entry.date}</i>
              </div>
            ))}
            {data.location && (
              <div className="text-xs text-muted-foreground mt-1 dark:text-white/60">{data.location}</div>
            )}
          </CardDescription>
        </>
      );
    }
  };

  const renderFooter = () => {
    if (type === "project") {
      return (
        <CardFooter className="py-2 flex flex-col gap-2 items-start">
          {data.projectCredits.length > 0 && (
            <div className="text-xs text-muted-foreground space-y-1 text-left dark:text-white">
              {data.projectCredits.map((credit, i) => (
                <div key={i}>
                  <b>{credit.title}:</b> {credit.name}
                </div>
              ))}
            </div>
          )}
          {data.detailsLink && (
            <a
              href={data.detailsLink}
              className="text-sm text-violet-500 dark:text-teal-300 hover:underline text-left"
            >
              {"> "}Read more about my {data.projectName} project!
            </a>
          )}
        </CardFooter>
      );
    }

    if (type === "experience" && data.detailsLink) {
      return (
        <CardFooter className="pt-2">
          <a
            href={data.detailsLink}
            className="text-sm text-violet-500 dark:text-teal-300 hover:underline"
          >
            {"> "}Read more about my experience at {data.workplace}!
          </a>
        </CardFooter>
      );
    }

    if (type === "leadership" && data.detailsLink) {
      return (
        <CardFooter className="pt-2">
          <a
            href={data.detailsLink}
            className="text-sm text-violet-500 dark:text-teal-300 hover:underline"
          >
            {"> "}Read more about my experience as a leader in {data.abbreviation}!
          </a>
        </CardFooter>
      );
    }

    return null;
  };

  return (
    <Card className="p-4 shadow-md rounded-lg border border-muted">
      <CardHeader className="space-y-1">{renderHeader()}</CardHeader>

      <CardContent className="space-y-4">
        {data.bullets.length > 0 && (
          <ul className="list-disc list-inside text-sm text-foreground/80">
            {data.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, i) => (
            <span key={i} className="skill-bubble">
              {skill}
            </span>
          ))}
        </div>
      </CardContent>

      {renderFooter()}
    </Card>
  );
};

export default ResumeCard;
