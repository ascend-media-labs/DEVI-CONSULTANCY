import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/site/Services";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Core Services | Architecture, Structural Design & Valuation | DEVI CONSULTANCY" },
      {
        name: "description",
        content:
          "Explore DEVI CONSULTANCY's 8 comprehensive services: 2D & 3D architectural CAD/BIM modeling, earthquake-resistant structural engineering, interior & exterior design, IBBI bank estimation & valuation, surveying, and turnkey construction in Telangana.",
      },
      {
        name: "keywords",
        content:
          "Devi Consultancy services, architectural modeling Karimnagar, structural engineering designs, IBBI bank valuation, bank estimation reports, turnkey construction Telangana, Vastu design consultant, building permissions Telangana",
      },
      { property: "og:title", content: "Core Services | Architecture, Structural Design & Valuation | DEVI CONSULTANCY" },
      {
        property: "og:description",
        content:
          "Full-spectrum architectural, structural, and bank valuation services with Vastu compliance across Karimnagar and Telangana.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/services" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Construction, Design & Valuation Services | DEVI CONSULTANCY" },
      {
        name: "twitter:description",
        content:
          "Expert 2D/3D CAD architecture, structural analysis (STAAD.Pro), IBBI valuations, and turnkey project delivery.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/services" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)]">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/services"
        pageTitle="Core Services | DEVI CONSULTANCY"
        pageDescription="Comprehensive construction services: architectural modeling, structural design, bank valuation, and turnkey execution in Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "Services", url: "https://deviconsultancy.in/services" },
        ]}
      />
      <Services />
    </div>
  );
}

