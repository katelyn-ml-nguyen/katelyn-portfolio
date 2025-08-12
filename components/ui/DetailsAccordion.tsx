import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"; // Adjust import paths as needed

type ContentBlock = {
  type: "subtitle" | "paragraph" | "image" | "link";
  text: string;
  href?: string;
};

type AccordionItemData = {
  value: string;
  title: string;
  content: ContentBlock[];
};

interface DetailsAccordionProps {
  items: AccordionItemData[];
}

const DetailsAccordion: React.FC<DetailsAccordionProps> = ({ items }) => {
  return (
    <Accordion className="mx-auto max-w-2xl p-5" type="multiple">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger className="text-xl">{item.title}</AccordionTrigger>
          <AccordionContent>
            {item.content.map((block, i) => {
              switch (block.type) {
                case "subtitle":
                  return (
                    <div key={i} className="mb-4 mt-6">
                      <b>{block.text}</b>
                    </div>
                  );
                case "paragraph":
                  return (
                    <p key={i} className="mb-4">
                      {block.text}
                    </p>
                  );
                case "image":
                  return (
                    <img key={i} className="rounded-md mb-4" src={block.text} alt="Accordion visual" />
                  );
                case "link":
                  return (
                    <div key={i} className="mb-4">
                    <a href={block.href || block.text} target="_blank" className="text-sm text-violet-500 hover:underline" rel="noopener noreferrer">{block.text}</a>
                    </div>
                  );
                default:
                  return null;
              }
            })}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default DetailsAccordion;
