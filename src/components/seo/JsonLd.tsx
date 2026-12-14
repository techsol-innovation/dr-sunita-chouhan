import React from "react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SpecializationItem,
} from "@/data/doctor-data";
import { ArticleItem } from "@/data/articles-data";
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
        image: `${SITE_URL}/images/dr-sunita-portrait.jpg`,
        description:
          "Dr. Sunita Chouhan (MBBS, MS OB-GYN, F.MAS, FICOG) is a senior Obstetrician, Gynaecologist, Advanced Laparoscopic Surgeon and Infertility Specialist in Indore with 25+ years of clinical experience.",
        telephone: DOCTOR_PROFILE.phoneHref,
        priceRange: "₹800 - ₹1500",
        medicalSpecialty: [
          "Obstetrics",
          "Gynecology",
          "Minimally Invasive Gynecologic Surgery",
          "Reproductive Endocrinology",
        ],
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
            name: "Association of Minimal Access Surgeons of India (AMASI)",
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
        "@type": "MedicalScholarlyArticle",
        "@id": `${url}/#article`,
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        mainEntityOfPage: url,
        articleSection: article.category,
        keywords: article.keywords.join(", "),
        image: `${SITE_URL}/images/dr-sunita-portrait.jpg`,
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
