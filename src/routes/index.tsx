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
import { DEFAULT_OG_IMAGE, SEO_PAGES, SITE_NAME } from "@/lib/seo";

const seo = SEO_PAGES.home;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { name: "keywords", content: seo.keywords },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:url", content: seo.url },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: seo.url }],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <SeoSchema
        pageUrl={seo.url}
        pageTitle={seo.title}
        pageDescription={seo.description}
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
