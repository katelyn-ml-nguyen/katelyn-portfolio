export type SubpageAccordionBlock = {
  type: "paragraph" | "subtitle" | "image" | "link";
  text: string;
  href?: string;
  target?: '_blank' | '_self';
};

export type SubpageAccordionItemType = {
  value: string;
  title: string;
  content: SubpageAccordionBlock[];
};

export type MessageProps = {
  subtitle: string;
  text?: string;
  date: string;
  side: 'left' | 'right';
  image?: string;
  video?: string;
};

export type BreadcrumbNode = {
  label: string;
  href: string;
  children?: BreadcrumbNode[];
};