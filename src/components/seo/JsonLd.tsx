import React from "react";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";
import { HOME_FAQS } from "@/data/faqs";

export function JsonLd() {
  const baseUrl = COMPANY_INFO.contact.websiteUrl.replace(/\/+$/, "");

  // 1. Organization & ProfessionalService / LocalBusiness Schema
  const professionalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": baseUrl + "/#localbusiness",
    name: COMPANY_INFO.name,
    alternateName: [
      COMPANY_INFO.shortName,
      "Blue Sphere Facilities Management",
      "Blue Sphere FZCO",
      "Blue Sphere FM Dubai",
    ],
    legalName: COMPANY_INFO.name,
    url: baseUrl + "/",
    logo: baseUrl + "/logo-horizontal.webp",
    image: baseUrl + "/images/dubai-commercial-facility-management-hero.webp",
    description:
      "BLUE SPHERE FACILITIES MANAGEMENT – FZCO is a licensed Dubai Silicon Oasis Free Zone Company specializing in Integrated Facilities Management (IFM), Strategic FM Advisory, Asset Condition Surveys, and Operational Governance across the UAE.",
    email: COMPANY_INFO.contact.email,
    telephone: COMPANY_INFO.contact.telephoneRaw,
    priceRange: "$$$$",
    currenciesAccepted: "AED, USD",
    paymentAccepted: "Bank Transfer, Cheque, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.address.building + ", " + COMPANY_INFO.address.hub,
      addressLocality: COMPANY_INFO.address.area,
      addressRegion: COMPANY_INFO.address.emirate,
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.1181,
      longitude: 55.3773,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Abu Dhabi" },
      { "@type": "City", name: "Sharjah" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    knowsAbout: [
      "Integrated Facilities Management (IFM)",
      "Facility Management Advisory & Consultancy",
      "Asset Condition Surveys Dubai",
      "Snagging & Building Handover Oversight",
      "RERA Lifecycle Reserve Fund Studies",
      "CAFM / CMMS Administration",
      "24/7 Facility Helpdesk Operations",
      "Dubai Civil Defense (DCD) Compliance",
      "Dubai Municipality Health & Safety Controls",
      "ISO 41001 Facility Management Systems",
      "ISO 45001 Occupational Health & Safety",
      "ISO 14001 Environmental Management",
      "Preventive & Predictive Maintenance (PPM)",
      "DEWA Energy & Water Efficiency Audits",
      "Annual Maintenance Contract (AMC) Governance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "UAE Facilities Management & Strategic Advisory Services",
      itemListElement: SERVICES_DATA.map((service, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: baseUrl + "/services/" + service.slug + "/",
        },
      })),
    },
  };

  // 2. WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": baseUrl + "/#website",
    name: "Blue Sphere Facilities Management FZCO",
    alternateName: "Blue Sphere FM Dubai",
    url: baseUrl + "/",
    description: COMPANY_INFO.tagline,
    publisher: {
      "@id": baseUrl + "/#localbusiness",
    },
    inLanguage: "en-AE",
  };

  // 3. FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

