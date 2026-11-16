import { createFileRoute } from "@tanstack/react-router";
import { Testimonials } from "@/components/site/Testimonials";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Testimonials & Verified Reviews | DEVI CONSULTANCY" },
      {
        name: "description",
        content:
          "Read verified reviews and feedback from property owners, commercial builders, doctors, and institutions who trust DEVI CONSULTANCY for construction and structural consulting across Telangana.",
      },
      {
        name: "keywords",
        content:
          "Devi Consultancy reviews, client testimonials construction Karimnagar, trusted builder reviews Telangana, structural engineer feedback Karimnagar",
      },
      { property: "og:title", content: "Client Testimonials & Reviews | DEVI CONSULTANCY" },
      {
        property: "og:description",
        content:
          "See what property owners and developers across Telangana share about working with DEVI CONSULTANCY.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/testimonials" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Verified Client Reviews | DEVI CONSULTANCY" },
      {
        name: "twitter:description",
        content:
          "99% Client Satisfaction across 2500+ projects delivered with structural stability and architectural excellence.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/testimonials" },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)]">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/testimonials"
        pageTitle="Client Reviews | DEVI CONSULTANCY"
        pageDescription="Read verified reviews from clients, builders, and property owners across Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "Testimonials", url: "https://deviconsultancy.in/testimonials" },
        ]}
      />
      <Testimonials />
    </div>
  );
}

