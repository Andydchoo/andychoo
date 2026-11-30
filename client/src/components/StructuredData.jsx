import React from "react";
import { projects } from "../data/projects";
import { skillGroups } from "./Skills";

// Nothing here shows on the page. It's a hidden summary of the site, written in
// a format (schema.org JSON-LD) that Google, Bing and AI search tools read to
// learn who I am, what I do and which profiles are mine.
//
// Projects and skills are read from the same lists the page uses, so they
// stay up to date on their own. Edit the "person" block below when my title,
// profiles or credentials change.
//
// Check it with https://search.google.com/test/rich-results

const SITE = "https://andychoo.com/";
const PERSON_ID = SITE + "#person";

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Andy Choo",
  alternateName: "Andrew Choo",
  url: SITE,
  image: SITE + "assets/headshot.jpg",
  jobTitle: "Software Engineer",
  description:
    "Software engineer focused on cloud and AI. AWS Certified Cloud Practitioner and LPL Financial hackathon winner.",
  // My other profiles. This is how search engines tie them to this site.
  sameAs: [
    "https://www.linkedin.com/in/andychoo",
    "https://github.com/Andydchoo",
  ],
  knowsAbout: [
    "Cloud computing",
    "Artificial intelligence",
    ...skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "AWS Certified Cloud Practitioner",
      credentialCategory: "certification",
      url: "https://www.credly.com/badges/fded1785-70aa-4574-ac1f-d1b86619e15e",
      recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
    },
  ],
  award: [
    "“Startup We’d Buy Tomorrow” award, LPL Financial University Hackathon, October 2026",
  ],
};

// One entry per project shown on the site
function projectEntry(project) {
  const builtWith = project.facts.find(([label]) => label === "Built with");
  return {
    "@type": project.sourceUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: project.title,
    description: project.description,
    url: project.demoUrl || undefined,
    codeRepository: project.sourceUrl || undefined,
    image: project.imageUrl ? SITE + project.imageUrl : undefined,
    keywords: builtWith ? builtWith[1] : undefined,
    author: { "@id": PERSON_ID },
  };
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE + "#website",
      url: SITE,
      name: "Andy Choo",
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": SITE + "#profilepage",
      url: SITE,
      name: "Andy Choo | Software Engineer, Cloud & AI",
      isPartOf: { "@id": SITE + "#website" },
      mainEntity: { "@id": PERSON_ID },
    },
    person,
    {
      "@type": "ItemList",
      "@id": SITE + "#projects",
      name: "Projects by Andy Choo",
      itemListElement: projects
        .filter((project) => !project.hidden)
        .map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: projectEntry(project),
        })),
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text in a project can end the script tag early
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
