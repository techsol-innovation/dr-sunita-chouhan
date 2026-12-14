export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://drsunitachouhan.in";

export const SITE_NAME = "Dr. Sunita Chouhan — Obstetrics, Gynaecology & Laparoscopic Care";

export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

/**
 * Share image for every page. A page that sets its own `openGraph` replaces the
 * layout's whole object (and drops the file-convention image), so those pages
 * spread this in.
 */
export const OG_IMAGES = [
  {
    url: "/images/dr-sunita-chouhan-og.jpg",
    width: 1200,
    height: 630,
    alt: "Dr. Sunita Chouhan, Obstetrician & Gynaecologist in Indore",
  },
];

/** Page-specific Twitter card that matches the page's own title. */
export function twitterCard(title: string, description: string) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    images: OG_IMAGES,
  };
}

export const CORE_LOCAL_KEYWORDS = [
  "Dr. Sunita Chouhan",
  "Dr Sunita Chouhan Indore",
  "Gynecologist in Indore",
  "Best Gynecologist in Indore",
  "Obstetrician Kokilaben Hospital Indore",
  "Laparoscopic Surgeon Indore",
  "Gynaec Laparoscopy Indore",
  "High Risk Pregnancy Specialist Indore",
  "Infertility Specialist Indore",
  "Women's Care Clinic Vijay Nagar Indore",
  "Hysteroscopy Specialist Indore",
  "PCOS Treatment Indore",
];
