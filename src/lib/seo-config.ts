export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://drsunitachouhan.in";

export const SITE_NAME = "Dr. Sunita Chouhan — Obstetrics, Gynaecology & Laparoscopic Care";

export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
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
