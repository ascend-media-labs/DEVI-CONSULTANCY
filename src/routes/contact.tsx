import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { SeoSchema } from "@/components/site/SeoSchema";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Book Consultation | DEVI CONSULTANCY Karimnagar" },
      {
        name: "description",
        content:
          "Contact DEVI CONSULTANCY in Karimnagar, Telangana. Call +91 94401 33003, chat on WhatsApp, or send project inquiries for architectural design, structural engineering, and IBBI bank valuation consultation.",
      },
      {
        name: "keywords",
        content:
          "Contact Devi Consultancy, Devi Consultancy phone number, Devi Consultancy office address Karimnagar, book construction consultation Telangana, WhatsApp Devi Consultancy, bank valuation contact Karimnagar",
      },
      { property: "og:title", content: "Contact Us | DEVI CONSULTANCY Karimnagar" },
      {
        property: "og:description",
        content:
          "Schedule an architectural, structural design, or bank valuation consultation with our certified civil engineers in Karimnagar.",
      },
      { property: "og:url", content: "https://deviconsultancy.in/contact" },
      { property: "og:image", content: "https://deviconsultancy.in/logo.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Get In Touch | DEVI CONSULTANCY" },
      {
        name: "twitter:description",
        content:
          "Direct phone +91 94401 33003 and WhatsApp consultation for projects across Karimnagar and Telangana.",
      },
      { name: "twitter:image", content: "https://deviconsultancy.in/logo.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://deviconsultancy.in/contact" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mt-20 min-h-[calc(100vh-5rem)] flex flex-col justify-center py-2 sm:py-3">
      <SeoSchema
        pageUrl="https://deviconsultancy.in/contact"
        pageTitle="Contact Us | DEVI CONSULTANCY"
        pageDescription="Get in touch with DEVI CONSULTANCY for architectural design, structural engineering, and bank valuation in Telangana."
        breadcrumbs={[
          { name: "Home", url: "https://deviconsultancy.in/" },
          { name: "Contact Us", url: "https://deviconsultancy.in/contact" },
        ]}
      />
      <Contact />
    </div>
  );
}

