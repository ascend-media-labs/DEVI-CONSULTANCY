interface SeoSchemaProps {
  pageUrl?: string;
  pageTitle?: string;
  pageDescription?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
}

export function SeoSchema({
  pageUrl = "https://deviconsultancy.in/",
  pageTitle = "DEVI CONSULTANCY | Leaders in Quality Construction, Architecture & Valuation",
  pageDescription = "Premier architectural modeling, structural engineering, IBBI registered valuation, and turnkey building construction in Karimnagar, Telangana since 2000.",
  breadcrumbs,
}: SeoSchemaProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor", "ProfessionalService"],
        "@id": "https://deviconsultancy.in/#organization",
        name: "DEVI CONSULTANCY",
        alternateName: [
          "Devi Consultancy",
          "Devi Consultancy Karimnagar",
          "Devi Construction & Valuation",
          "Devi Consultants Telangana"
        ],
        url: "https://deviconsultancy.in",
        logo: {
          "@type": "ImageObject",
          url: "https://deviconsultancy.in/logo.jpg",
          width: 512,
          height: 512,
          caption: "DEVI CONSULTANCY Official Logo"
        },
        image: "https://deviconsultancy.in/logo.jpg",
        description: pageDescription,
        telephone: "+91-94401-33003",
        email: "deviconsultancyofficial@gmail.com",
        foundingDate: "2000",
        priceRange: "$$",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, Cheque, Bank Transfer, UPI",
        address: {
          "@type": "PostalAddress",
          streetAddress: "8-3-245/D/C/6, Venkateshwara Colony, Road No. 4, Near Siddhartha High School, Bhagathnagar",
          addressLocality: "Karimnagar",
          addressRegion: "Telangana",
          postalCode: "505001",
          addressCountry: "IN"
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.4386,
          longitude: 79.1288
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "21:00"
          }
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-94401-33003",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "te", "hi"]
          }
        ],
        sameAs: [
          "https://www.facebook.com/share/1PbqMSxUua/?mibextid=wwXIfr",
          "https://www.instagram.com/deviconsultancyknr",
          "https://wa.me/919440133003"
        ],
        areaServed: [
          { "@type": "AdministrativeArea", name: "Telangana" },
          { "@type": "City", name: "Karimnagar" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Warangal" },
          { "@type": "City", name: "Nizamabad" },
          { "@type": "City", name: "Ramagundam" }
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Consultancy & Construction Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Architectural 2D & 3D CAD / BIM Modeling"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Structural Engineering & Earthquake Resistant Design"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "IBBI & Govt Registered Bank Valuation & Estimation"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Turnkey Construction Execution & Project Management"
              }
            }
          ]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://deviconsultancy.in/#website",
        url: "https://deviconsultancy.in",
        name: "DEVI CONSULTANCY",
        alternateName: "Devi Consultancy Telangana",
        publisher: {
          "@id": "https://deviconsultancy.in/#organization"
        },
        inLanguage: "en-IN"
      },
      {
        "@type": "SiteNavigationElement",
        "@id": "https://deviconsultancy.in/#navigation",
        name: [
          "Home",
          "About Us",
          "Core Services",
          "Project Portfolio",
          "Achievements",
          "Client Reviews",
          "Contact Us"
        ],
        url: [
          "https://deviconsultancy.in/",
          "https://deviconsultancy.in/about",
          "https://deviconsultancy.in/services",
          "https://deviconsultancy.in/projects",
          "https://deviconsultancy.in/achievements",
          "https://deviconsultancy.in/testimonials",
          "https://deviconsultancy.in/contact"
        ]
      },
      ...(breadcrumbs
        ? [
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbs.map((crumb, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: crumb.name,
                item: crumb.url
              }))
            }
          ]
        : [])
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
