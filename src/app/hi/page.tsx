import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { DOCTOR_PROFILE } from "@/data/doctor-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqPageJsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl, OG_IMAGES, twitterCard } from "@/lib/seo-config";

// Hindi landing page for Hindi-language searches such as
// "इंदौर में स्त्री रोग विशेषज्ञ". Links lead to the detailed English pages.

export const metadata: Metadata = {
  title: { absolute: "इंदौर में स्त्री रोग विशेषज्ञ | डॉ. सुनीता चौहान" },
  description:
    "डॉ. सुनीता चौहान (MS, F.MAS, FICOG), कोकिलाबेन अस्पताल इंदौर में स्त्री रोग विशेषज्ञ और लेप्रोस्कोपिक सर्जन। 22+ वर्ष का अनुभव। अपॉइंटमेंट: +91 98260 66765",
  alternates: {
    canonical: canonicalUrl("/hi"),
    languages: {
      "en-IN": canonicalUrl("/"),
      "hi-IN": canonicalUrl("/hi"),
      "x-default": canonicalUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: canonicalUrl("/hi"),
    title: "इंदौर में स्त्री रोग विशेषज्ञ | डॉ. सुनीता चौहान",
    description:
      "कोकिलाबेन अस्पताल इंदौर में स्त्री रोग विशेषज्ञ और लेप्रोस्कोपिक सर्जन, 22+ वर्ष का अनुभव।",
    images: OG_IMAGES,
  },
};

const SERVICES: { label: string; href: string }[] = [
  { label: "लेप्रोस्कोपिक (दूरबीन) सर्जरी", href: "/specializations/laparoscopic-surgery" },
  { label: "बच्चेदानी का ऑपरेशन (हिस्टेरेक्टॉमी)", href: "/treatments/laparoscopic-hysterectomy-indore" },
  { label: "रसौली / फाइब्रॉइड का इलाज", href: "/treatments/fibroid-treatment-indore" },
  { label: "अंडाशय की गांठ (ओवेरियन सिस्ट)", href: "/treatments/ovarian-cyst-treatment-indore" },
  { label: "हाई-रिस्क प्रेगनेंसी", href: "/specializations/high-risk-pregnancy" },
  { label: "नॉर्मल और दर्द-रहित डिलीवरी", href: "/treatments/normal-delivery-indore" },
  { label: "बांझपन का इलाज और IUI", href: "/specializations/infertility-treatment" },
  { label: "PCOS और अनियमित पीरियड्स", href: "/specializations/pcos-menstrual-health" },
  { label: "हिस्टेरोस्कोपी", href: "/specializations/hysteroscopy" },
  { label: "मेनोपॉज़ और बच्चेदानी का खिसकना", href: "/specializations/menopause-preventive-care" },
  { label: "पैप स्मीयर और कैंसर जाँच", href: "/specializations/preventive-screening" },
];

const CLINICS = [
  {
    name: "कोकिलाबेन धीरूभाई अंबानी अस्पताल, इंदौर",
    address: "नं. 1, BCM एस्टेट, श्री बादलचंद मेहता मार्ग, तुलसी नगर, निपानिया, इंदौर 452010",
    time: "सोम – शनि • सुबह 10:00 – शाम 6:00 (सर्जरी के अनुसार बदल सकता है)",
    href: "/locations/gynecologist-nipania-indore",
  },
  {
    name: "वीमेंस केयर क्लिनिक, विजय नगर",
    address: "203, अंकुर एली, सत्य साईं चौराहा (HDFC बैंक के ऊपर), स्कीम नं. 54, विजय नगर, इंदौर 452010",
    time: "सुबह 10:30 – दोपहर 1:30 (आने से पहले फ़ोन करें)",
    href: "/locations/gynecologist-vijay-nagar-indore",
  },
];

const FAQS = [
  {
    question: "डॉ. सुनीता चौहान से अपॉइंटमेंट कैसे लें?",
    answer:
      "+91 98260 66765 पर कॉल या WhatsApp करें। कोकिलाबेन अस्पताल की हेल्पलाइन +91-731-4811111 है।",
  },
  {
    question: "दूरबीन (लेप्रोस्कोपिक) ऑपरेशन के बाद कितने दिन अस्पताल में रहना पड़ता है?",
    answer:
      "ज़्यादातर मरीज़ 24 से 48 घंटे में घर चली जाती हैं और 1–2 हफ़्ते में हल्का काम शुरू कर देती हैं।",
  },
  {
    question: "क्या हर रसौली (फाइब्रॉइड) का ऑपरेशन ज़रूरी है?",
    answer:
      "नहीं। छोटी और बिना तकलीफ़ वाली रसौली पर अक्सर सिर्फ़ नज़र रखी जाती है। ज़्यादा ब्लीडिंग, दर्द या गर्भधारण में दिक्कत होने पर इलाज की ज़रूरत होती है।",
  },
  {
    question: "क्या देवास, उज्जैन या धार से आकर इलाज करा सकते हैं?",
    answer:
      "हाँ। आने से पहले कॉल या WhatsApp करके समय तय कर लें, या पहले ऑनलाइन वीडियो कंसल्टेशन ले सकती हैं।",
  },
];

export default function HindiHomePage() {
  return (
    <div lang="hi" className="bg-alabaster py-14 sm:py-20">
      <FaqPageJsonLd faqs={FAQS} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-sans text-sm text-ink-muted">
          <Link href="/" className="underline-offset-4 hover:text-emerald-teal hover:underline">
            Read in English
          </Link>
        </p>

        <h1 className="mt-4 font-serif text-[34px] leading-[1.2] text-emerald-teal sm:text-5xl">
          इंदौर में स्त्री रोग विशेषज्ञ और लेप्रोस्कोपिक सर्जन — डॉ. सुनीता चौहान
        </h1>
        <p className="mt-5 max-w-3xl font-sans text-base leading-relaxed text-ink-secondary sm:text-lg">
          डॉ. सुनीता चौहान ({DOCTOR_PROFILE.credentials}) कोकिलाबेन धीरूभाई अंबानी
          अस्पताल, इंदौर में प्रसूति और स्त्री रोग विभाग की लीड कंसल्टेंट हैं।
          उन्हें 22 वर्ष से ज़्यादा का अनुभव है और वे 2002 से विजय नगर में
          वीमेंस केयर क्लिनिक चला रही हैं।
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <BookingTriggerButton label="अपॉइंटमेंट बुक करें" />
          <a
            href={`tel:${DOCTOR_PROFILE.phoneHref}`}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-emerald-teal hover:text-rose-terracotta"
          >
            <Phone className="h-4 w-4" />
            {DOCTOR_PROFILE.phoneDisplay}
          </a>
        </div>

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-emerald-teal">इलाज और सेवाएँ</h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="flex items-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 font-sans text-[15px] text-ink-primary shadow-sm transition-colors hover:text-rose-terracotta"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-emerald-teal">कहाँ मिलें</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CLINICS.map((c) => (
              <div key={c.href} className="rounded-[24px] border border-emerald-teal/12 bg-white p-6">
                <h3 className="font-serif text-xl text-emerald-teal">{c.name}</h3>
                <p className="mt-3 flex items-start gap-2.5 font-sans text-sm text-ink-secondary">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                  {c.address}
                </p>
                <p className="mt-2 flex items-start gap-2.5 font-sans text-sm text-ink-secondary">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-teal" />
                  {c.time}
                </p>
                <Link
                  href={c.href}
                  className="mt-4 inline-block font-sans text-sm font-semibold text-emerald-teal hover:text-rose-terracotta"
                >
                  पूरी जानकारी →
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-5 font-sans text-sm text-ink-secondary">
            आपात स्थिति में कोकिलाबेन अस्पताल इमरजेंसी: {DOCTOR_PROFILE.hospitalEmergencyDisplay} (24x7)
          </p>
        </section>

        <section className="mt-14">
          <h2 className="mb-5 font-serif text-3xl text-emerald-teal">अक्सर पूछे जाने वाले सवाल</h2>
          <FaqAccordion items={FAQS} />
        </section>
      </div>
    </div>
  );
}
