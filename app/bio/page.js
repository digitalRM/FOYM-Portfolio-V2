"use server";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/sections/1 - header";

export default async function BioPage() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-10">
      <Header />
      <section aria-labelledby="about-heading" className="mt-12">
        <h2
          id="about-heading"
          className="font-semibold tracking-tight text-black text-xl flex items-center gap-2 justify-between"
        >
          Biography{" "}
          <a
            href="/"
            className="border px-2 py-1 rounded-xl font-medium text-sm cursor-pointer group flex items-center gap-1.5"
          >
            <div className="h-2 w-2 rounded-full bg-blue-500" />
            Home
          </a>
        </h2>
        <div className="mt-3 border-b border-neutral-200" />

        <div className="mt-6" itemScope itemType="https://schema.org/Person">
          <meta itemProp="name" content="Alex Example" />
          <meta itemProp="givenName" content="Alex" />
          <meta itemProp="familyName" content="Example" />
          <meta itemProp="url" content="https://example.com" />
          <meta itemProp="sameAs" content="https://example.com" />

          <div className=" border border-dashed rounded-xl p-3 mb-8 text-sm tracking-[-0.01em]">
            <p>
              <strong className="tracking-tight">Note:</strong> This page is
              primarily intended for search engines and knowledge graphs. The
              formatting and detailed structure are designed to improve
              discoverability and provide structured information about my
              background and work.
            </p>
          </div>
          <div
            className="text-sm sm:text-base leading-6 text-neutral-800/80 tracking-[-0.01em] space-y-4"
            itemProp="description"
          >
            <p>
              This is a template biography page intended for portfolios. Replace
              this copy with your own background, interests, and focus areas.
            </p>

            <p>
              Use this space to highlight your experience, the types of projects
              you build, and what motivates your work across design and
              engineering.
            </p>

            <p>
              You might describe frameworks and tools you enjoy, industries you
              care about, and a sentence on what you’re exploring next.
            </p>

            <p>
              Outside of work, include a few personal interests to humanize the
              page and connect with visitors.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="font-semibold tracking-tight text-black text-lg mb-4">
              Talks & Writing
            </h3>
            <div className="border-t border-neutral-200 pt-4">
              <ul className="text-sm sm:text-base leading-6 text-neutral-800/80 tracking-[-0.01em] space-y-3">
                <li>
                  <meta itemProp="name" content="Design Systems Meetup" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Speaker</span> - Design Systems
                  Meetup
                </li>
                <li>
                  <meta itemProp="name" content="Frontend Conference" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Panelist</span> - Frontend
                  Conference
                </li>
                <li>
                  <meta itemProp="name" content="Web Performance Summit" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Presenter</span> - Web
                  Performance Summit
                </li>
                <li>
                  <meta itemProp="name" content="Accessibility Clinic" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Presenter</span> - Accessibility
                  Clinic
                </li>
                <li>
                  <meta itemProp="name" content="React Community Day" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Presenter</span> - React
                  Community Day
                </li>
                <li>
                  <meta itemProp="name" content="DevTools Live" />
                  <meta itemProp="startDate" content="2024" />
                  <span className="font-medium">Presenter</span> - DevTools Live
                </li>
                <li>
                  <meta itemProp="name" content="Podcast: Shipping Fast" />
                  <meta itemProp="startDate" content="2025" />
                  <span className="font-medium">Podcast Guest</span> - Podcast:
                  Shipping Fast
                </li>
                <li>
                  <meta itemProp="name" content="Design Systems Day" />
                  <meta itemProp="startDate" content="2025" />
                  <span className="font-medium">Presenter</span> - Design
                  Systems Day
                </li>
                <li>
                  <meta itemProp="name" content="Demo Day" />
                  <meta itemProp="startDate" content="2025" />
                  <span className="font-medium">Presenter</span> - Demo Day
                </li>
                <li>
                  <meta itemProp="name" content="Research Symposium" />
                  <meta itemProp="startDate" content="2025" />
                  <span className="font-medium">Presenter</span> - Research
                  Symposium
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
