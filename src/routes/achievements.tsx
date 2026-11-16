import { createFileRoute } from "@tanstack/react-router";
import { Achievements } from "@/components/site/Achievements";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements & Track Record | 2500+ Projects Delivered | DEVI CONSULTANCY" },
      {
        name: "description",
        content:
          "26+ years of engineering excellence, 2500+ completed projects, 15+ Lakh sq ft executed across Telangana with 100% structural precision. Review DEVI CONSULTANCY's official milestones.",
      },
      {
        name: "keywords",
        content:
          "Devi Consultancy achievements, civil engineering milestones Telangana, completed projects Karimnagar, building stability records Telangana",
      },
      { property: "og:title", content: "Achievements & Track Record | DEVI CONSULTANCY" },
      {
        property: "og:description",
        content:
          "26+ years of civil engineering and architectural excellence. Over 2500 projects delivered with zero structural compromises.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/achievements" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Milestones & Track Record | DEVI CONSULTANCY" },
      {
        name: "twitter:description",
        content:
          "Established in 2000. 2500+ residential, commercial, and institutional projects completed across Telangana.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/achievements" },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)]">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/achievements"
        pageTitle="Achievements & Track Record | DEVI CONSULTANCY"
        pageDescription="26+ years of engineering excellence, 2500+ completed projects, 15+ Lakh sq ft executed across Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "Achievements", url: "https://deviconsultancy.in/achievements" },
        ]}
      />
      <Achievements />
    </div>
  );
}

