import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  PHONE_DISPLAY,
  PHONE_INTL,
  EMAIL,
  CLINIC_ADDRESS,
  CLINIC_LAT,
  CLINIC_LNG,
  GOOGLE_MAPS_URL,
  SOCIAL_LINKS,
} from "./constants";
import type { Treatment } from "./treatments";
import { getTreatmentImage } from "./images";

/**
 * Structured Data (JSON-LD) Generator
 * Conforms to Schema.org, Google Rich Results, and Princeton GEO/AEO standards.
 */

export function getMedicalClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": [
      "MedicalBusiness",
      "DermatologyClinic",
      "HealthAndBeautyBusiness",
    ],
    "@id": `${SITE_URL}/#clinic`,
    name: SITE_NAME,
    alternateName: [
      "The Celebrity Aesthetics",
      "Celebrity Aesthetic Clinic Bangalore",
      "Crown Celebrity Aesthetic Clinic",
    ],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.jpg`,
      width: 1024,
      height: 1024,
      caption: `${SITE_NAME} logo`,
    },
    image: [
      `${SITE_URL}/clinic/clinic-about-treatment-room.jpg`,
      `${SITE_URL}/clinic/clinic-procedure-suite.jpg`,
      `${SITE_URL}/clinic/clinic-consultation-room.jpg`,
      `${SITE_URL}/clinic/clinic-treatment-room-2.jpg`,
    ],
    description:
      "Crown Celebrity Aesthetic is a premier consultation-led hair restoration, trichology, clinical skin, and permanent makeup (PMU) clinic in Jayanagar 9th Block, Bengaluru. Powered by US FDA-approved technology.",
    telephone: `+${PHONE_INTL}`,
    email: EMAIL,
    priceRange: "₹₹ - ₹₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: [
      "Cash",
      "Credit Card",
      "Debit Card",
      "UPI",
      "Net Banking",
      "No-Cost EMI",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "1225, 26th Main Rd, Putlanpalya, Jayanagar 9th Block",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560056",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC_LAT,
      longitude: CLINIC_LNG,
    },
    hasMap: GOOGLE_MAPS_URL,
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
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "Jayanagar, Bengaluru" },
      { "@type": "AdministrativeArea", name: "JP Nagar, Bengaluru" },
      { "@type": "AdministrativeArea", name: "BTM Layout, Bengaluru" },
      { "@type": "AdministrativeArea", name: "Banashankari, Bengaluru" },
      { "@type": "AdministrativeArea", name: "Koramangala, Bengaluru" },
      { "@type": "AdministrativeArea", name: "HSR Layout, Bengaluru" },
      { "@type": "AdministrativeArea", name: "Basavanagudi, Bengaluru" },
      { "@type": "AdministrativeArea", name: "South Bangalore, Bengaluru" },
      { "@type": "AdministrativeArea", name: "Bengaluru, Karnataka" },
    ],
    medicalSpecialty: [
      "Dermatology",
      "Trichology",
      "PlasticSurgery",
      "Cosmetology",
    ],
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: "Growth Factor Concentrate (GFC) Hair Therapy",
      },
      {
        "@type": "MedicalProcedure",
        name: "Platelet-Rich Plasma (PRP) Therapy",
      },
      {
        "@type": "MedicalProcedure",
        name: "FUE & Precision Hair Transplant",
      },
      {
        "@type": "MedicalProcedure",
        name: "US FDA Approved Laser Hair Removal",
      },
      {
        "@type": "MedicalProcedure",
        name: "Clinical Acne & Acne Scar Revision (MNRF)",
      },
      {
        "@type": "MedicalProcedure",
        name: "HydraFacial & Advanced Medi Facials",
      },
      {
        "@type": "MedicalProcedure",
        name: "Permanent Makeup (PMU) & Eyebrow Microblading",
      },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Naziya Baig",
        jobTitle: "Cosmetologist & Trichologist",
      },
      {
        "@type": "Person",
        name: "Reehal Baig",
        jobTitle: "Managing Director",
      },
    ],
    sameAs: [
      SOCIAL_LINKS[0].href,
      GOOGLE_MAPS_URL,
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_TAGLINE,
    publisher: {
      "@id": `${SITE_URL}/#clinic`,
    },
  };
}

export function getMedicalProcedureSchema(treatment: Treatment) {
  const isSurgical = treatment.subCategory === "hair-transplant";
  const isLaser = treatment.subCategory === "laser-hair-removal" || treatment.slug.includes("laser");
  const procedureType = isSurgical
    ? "SurgicalProcedure"
    : isLaser
      ? "NoninvasiveProcedure"
      : "PercutaneousProcedure";

  const bodyLocation =
    treatment.category === "hair"
      ? "Scalp & Hair"
      : treatment.category === "pmu"
        ? (treatment.slug.includes("lip") ? "Lips" : treatment.slug.includes("brow") ? "Eyebrows" : "Face")
        : "Skin & Face";

  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.name,
    headline: `${treatment.name} in Jayanagar, Bengaluru — Crown Celebrity Aesthetic`,
    description: treatment.description,
    procedureType,
    bodyLocation,
    howPerformed: treatment.detail.journey,
    preparation: treatment.detail.whatToExpect,
    followup: treatment.detail.aftercare,
    url: `${SITE_URL}/treatments/${treatment.slug}`,
    image: `${SITE_URL}${getTreatmentImage(treatment).src}`,
    provider: {
      "@id": `${SITE_URL}/#clinic`,
    },
    relevantSpecialty:
      treatment.category === "hair" ? "Trichology" : "Dermatology",
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

