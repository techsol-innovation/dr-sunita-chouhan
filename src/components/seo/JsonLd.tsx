import React from "react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  PROCEDURES_PERFORMED,
  SOCIAL_LINKS,
  SPECIALIZATIONS,
  SpecializationItem,
} from "@/data/doctor-data";

// Indore and the nearby cities whose patients travel to Indore for care.
const AREA_SERVED_CITIES = [
  "Indore",
  "Dewas",
  "Ujjain",
  "Dhar",
  "Khargone",
  "Mhow",
  "Pithampur",
];
import { ArticleItem } from "@/data/articles-data";
import type {
  LocationPage,
  QaItem,
  TreatmentItem,
} from "@/data/treatments-data";
import { canonicalUrl, SITE_URL } from "@/lib/seo-config";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalEntityJsonLd() {
  const kdah = CLINIC_LOCATIONS[0];
  const womensCare = CLINIC_LOCATIONS[1];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${DOCTOR_PROFILE.name} — Obstetrics, Gynaecology & Laparoscopic Care`,
        inLanguage: "en-IN",
      },
      {
        "@type": "Physician",
        "@id": `${SITE_URL}/#physician`,
        name: DOCTOR_PROFILE.name,
        url: SITE_URL,
        image: `${SITE_URL}/images/dr-sunita-chouhan.png`,
        description:
          "Dr. Sunita Chouhan (MBBS, MS OB-GYN, F.MAS, FICOG) is a senior Obstetrician, Gynaecologist, Advanced Laparoscopic Surgeon and Infertility Specialist in Indore with 22+ years of clinical experience.",
        jobTitle: DOCTOR_PROFILE.designation,
        telephone: DOCTOR_PROFILE.phoneHref,
        priceRange: "₹800 - ₹1500",
        isAcceptingNewPatients: true,
        knowsLanguage: DOCTOR_PROFILE.languages,
        // Main practice address, so local searches can tie the doctor to Indore.
        address: {
          "@type": "PostalAddress",
          streetAddress: kdah.streetAddress,
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          postalCode: kdah.postalCode,
          addressCountry: "IN",
        },
        areaServed: [
          ...AREA_SERVED_CITIES.map((name) => ({ "@type": "City", name })),
          { "@type": "State", name: "Madhya Pradesh" },
        ],
        sameAs: [
          DOCTOR_PROFILE.kdahOfficialPortal,
          ...SOCIAL_LINKS.map((s) => s.url).filter(Boolean),
        ],
        medicalSpecialty: [
          "Obstetrics",
          "Gynecology",
          "Minimally Invasive Gynecologic Surgery",
          "Reproductive Endocrinology",
        ],
        knowsAbout: [
          ...SPECIALIZATIONS.map((s) => s.title),
          ...PROCEDURES_PERFORMED,
        ],
        availableService: SPECIALIZATIONS.map((s) => ({
          "@type": "MedicalProcedure",
          name: s.title,
          url: canonicalUrl(`/specializations/${s.slug}`),
        })),
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "MBBS (MGM Medical College, Indore, 1996)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "MS Obstetrics & Gynaecology (GRMC, Gwalior, 2001)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "fellowship",
            name: "F.MAS — Fellowship in Minimal Access Surgery (2014)",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "fellowship",
            name: "FICOG — Fellow of Indian College of Obstetrics & Gynaecology",
          },
        ],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Mahatma Gandhi Memorial Medical College (MGM), Indore",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Gajara Raja Medical College (GRMC), Gwalior",
          },
        ],
        memberOf: [
          {
            "@type": "Organization",
            name: "Federation of Obstetric and Gynaecological Societies of India (FOGSI)",
          },
          {
            "@type": "Organization",
            name: "Indian Medical Association (IMA)",
          },
          {
            "@type": "Organization",
            name: "Indian Association of Gynaecological Endoscopists (IAGE)",
          },
          {
            "@type": "Organization",
            name: "Indian Society for Assisted Reproduction (ISAR)",
          },
        ],
        worksFor: [
          { "@id": `${SITE_URL}/#clinic-kdah` },
          { "@id": `${SITE_URL}/#clinic-womens-care` },
        ],
      },
      {
        "@type": "MedicalClinic",
        "@id": `${SITE_URL}/#clinic-kdah`,
        name: kdah.name,
        url: canonicalUrl("/contact"),
        telephone: kdah.phone,
        medicalSpecialty: ["Obstetrics", "Gynecology"],
        address: {
          "@type": "PostalAddress",
          streetAddress: kdah.streetAddress,
          addressLocality: "Indore",
          addressRegion: "MP",
          postalCode: kdah.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: kdah.coordinates.lat,
          longitude: kdah.coordinates.lng,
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
            ],
            opens: "10:00",
            closes: "18:00",
          },
        ],
      },
      {
        "@type": "MedicalClinic",
        "@id": `${SITE_URL}/#clinic-womens-care`,
        name: womensCare.name,
        logo: `${SITE_URL}/images/brand/logo-mark.png`,
        url: canonicalUrl("/contact"),
        telephone: womensCare.phone,
        medicalSpecialty: ["Obstetrics", "Gynecology"],
        address: {
          "@type": "PostalAddress",
          streetAddress: womensCare.streetAddress,
          addressLocality: "Indore",
          addressRegion: "MP",
          postalCode: womensCare.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: womensCare.coordinates.lat,
          longitude: womensCare.coordinates.lng,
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
            ],
            opens: "10:30",
            closes: "13:30",
          },
        ],
      },
    ],
  };

  return <JsonLd data={graph} />;
}

