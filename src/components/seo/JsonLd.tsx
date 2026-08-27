export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://elitempire.in/#organization",
    "name": "Elitempire",
    "alternateName": ["Elitempire Studio", "Elitempire Software Studio"],
    "url": "https://elitempire.in",
    "logo": "https://elitempire.in/logo-red-transparent.png",
    "image": "https://elitempire.in/logo-red-transparent.png",
    "description": "Elitempire is a high-performance software engineering studio by Anshul Bhardwaj & Ria Sekhri. We build apps, web applications, custom software, and SaaS platforms.",
    "founder": [
      {
        "@type": "Person",
        "name": "Anshul Bhardwaj",
        "jobTitle": "Full-Stack Developer & Software Architect",
        "sameAs": [
          "https://github.com/anshulbhrdwaj/",
          "https://www.linkedin.com/company/elitempire-in"
        ]
      },
      {
        "@type": "Person",
        "name": "Ria Sekhri",
        "jobTitle": "UI/UX & Product Engineer",
        "sameAs": [
          "https://www.linkedin.com/company/elitempire-in"
        ]
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
      "addressRegion": "Delhi NCR / Bengaluru"
    },
    "knowsAbout": [
      "Web Applications",
      "SaaS Platforms",
      "Custom Software Development",
      "Mobile Apps",
      "Next.js Engineering",
      "React Native Apps",
      "UI/UX Design Systems",
      "Cloud Infrastructure"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Software Engineering Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Web Apps & SaaS Platforms",
            "description": "Custom high-performance web applications and SaaS platforms engineered for scale."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Mobile Apps & Software Systems",
            "description": "iOS, Android, and cross-platform native software development."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Systems Architecture & REST APIs",
            "description": "Enterprise software design, high-concurrency architecture, and cloud infrastructure."
          }
        }
      ]
    },
    "sameAs": [
      "https://www.instagram.com/elitempire.in/",
      "https://x.com/Elitempire_",
      "https://www.reddit.com/user/elitempire/",
      "https://www.linkedin.com/company/elitempire-in",
      "https://github.com/anshulbhrdwaj/"
    ],
    "priceRange": "$$$$"
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://elitempire.in/#website",
    "url": "https://elitempire.in",
    "name": "Elitempire",
    "description": "High-performance software engineering studio building apps, web applications, custom software, and SaaS platforms.",
    "publisher": {
      "@id": "https://elitempire.in/#organization"
    },
    "inLanguage": "en-US"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
