import { ArrowUpRight } from "lucide-react";
import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="mt-12 h-fit pb-10"
      itemScope
      itemType="https://schema.org/WPFooter"
    >
      <div className="mx-auto md:flex md:items-center md:justify-between">
        <div className="flex flex-col sm:flex-row justify-between w-full items-center">
          <p
            className="sm:text-center text-xs font-medium leading-5 text-neutral-900"
            itemProp="copyright"
          >
            &copy; {currentYear} – An FOYM. Template - Portfolio Version 2.0
          </p>

          <a
            href="https://github.com/digitalRM/FOYM-Portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="border px-2 py-1 rounded-xl font-medium text-sm cursor-pointer group flex items-center gap-1.5"
          >
            <div className="h-2 w-2 rounded-full bg-black" />
            Source Code
          </a>
        </div>
      </div>
    </footer>
  );
}