export function SpecializationJsonLd({
  spec,
}: {
  spec: SpecializationItem;
}) {
  const url = canonicalUrl(`/specializations/${spec.slug}`);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}/#webpage`,
        url,
        name: spec.seoTitle,
        description: spec.seoDescription,
        author: { "@id": `${SITE_URL}/#physician` },
        reviewedBy: { "@id": `${SITE_URL}/#physician` },
        about: {
          "@type": "MedicalProcedure",
          name: spec.title,
          description: spec.aeoQuickAnswer,
          howPerformed: spec.procedures.map((p) => p.name).join(", "),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Specializations",
            item: canonicalUrl("/specializations"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: spec.shortTitle,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: spec.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function ArticleJsonLd({ article }: { article: ArticleItem }) {
  const url = canonicalUrl(`/articles/${article.slug}`);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A patient-facing guide, not a research paper.
        "@type": "BlogPosting",
        "@id": `${url}/#article`,
        headline: article.title,
        description: article.seoDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(article.relatedSpecialtySlug
          ? {
              about: {
                "@type": "MedicalProcedure",
                name:
                  SPECIALIZATIONS.find(
                    (s) => s.slug === article.relatedSpecialtySlug
                  )?.title ?? article.category,
              },
            }
          : {}),
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        mainEntityOfPage: url,
        articleSection: article.category,
        keywords: article.keywords.join(", "),
        image: `${SITE_URL}/images/dr-sunita-chouhan.png`,
        author: { "@id": `${SITE_URL}/#physician` },
        publisher: {
          "@type": "Organization",
          name: `${DOCTOR_PROFILE.name} — Women's Care Indore`,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Articles",
            item: canonicalUrl("/articles"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: url,
          },
        ],
      },
      ...(article.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return <JsonLd data={data} />;
}

export function FaqPageJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLd data={data} />;
}

function faqPage(faqs: QaItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function TreatmentJsonLd({
  treatment,
  specialtyName,
}: {
  treatment: TreatmentItem;
  specialtyName: string;
}) {
  const url = canonicalUrl(`/treatments/${treatment.slug}`);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}/#webpage`,
        url,
        name: treatment.seoTitle,
        description: treatment.seoDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#physician` },
        reviewedBy: { "@id": `${SITE_URL}/#physician` },
        about: {
          "@type": "MedicalProcedure",
          name: treatment.shortName,
          description: treatment.quickAnswer,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: specialtyName,
            item: canonicalUrl(`/specializations/${treatment.specialtySlug}`),
          },
          { "@type": "ListItem", position: 3, name: treatment.shortName, item: url },
        ],
      },
      faqPage(treatment.faqs),
    ],
  };
  return <JsonLd data={data} />;
}

export function LocationJsonLd({ location }: { location: LocationPage }) {
  const url = canonicalUrl(`/locations/${location.slug}`);
  const clinicId =
    location.clinicId === "kdah" ? "clinic-kdah" : "clinic-womens-care";
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}/#webpage`,
        url,
        name: location.seoTitle,
        description: location.seoDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#${clinicId}` },
        mentions: { "@id": `${SITE_URL}/#physician` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: canonicalUrl("/contact"),
          },
          { "@type": "ListItem", position: 3, name: location.area, item: url },
        ],
      },
      faqPage(location.faqs),
    ],
  };
  return <JsonLd data={data} />;
}