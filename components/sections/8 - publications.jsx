"use server";
import { Badge } from "@/components/ui/badge";

// Map badge labels to Tailwind class strings to keep UI styling centralized
const badgeStyles = {
  News: "bg-black-300/5 border hover:bg-black-300/5 border-black/10 text-black rounded-xl",
  Research:
    "bg-purple-500/10 text-purple-700 border border-purple-500/30 rounded-xl",
  Podcast: "bg-blue-500/10 text-blue-700 border border-blue-500/30 rounded-xl",
};

const publications = [
  {
    title: "Designing Interfaces That Scale",
    date: "July 2025",
    released: true,
    badge: "Podcast",
    company: "Design Weekly",
    link: "https://example.com/publication/design-weekly",
    short:
      "A conversation about design systems and how to scale UI across products with the help of design tokens, CSS variables, and other tools.",
  },
  {
    title: "Improving Performance in React Apps",
    date: "August 2024",
    released: true,
    badge: "Research",
    company: "Frontend Journal",
    link: "https://example.com/publication/performance-react",
    short:
      "Practical techniques to reduce bundle size and boost user‑perceived speed with the help of tools like Webpack, Vite, and other tools.",
  },
  {
    title: "Building Accessible Components",
    date: "May 2024",
    released: true,
    badge: "News",
    company: "Web Today",
    link: "https://example.com/publication/accessible-components",
    short:
      "Guidelines and patterns for creating accessible UI components at scale with the help of tools like React, Next.js, and other tools.",
  },
];
export default async function Publications() {
  const monthIndexMap = {
    january: 0,
    february: 1,
    march: 2,
    april: 3,
    may: 4,
    june: 5,
    july: 6,
    august: 7,
    september: 8,
    october: 9,
    november: 10,
    december: 11,
  };

  const parseMonthYear = (input) => {
    if (!input || typeof input !== "string") return null;
    const trimmed = input.trim();
    // Match formats like "August 2025"
    const match = trimmed.match(
      /^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/i
    );
    if (match) {
      const monthName = match[1].toLowerCase();
      const year = Number(match[2]);
      const month = monthIndexMap[monthName];
      return new Date(year, month, 1);
    }
    // Fallback: if just a year is present
    const yearOnly = trimmed.match(/^(\d{4})$/);
    if (yearOnly) {
      return new Date(Number(yearOnly[1]), 0, 1);
    }
    return null;
  };

  const getPublicationTimestamp = (pub) => {
    // Prefer precise ISO-like fields when present
    if (pub.datePublished && !Number.isNaN(Date.parse(pub.datePublished))) {
      return Date.parse(pub.datePublished);
    }
    if (pub.dateModified && !Number.isNaN(Date.parse(pub.dateModified))) {
      return Date.parse(pub.dateModified);
    }
    const parsed = parseMonthYear(pub.date);
    if (parsed) return parsed.getTime();
    return 0;
  };

  const sortedPublications = [...publications].sort(
    (a, b) => getPublicationTimestamp(b) - getPublicationTimestamp(a)
  );
  return (
    <section aria-labelledby="publications-heading" className="mt-12">
      <h2
        id="publications-heading"
        className="font-semibold tracking-tight text-black text-xl"
      >
        Publications
      </h2>
      <div className="mt-3 scale-[101%] border-b border-neutral-200" />
      <div className="mt-6 grid grid-cols-3 gap-4">
        {sortedPublications.map((pub) => (
          <article
            key={pub.title}
            className="col-span-3"
            itemScope
            itemType={
              pub.badge === "Research"
                ? "https://schema.org/ScholarlyArticle"
                : "https://schema.org/NewsArticle"
            }
          >
            {pub.released ? (
              <a
                href={pub.link}
                target="_blank"
                aria-label={`Read ${pub.title}`}
              >
                <div className="mt-0 bg-white rounded-xl flex flex-col sm:flex-row sm:justify-between border-neutral-200 border transition-all">
                  <div>
                    <div className="p-4 pb-3">
                      <div className="flex justify-between">
                        <div className="flex gap-1">
                          <h3 className="text-base font-semibold line-clamp-1 tracking-tight">
                            {pub.company}
                          </h3>

                          {pub.publisher ? (
                            <>
                              <span className="text-base font-semibold">-</span>
                              <h3
                                className="text-base font-semibold line-clamp-1 tracking-tight"
                                itemProp="publisher"
                              >
                                {pub.publisher}
                              </h3>
                            </>
                          ) : null}
                        </div>

                        <Badge
                          style={{
                            height: "fit-content",
                            paddingTop: "4px",
                            paddingBottom: "4px",
                          }}
                          className={badgeStyles[pub.badge] || badgeStyles.News}
                        >
                          {pub.badge}
                        </Badge>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between">
                        <p
                          className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80 tracking-tight"
                          itemProp="headline name"
                        >
                          {pub.title}
                        </p>
                        <p
                          className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80"
                          itemProp="datePublished"
                        >
                          {pub.datePublished ? pub.datePublished : pub.date}
                        </p>
                      </div>
                    </div>

                    <div className="h-px w-full bg-neutral-200" />
                    <div className="p-4 pt-3 bg-neutral-100">
                      <p
                        className="mt-2 text-sm sm:text-base leading-6 text-neutral-700/75"
                        itemProp="abstract"
                      >
                        {pub.abstract ? pub.abstract : pub.short}
                      </p>
                      {pub.authors?.map((author, index) => (
                        <meta key={index} itemProp="author" content={author} />
                      ))}
                      <meta
                        itemProp="datePublished"
                        content={pub.datePublished}
                      />
                      <meta
                        itemProp="dateModified"
                        content={pub.dateModified}
                      />
                      <meta itemProp="publisher" content={pub.publisher} />
                      <meta itemProp="url" content={pub.link} />
                    </div>
                  </div>
                </div>
              </a>
            ) : (
              <div className="mt-0 cursor-not-allowed bg-neutral-100/50 p-6 rounded-lg flex flex-col sm:flex-row sm:justify-between border-neutral-200/50 border hover:border-neutral-300/50 hover:bg-neutral-200/60 transition-all">
                <div>
                  <div className="flex justify-between">
                    <h3
                      className="text-base font-semibold"
                      itemProp="publisher"
                    >
                      {pub.company}
                    </h3>
                    <Badge
                      style={{
                        height: "fit-content",
                        paddingTop: "4px",
                        paddingBottom: "4px",
                      }}
                      className={badgeStyles[pub.badge] || badgeStyles.News}
                    >
                      {pub.badge}
                    </Badge>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <p
                      className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80"
                      itemProp="headline name"
                    >
                      {pub.title}
                    </p>
                    <p
                      className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80"
                      itemProp="datePublished"
                    >
                      {pub.date}
                    </p>
                  </div>
                  <p
                    className="mt-2 text-sm sm:text-base leading-6 text-neutral-700/75"
                    itemProp="abstract"
                  >
                    {pub.short}
                  </p>
                  {pub.authors?.map((author, index) => (
                    <meta key={index} itemProp="author" content={author} />
                  ))}
                  <meta itemProp="datePublished" content={pub.datePublished} />
                  <meta itemProp="dateModified" content={pub.dateModified} />
                  <meta itemProp="publisher" content={pub.publisher} />
                  <meta itemProp="url" content={pub.link} />
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
