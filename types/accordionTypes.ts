export type SubpageAccordionBlock = {
  type: "paragraph" | "subtitle" | "image" | "link";
  text: string;
  href?: string;
};

export type SubpageAccordionItemType = {
  value: string;
  title: string;
  content: SubpageAccordionBlock[];
};