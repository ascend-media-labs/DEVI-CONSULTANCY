import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | DEVI CONSULTANCY — 26+ Years Engineering Excellence" },
      {
        name: "description",
        content:
          "Learn about DEVI CONSULTANCY's 26+ years journey since 2000 in Karimnagar, Telangana. Meet our leadership team Er. S. Revanth and Er. Vr. Karthikk Sabbani, certified IBBI valuers and structural designers.",
      },
      {
        name: "keywords",
        content:
          "About Devi Consultancy, Er. S. Revanth, Er. Vr. Karthikk Sabbani, civil engineering Karimnagar, IBBI registered valuer Telangana, structural engineer Karimnagar, construction company history Telangana",
      },
      { property: "og:title", content: "About Us | DEVI CONSULTANCY — 26+ Years Engineering Excellence" },
      {
        property: "og:description",
        content:
          "Established in 2000, Devi Consultancy is Karimnagar's premier architectural, structural engineering, and IBBI valuation firm.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/about" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About DEVI CONSULTANCY — Leaders in Quality Construction" },
      {
        name: "twitter:description",
        content:
          "26+ Years of certified civil engineering, structural design, and IBBI valuation in Karimnagar, Telangana.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/about" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)]">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/about"
        pageTitle="About Us | DEVI CONSULTANCY"
        pageDescription="Learn about DEVI CONSULTANCY's 26+ years journey since 2000 in Karimnagar, Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "About Us", url: "https://deviconsultancy.in/about" },
        ]}
      />
      <About isDedicatedPage={true} />
    </div>
  );
}

