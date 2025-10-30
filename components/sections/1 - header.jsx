"use server";
import Image from "next/image";
import { MailIcon } from "lucide-react";

const social = [
  {
    name: "Email",
    url: "mailto:hello@example.com",
    color: "hsl(0deg 72.22% 50.59%)",
    icon: <MailIcon className="inline-block w-5 h-5  text-black" />,
    ariaLabel: "Send email to Example",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    ariaLabel: "Visit LinkedIn profile",
    color: "hsl(24.58deg 94.98% 53.14%)",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="#1d4ed8"
        width={20}
        height={20}
        focusable="false"
        aria-hidden="true"
        role="img"
      >
        {" "}
        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />{" "}
      </svg>
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com/",
    ariaLabel: "Visit GitHub profile",
    color: "hsl(47.95deg 95.82% 53.14%)",
    icon: (
      <svg
        height={20}
        viewBox="0 0 16 16"
        fill="black"
        width={20}
        aria-hidden="true"
        role="img"
      >
        {" "}
        <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />{" "}
      </svg>
    ),
  },
  {
    name: "Website",
    url: "https://example.com",
    ariaLabel: "Visit personal website",
    color: "hsl(142.09deg 70.56% 45.29%)",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 grayscale saturate-200"
        width="512"
        height="512"
        fill="black"
        stroke="black"
        viewBox="0 0 512 512"
      >
        <g clipPath="url(#clip0_2408_411)">
          <path fill="#4285F4" d="M256 411.12 0 202.667 256 0z"></path>
          <path fill="#356AC3" d="m256 411.12 256-208.453L256 0z"></path>
          <path
            fill="#A0C3FF"
            d="M256.001 512.002c82.474 0 149.333-66.859 149.333-149.333s-66.859-149.333-149.333-149.333-149.333 66.859-149.333 149.333 66.859 149.333 149.333 149.333"
          ></path>
          <path
            fill="#76A7FA"
            d="M121.037 298.666c23.968-50.453 75.392-85.334 134.963-85.334s110.995 34.881 134.963 85.334z"
          ></path>
        </g>
        <defs>
          <clipPath id="clip0_2408_411">
            <path fill="#fff" d="M0 0h512v512H0z"></path>
          </clipPath>
        </defs>
      </svg>
    ),
  },
];

export default async function Header() {
  return (
    <header className="flex md:pt-12 flex-col-reverse sm:flex-row sm:justify-between sm:items-center">
      <div className="mt-10 sm:mt-3">
        <h1
          className="font-semibold tracking-tight text-black text-xl"
          itemScope
          itemType="https://schema.org/Person"
        >
          <span itemProp="name">John Example</span>
          <meta itemProp="givenName" content="Alex" />
          <meta itemProp="familyName" content="Example" />
          <meta
            itemProp="description"
            content="Designer and developer. This is a demo portfolio template."
          />
          <meta itemProp="url" content="https://example.com" />
          <meta itemProp="sameAs" content="https://example.com" />
          <meta itemProp="jobTitle" content="Designer & Developer" />
        </h1>
        <p className="mt-2 text-sm sm:text-base leading-6 max-w-[570px] text-neutral-800/80">
          I design and build thoughtful digital products.
        </p>
        <nav
          className="mt-6 flex gap-1 flex-col sm:flex-row"
          aria-label="Social Links"
        >
          {social.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              aria-label={link.ariaLabel}
              className="transition-all inline-flex items-center px-2 w-full py-1.5 border text-sm leading-4 font-medium tracking-tight rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-500 sm:w-fit flex-row justify-between hover:shadow-sm group"
            >
              <div
                className={`h-2 w-2 rounded-full relative transition-all`}
                style={{ backgroundColor: link.color }}
              >
                {/* <div
                  className={`h-2 w-2 rounded-full group-hover:animate-ping absolute transition-all`}
                  style={{ backgroundColor: link.color }}
                /> */}
              </div>
              <span className="ml-1.5">{link.name}</span>
            </a>
          ))}

          {/* <div className="h-2 w-2 rounded-full bg-red-600" />
          <div className="h-2 w-2 rounded-full bg-orange-500" />
          <div className="h-2 w-2 rounded-full bg-yellow-400" />
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <div className="h-2 w-2 rounded-full bg-blue-600" />
          <div className="h-2 w-2 rounded-full bg-indigo-600" />
          <div className="h-2 w-2 rounded-full bg-purple-600" /> */}
        </nav>
      </div>
      <div>
        <Image
          src="/grad.png"
          alt="Gradient Background"
          width={128}
          height={128}
          className="rounded-lg aspect-square object-cover grayscale"
          priority
          itemProp="image"
        />
      </div>
    </header>
  );
}
