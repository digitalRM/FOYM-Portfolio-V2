"use server";

import { ArrowRightIcon } from "lucide-react";

export default async function AboutMe() {
  return (
    <section aria-labelledby="about-heading" className="mt-12">
      <h2
        id="about-heading"
        className="font-semibold tracking-tight text-black text-xl flex items-center gap-2 justify-between"
      >
        About Me{" "}
        <a
          href="/bio"
          className="border px-2 py-1 rounded-xl font-medium text-sm cursor-pointer group flex items-center gap-1.5"
        >
          <div className="h-2 w-2 rounded-full bg-blue-500" />
          Biography
        </a>
      </h2>
      <div className="mt-3 border-b border-neutral-200" />

      <div className="mt-6" itemScope itemType="https://schema.org/Person">
        <meta itemProp="name" content="Alex Example" />
        <meta itemProp="givenName" content="Alex" />
        <meta itemProp="familyName" content="Example" />
        <meta itemProp="url" content="https://example.com" />
        <meta itemProp="sameAs" content="https://example.com" />
        <p
          className="text-sm sm:text-base leading-6 text-neutral-800/80 tracking-[-0.01em]"
          itemProp="description"
        >
          Hello! I’m a multidisciplinary designer and front-end developer. This
          is a sample biography section for a portfolio template. Use this space
          to summarize your focus areas, the kinds of projects you enjoy, and
          what you’re exploring next.
        </p>
      </div>
    </section>
  );
}
