"use server";

import Image from "next/image";

const roles = [
  {
    title: "Senior Product Designer",
    company: "Example Co.",
    date: "2023 – Present",
    description: [
      "Lead end‑to‑end product design across web and mobile experiences.",
      "Partner with engineering to ship accessible, performant interfaces.",
      "Establish a shared design system and documentation.",
      "Mentor designers and collaborate with stakeholders across teams.",
    ],
    items: [
      {
        image:
          "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=120&h=120&q=80",
        alt: "Example Co.",
        link: "https://example.com",
      },
    ],
  },
  {
    title: "Front‑End Engineer",
    previousTitle: "UI Engineer",
    company: "Startup Inc.",
    date: "2021 – 2023",
    description: [
      "Built component libraries and improved Core Web Vitals KPIs.",
      "Collaborated with design to implement pixel‑perfect UIs.",
      "Drove migration to Next.js and TypeScript across repos.",
      "Instrumented analytics and A/B testing.",
    ],
    items: [
      {
        image:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=120&h=120&q=80",
        alt: "Startup Inc.",
        link: "https://example.com",
      },
    ],
  },
  {
    title: "Design Intern",
    company: "Agency Studio",
    date: "2020 – 2021",
    description: [
      "Produced marketing pages and component explorations for clients.",
      "Contributed to brand guidelines and asset libraries.",
    ],
    items: [
      {
        image:
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=120&h=120&q=80",
        alt: "Agency Studio",
        link: "https://example.com",
      },
    ],
  },
];

export default async function Experience() {
  return (
    <section aria-labelledby="experience-heading" className="mt-12">
      <h2
        id="experience-heading"
        className="font-semibold tracking-tight text-black text-xl"
      >
        Experience
      </h2>
      <div className="mt-3 scale-[101%] border-b border-neutral-200" />
      {roles.map((role) => (
        <article
          key={role.company}
          className="mt-6"
          itemScope
          itemType="https://schema.org/EmployeeRole"
        >
          <div className="flex">
            <div>
              <h3
                className="text-lg tracking-tight font-semibold"
                itemProp="roleName"
              >
                {role.title}
              </h3>
              {role.previousTitle && (
                <p
                  className="mt-1 mb-1 text-sm sm:text-base font-medium leading-4 text-neutral-800/60 italic"
                  itemProp="roleName"
                >
                  Previously: {role.previousTitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between">
            <p className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80">
              <span itemProp="name">{role.company}</span>
            </p>
            <p
              className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80"
              itemProp="startDate"
            >
              {role.date}
            </p>
          </div>
          <div
            className="mt-2 text-sm sm:text-base leading-6 text-neutral-600/80"
            itemProp="description"
          >
            <ol className="list-outside ml-4">
              {role.description.map((desc, index) => (
                <li
                  key={index}
                  className="mt-2 list-outside list-disc text-base"
                >
                  {Array.isArray(desc)
                    ? desc.map((d, i) => (
                        <p key={i} className="mt-2">
                          {d}
                        </p>
                      ))
                    : desc}
                </li>
              ))}
            </ol>
          </div>
          {role.items && (
            <div className="mt-2 flex flex-wrap flex-row gap-1.5 relative">
              {role.items.map((item) => (
                <a
                  key={item.link}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border p-1 rounded-xl flex items-center justify-between gap-2 w-full sm:w-fit flex-row-reverse sm:flex-row"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={120}
                    height={120}
                    quality={100}
                    className="rounded-lg object-cover h-8 w-8 border "
                    itemProp="image"
                  />
                  <div className="">
                    <span className="font-medium text-base tracking-tight text-black/70 pr-1 pl-1 sm:pl-0">
                      {item.alt}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
