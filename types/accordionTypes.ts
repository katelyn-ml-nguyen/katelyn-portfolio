export type AccordionBlock = {
  type: "paragraph" | "subtitle" | "image" | "link";
  text: string;
};

export type AccordionItemType = {
  value: string;
  title: string;
  content: AccordionBlock[];
};