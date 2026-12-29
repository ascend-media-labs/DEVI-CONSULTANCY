import { createFileRoute } from "@tanstack/react-router";
import { Testimonials } from "@/components/site/Testimonials";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SeoSchema } from "@/components/site/SeoSchema";
import { DEFAULT_OG_IMAGE, SEO_PAGES, SITE_URL } from "@/lib/seo";

const seo = SEO_PAGES.testimonials;

export const Route = createFileRoute("/testimonials")({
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
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: seo.url }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)] bg-[#faf8f5]">
      <SeoSchema
        pageUrl={seo.url}
        pageTitle={seo.title}
        pageDescription={seo.description}
        breadcrumbs={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Testimonials", url: seo.url },
        ]}
      />
      <Breadcrumbs currentPage="Testimonials" />
      <Testimonials isDedicatedPage={true} />
    </div>
  );
}
