import React from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Instagram, Link, Linkedin, } from "lucide-react";
import { CopyContact } from "./CopyContact";

const SiteFooter: React.FC = () => {
  return (
    <>
    <Separator> </Separator>
    <footer className="w-full md:mb-10 md:mt-10 py-auto mx-auto text-foreground ">

      <div className="md:max-w-4xl md:mx-auto md:flex md:flex-col md:items-start md:justify-center md:items-center md:gap-6 
      md:flex-row md:gap-10 text-center md:text-left">
        
        <div className="my-4 md:my-0 md:space-y-2">
          <h3 className="text-lg space-y-0 font-semibold">Get in Touch!</h3>
            <div className="hidden md:block">
                {/* <p><strong>Phone:</strong> (281) 853-5568</p> */}
                {/* <p><strong>Email:</strong> katelyn.ml.nguyen@gmail.com</p> */}
                <strong>Phone: </strong> <CopyContact value="(123) 456-7890" type="phone" />
                <br/>
                <strong>Email: </strong><CopyContact value="hello@example.com" type="email" />
            </div>
            <div className="block md:hidden">
                {/* <div>(281) 853-5568</div> */}
                {/* <div>katelyn.ml.nguyen@gmail.com</div> */}
                <CopyContact value="(123) 456-7890" type="phone" />
                <br/>
                <CopyContact value="hello@example.com" type="email" />
            </div>
        </div>

        
        {/* <Separator orientation="vertical" className="hidden md:block h-20 bg-muted" /> */}

        
        <div className="my-4 md:my-0 md:space-y-2">
          <h3 className="text-lg font-semibold">Connect With Me!</h3>
          <div className="flex justify-center md:justify-start space-x-4 md:space-x-2 py-1">
            <Button variant="outline" className="dark:hover:bg-cyan-800 dark:hover:text-teal-300">
                <div className="hidden md:block">
                    <a href="http://www.linkedin.com/in/katelyn-ml-nguyen" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
                <div className="block md:hidden">
                    <a href="http://www.linkedin.com/in/katelyn-ml-nguyen" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                </div>
            </Button>
            <Button variant="outline" className="dark:hover:bg-cyan-800 dark:hover:text-teal-300">
                <div className="hidden md:block">
                    <a href="https://instagram.com/k.n2102" target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
                <div className="block md:hidden">
                    <a href="https://instagram.com/k.n2102" target="_blank" rel="noopener noreferrer"><Instagram /></a>
                </div>
            </Button>
            <Button variant="outline" className="dark:hover:bg-cyan-800 dark:hover:text-teal-300">
                <div className="hidden md:block">
                    <a href="https://linktr.ee/katelyn.ml.nguyen" target="_blank" rel="noopener noreferrer">Linktree</a>
                </div>
                <div className="block md:hidden">
                    <a href="https://linktr.ee/katelyn.ml.nguyen" target="_blank" rel="noopener noreferrer"><Link /></a>
                </div>
            </Button>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default SiteFooter;
