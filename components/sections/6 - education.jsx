"use server";

const education = [
  {
    name: "Example University",
    location: "City, Country",
    graduation: "2026",
    gpa: "4.000",
    url: "https://example.com",
    extracurriculars: ["Design Club", "Developer Student Group"],
  },
];

export default async function Education() {
  return (
    <section aria-labelledby="education-heading" className="mt-12">
      <h2
        id="education-heading"
        className="font-semibold tracking-tight text-black text-xl"
      >
        Education
      </h2>
      <div className="mt-3 scale-[101%] border-b border-neutral-200" />
      {education.map((school) => (
        <article
          key={school.name}
          className="mt-6"
          itemScope
          itemType="https://schema.org/EducationalOrganization"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between">
            <h3 className="text-base font-semibold">
              <a
                href={school.url}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="name"
                className="hover:text-neutral-600 transition-colors"
              >
                {school.name}
              </a>
            </h3>
            <p
              className="text-base font-semibold"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <span itemProp="addressLocality">{school.location}</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between">
            <p className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80">
              <span itemProp="award">GPA {school.gpa}</span>
            </p>
            <p className="mt-2 text-sm sm:text-base font-medium leading-6 text-neutral-800/80">
              Expected Graduation: <span>{school.graduation}</span>
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
