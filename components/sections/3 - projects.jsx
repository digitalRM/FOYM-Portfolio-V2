"use server";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const projects = [
  {
    title: "SaaS Dashboard",
    released: true,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=814&h=504&q=80",
    link: "https://example.com/project/saas-dashboard",
    description: "A modern analytics dashboard UI for a SaaS product.",
  },
  {
    title: "Marketing Website",
    released: true,
    badges: {
      "Next.js":
        "border border-black/15 text-black bg-black/5 hover:bg-black/5",
      "Tailwind CSS":
        "border border-blue-500/15 text-blue-800 bg-blue-500/5 hover:bg-blue-500/5",
      Figma:
        "border border-purple-500/15 text-purple-800 bg-purple-500/5 hover:bg-purple-500/5",
    },
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=814&h=504&q=80",
    link: "https://example.com/project/marketing",
    description:
      "A responsive marketing site template with sections for features and pricing.",
  },
  {
    title: "E‑commerce Storefront",
    released: true,
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=814&h=504&q=80",
    link: "https://example.com/project/storefront",
    description:
      "Clean product grid and product detail pages for an online shop.",
  },
  {
    title: "Mobile App Landing",
    released: true,
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=814&h=504&q=80",
    link: "https://example.com/project/app-landing",
    description:
      "Landing page template for showcasing a mobile app with screenshots.",
  },
  {
    title: "Design System",
    released: true,
    badges: {
      React:
        "border border-blue-500/40 text-blue-800 bg-blue-500/5 hover:bg-blue-500/5",
      "Tailwind CSS":
        "border border-blue-500/40 text-blue-800 bg-blue-500/5 hover:bg-blue-500/5",
      "Headless UI":
        "border border-black/40 text-black bg-black/5 hover:bg-black/5",
    },
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=814&h=504&q=80",
    link: "https://example.com/project/design-system",
    description:
      "Reusable component library and tokens for rapid product development.",
  },
];

export default async function Projects() {
  return (
    <section aria-labelledby="projects-heading" className="mt-12">
      <div className="flex justify-between items-center">
        <h2
          id="projects-heading"
          className="font-semibold tracking-tight text-black text-xl"
        >
          Selected Projects
        </h2>

        <a
          href="https://github.com/"
          className="border px-2 py-1 rounded-xl font-medium text-sm cursor-pointer group items-center gap-1.5 hidden sm:flex"
        >
          <div className="h-2 w-2 rounded-full bg-purple-500" />
          Other Projects
        </a>
      </div>
      <div className="mt-3 scale-[101%] border-b border-neutral-200" />

      <Carousel
        className="mt-6"
        opts={{
          align: "start",
          startIndex: 1,
        }}
      >
        <CarouselContent>
          {projects.map((project, index) => (
            <CarouselItem key={project.title} className="">
              <article itemScope itemType="https://schema.org/CreativeWork">
                <meta itemProp="name" content={project.title} />
                <meta itemProp="description" content={project.description} />
                <meta itemProp="url" content={project.link} />
                <meta itemProp="image" content={project.image} />
                <div
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <meta itemProp="name" content="Ruslan Mukhamedvaleev" />
                  <meta itemProp="givenName" content="Ruslan" />
                  <meta itemProp="familyName" content="Mukhamedvaleev" />
                  <meta
                    itemProp="description"
                    content="Student researcher and developer focused on design, machine learning, and web development. Co-Founder of Koel Labs, Founder of FOYM, and Research Assistant at Washington State University."
                  />
                  <meta itemProp="url" content="https://www.ruslan.in" />
                  <meta
                    itemProp="image"
                    content="https://www.ruslan.in/ruslanM.jpg"
                  />
                  <meta itemProp="sameAs" content="https://www.ruslan.in" />
                  <meta
                    itemProp="sameAs"
                    content="https://github.com/digitalRM"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://www.linkedin.com/in/ruslan-muk/"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://www.instagram.com/ruslan_mk11/"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://builders.mozilla.org/profile/ruslan-mukhamedvaleev/"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://www.ruslanmukhamedvaleev.com"
                  />
                  <meta itemProp="sameAs" content="https://www.foym.org" />
                  <meta
                    itemProp="sameAs"
                    content="https://www.behance.net/mukhamedvaleev"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://dribbble.com/RuslanMukhamedvaleev"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://x.com/mukhamedvaleev"
                  />
                  <meta
                    itemProp="sameAs"
                    content="https://scholar.google.com/citations?user=yci2oWcAAAAJ"
                  />
                </div>
                {project.badges && (
                  <meta
                    itemProp="keywords"
                    content={Object.keys(project.badges).join(", ")}
                  />
                )}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} project`}
                >
                  <div className="bg-white hover:scale-[102%] group p-2 border rounded-[14px] hover:bg-neutral-200/50 transition-all">
                    <div className="rounded-[7px] w-full h-fit bg-neutral-100 group-hover:bg-neutral-100/50 transition-all">
                      <Image
                        src={project.image}
                        height={504}
                        width={814}
                        alt={`Screenshot of ${project.title} - ${project.description}`}
                        className="rounded-[6px] transition-all grayscale hover:grayscale-0"
                        itemProp="image"
                      />
                    </div>
                  </div>
                </a>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="data-[current-index='0']:hidden data-[current-index]:block" />
        <CarouselNext className="data-[current-index='4']:hidden data-[current-index]:block" />
      </Carousel>
    </section>
  );
}
