import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Projects } from "@/components/site/Projects";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Achievements } from "@/components/site/Achievements";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DEVI CONSULTANCY | Leaders in Quality Construction, Architecture & Valuation" },
      {
        name: "description",
        content:
          "DEVI CONSULTANCY — Premier architectural modeling, structural engineering, IBBI registered valuation, and turnkey building construction in Karimnagar, Telangana since 2000. 26+ years of excellence, 2500+ projects completed.",
      },
      {
        name: "keywords",
        content:
          "Devi Consultancy, Devi Consultancy Karimnagar, construction company in Karimnagar, structural engineers in Telangana, architects in Karimnagar, IBBI registered valuers Telangana, bank estimation Karimnagar, Vastu compliant building construction, civil engineering consultancy Telangana, turnkey construction Karimnagar",
      },
      { property: "og:title", content: "DEVI CONSULTANCY | Leaders in Quality Construction, Architecture & Valuation" },
      {
        property: "og:description",
        content:
          "Premier architectural modeling, structural engineering, IBBI valuation, and turnkey construction in Telangana. Established in 2000 with 2500+ completed projects.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DEVI CONSULTANCY" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DEVI CONSULTANCY | Leaders in Quality Construction & Infrastructure" },
      {
        name: "twitter:description",
        content:
          "26+ Years of engineering excellence, 2500+ projects completed across Telangana. Vastu-compliant architecture, structural engineering & IBBI valuation.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <SeoSchema
        pageUrl="https://deviconsultancy.in/"
        pageTitle="DEVI CONSULTANCY | Leaders in Quality Construction, Architecture & Valuation"
        pageDescription="Premier architectural modeling, structural engineering, IBBI registered valuation, and turnkey building construction in Karimnagar, Telangana since 2000."
      />
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Achievements />
      <Testimonials />
      <Contact />
    </div>
  );
}
