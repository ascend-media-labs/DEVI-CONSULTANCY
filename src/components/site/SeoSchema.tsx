import { SITE_URL, SITE_NAME } from "@/lib/seo";

interface SeoSchemaProps {
  pageUrl?: string;
  pageTitle?: string;
  pageDescription?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
}

export function SeoSchema({
  pageUrl = `${SITE_URL}/`,
  pageTitle = "Devi Consultancy Architects & Engineers | Top Construction Consultancy in Karimnagar",
  pageDescription = "Best construction consultancy in Karimnagar since 2000. Vastu house planning, architectural design, structural engineering, building plan approvals, and IBBI bank valuations.",
  breadcrumbs,
}: SeoSchemaProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: [
          "DEVI CONSULTANCY",
          "Devi Consultancy Karimnagar",
          "KNR Construction Consultancy",
          "Devi Construction & Valuation",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.jpg`,
          width: 512,
          height: 512,
          caption: "Devi Consultancy Architects & Engineers Official Logo",
        },
        image: `${SITE_URL}/logo.jpg`,
        description: pageDescription,
        telephone: "+91-94401-33003",
        email: "deviconsultancyofficial@gmail.com",
        foundingDate: "2000",
        priceRange: "$$",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, Cheque, Bank Transfer, UPI",
        hasMap: "https://maps.app.goo.gl/WaNvanzcKw4xXP6EA?g_st=ic",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "8-3-245/D/C/6, Venkateshwara Colony, Road No. 4, Near Siddhartha High School, Bhagathnagar",
          addressLocality: "Karimnagar",
          addressRegion: "Telangana",
          postalCode: "505001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.4386,
          longitude: 79.1288,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-94401-33003",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "te", "hi"],
          },
        ],
        sameAs: [
          "https://www.facebook.com/share/1PbqMSxUua/?mibextid=wwXIfr",
          "https://www.instagram.com/deviconsultancyknr",
          "https://wa.me/919440133003",
        ],
        areaServed: [
          { "@type": "City", name: "Karimnagar" },
          { "@type": "AdministrativeArea", name: "Telangana" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Warangal" },
          { "@type": "City", name: "Nizamabad" },
          { "@type": "City", name: "Ramagundam" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Architecture, Engineering & Valuation Services in Karimnagar",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Residential Building Design in Karimnagar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Commercial Building Design in Karimnagar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Architectural Design & 3D Building Elevations",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Structural Engineering & Earthquake-Resistant Design",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Building Plan Approval Consultants in Karimnagar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Bank Building Estimation Services & IBBI Valuation",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Vastu House Planning in Karimnagar",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "Devi Consultancy Karimnagar",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "SiteNavigationElement",
        "@id": `${SITE_URL}/#navigation`,
        name: [
          "Home",
          "About Us",
          "Services",
          "Project Categories",
          "Achievements",
          "Testimonials",
          "Contact Us",
        ],
        url: [
          `${SITE_URL}/`,
          `${SITE_URL}/about`,
          `${SITE_URL}/services`,
          `${SITE_URL}/projects`,
          `${SITE_URL}/achievements`,
          `${SITE_URL}/testimonials`,
          `${SITE_URL}/contact`,
        ],
      },
      ...(breadcrumbs
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbs.map((crumb, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: crumb.name,
                item: crumb.url,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
