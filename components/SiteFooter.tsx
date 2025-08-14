import React from "react";

import { Separator } from "@/components/ui/separator";
import { Instagram, Link, Linkedin, Mail, Phone, } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import { CopyContact } from "./CopyContact";

export const contact_items = [
  {
    name: "LinkedIn!",
    logo: (<Linkedin />),
    link: "http://www.linkedin.com/in/katelyn-ml-nguyen",
  },
  {
    name: "Instagram!",
    logo: (<Instagram />),
    link: "https://instagram.com/k.n2102",
  },
  {
    name: "Linktree!",
    logo: (<Link />),
    link: "https://linktr.ee/katelyn.ml.nguyen",
  },
];


const SiteFooter: React.FC = () => {
  return (
    <>
    <Separator> </Separator>
    <footer className="w-full md:mb-10 md:mt-10 py-auto mx-auto text-foreground ">

      <div className="md:max-w-4xl md:mx-auto md:flex md:flex-col md:items-start md:justify-center md:items-center md:gap-6 
      md:flex-row md:gap-10 text-center md:text-left">
        
        <div className="my-4 md:my-0 md:space-y-2">
          <h3 className="text-lg space-y-0 font-semibold">Get in Touch!</h3>
            <div className="hidden md:block ">
                {/* <strong>Phone: </strong>  */}
                <Phone className="inline-block"/> <CopyContact value="(281) 853-5568" type="phone" />
                <br/>
                {/* <strong>Email: </strong> */}
                <Mail className="inline-block"/> <CopyContact value="katelyn.ml.nguyen@gmail.com" type="email" />
            </div>
            <div className="block md:hidden">
                <CopyContact value="(281) 853-5568" type="phone" />
                <br/>
                <CopyContact value="katelyn.ml.nguyen@gmail.com" type="email" />
            </div>
        </div>

        
        {/* <Separator orientation="vertical" className="hidden md:block h-20 bg-muted" /> */}

        
        <div className="my-4 md:my-0 md:space-y-2">
          <h3 className="text-lg font-semibold">Connect With Me!</h3>
          <div className="flex justify-center md:justify-start space-x-4 md:space-x-2 py-1 gap-4">
            { contact_items.map((item, i) => {
              return (
                <div key={i}>
                <TooltipProvider>
                <Tooltip >
                  <TooltipTrigger asChild>
                    <a
                      href={item.link}
                      className="text-sm text-muted-foreground hover:text-foreground dark:text-white dark:hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {item.logo}
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" align="center" className="text-xs">
                    {item.name}
                  </TooltipContent>
                </Tooltip>
                </TooltipProvider>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default SiteFooter;
