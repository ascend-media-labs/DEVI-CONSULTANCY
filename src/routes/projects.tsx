import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/site/Projects";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Portfolio & Projects | Residential, Commercial, Institutions | DEVI CONSULTANCY" },
      {
        name: "description",
        content:
          "Browse DEVI CONSULTANCY's portfolio of 2500+ completed projects across Telangana: luxury residential villas, multi-storey commercial complexes, convention halls, institutional edifices, and healthcare facilities.",
      },
      {
        name: "keywords",
        content:
          "Devi Consultancy projects, construction portfolio Karimnagar, residential villas Telangana, commercial complex engineering, convention hall design, convention halls Karimnagar, institutional projects Telangana",
      },
      { property: "og:title", content: "Portfolio & Projects | DEVI CONSULTANCY" },
      {
        property: "og:description",
        content:
          "Explore award-winning architectural and structural engineering work across major sectors in Karimnagar and Telangana.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/projects" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Project Portfolio | DEVI CONSULTANCY" },
      {
        name: "twitter:description",
        content:
          "Over 2500+ completed projects and 15+ Lakh sq ft executed across Telangana with 100% structural precision.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/projects" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)]">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/projects"
        pageTitle="Portfolio & Projects | DEVI CONSULTANCY"
        pageDescription="Browse DEVI CONSULTANCY's portfolio of 2500+ completed projects across Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "Portfolio", url: "https://deviconsultancy.in/projects" },
        ]}
      />
      <Projects />
    </div>
  );
}

