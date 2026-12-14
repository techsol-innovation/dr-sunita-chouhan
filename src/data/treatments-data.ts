// Short, keyword-focused pages for individual treatments and clinic locations.
// Each page answers one search intent ("fibroid treatment in Indore") in a few
// hundred words: a direct answer first, then who needs it, how it is done,
// recovery and three FAQs. Keep claims general and verifiable.

export interface QaItem {
  question: string;
  answer: string;
}

export interface TreatmentItem {
  slug: string;
  /** H1 on the page. */
  name: string;
  shortName: string;
  /** Parent specialization slug (for breadcrumbs and cross-links). */
  specialtySlug: string;
  seoTitle: string;
  seoDescription: string;
  /** 2-3 sentence direct answer shown first (AEO / AI answer snippet). */
  quickAnswer: string;
  whoNeedsHeading: string;
  whoNeeds: string[];
  howHeading: string;
  how: string[];
  recovery: string;
  faqs: QaItem[];
}

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: "laparoscopic-hysterectomy-indore",
    name: "Laparoscopic Hysterectomy in Indore",
    shortName: "Laparoscopic Hysterectomy",
    specialtySlug: "laparoscopic-surgery",
    seoTitle: "Laparoscopic Hysterectomy in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Total laparoscopic hysterectomy (TLH) in Indore: uterus removed through small keyhole cuts, less pain, 24–48 hr stay. Dr. Sunita Chouhan, F.MAS.",
    quickAnswer:
      "A laparoscopic hysterectomy removes the uterus through 3–4 small keyhole cuts instead of one large abdominal incision. Dr. Sunita Chouhan (F.MAS) performs Total Laparoscopic Hysterectomy (TLH) at Kokilaben Hospital, Indore, and most women go home within 24–48 hours.",
    whoNeedsHeading: "When is it advised?",
    whoNeeds: [
      "Large or multiple fibroids not suited to other treatment",
      "Heavy bleeding that medicines have not controlled",
      "Adenomyosis or endometriosis with persistent pain",
      "Uterine prolapse or precancerous changes of the uterus or cervix",
    ],
    howHeading: "How it is done",
    how: [
      "Detailed scan and blood tests before surgery",
      "Surgery under general anaesthesia through 3–4 small cuts",
      "Ovaries are kept where safe and appropriate, decided with you",
      "Walking the same or next day; discharge usually in 24–48 hours",
    ],
    recovery:
      "Most women return to light daily work in 1–2 weeks and to full activity in about 4–6 weeks, sooner than after open surgery.",
    faqs: [
      {
        question: "Is laparoscopic hysterectomy safe?",
        answer:
          "It is a well-established operation with less blood loss, less pain and fewer wound problems than open surgery. Every operation has some risk, which Dr. Chouhan explains after examining you and your reports.",
      },
      {
        question: "Will my ovaries be removed?",
        answer:
          "Not necessarily. It depends on your age, reports and the reason for surgery, and is decided together with you before the operation.",
      },
      {
        question: "How long is the hospital stay?",
        answer:
          "Usually 24–48 hours after a total laparoscopic hysterectomy.",
      },
    ],
  },
  {
    slug: "fibroid-treatment-indore",
    name: "Fibroid Treatment in Indore",
    shortName: "Fibroid Treatment",
    specialtySlug: "laparoscopic-surgery",
    seoTitle: "Fibroid Treatment & Removal in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Uterine fibroid treatment in Indore: medicines, laparoscopic myomectomy that keeps the uterus, and hysteroscopic removal. Dr. Sunita Chouhan, F.MAS.",
    quickAnswer:
      "Uterine fibroids are common non-cancerous growths of the uterus. Many only need monitoring. Fibroids causing heavy bleeding, pain, pressure or fertility problems can be removed by laparoscopic myomectomy, which keeps the uterus, or by hysteroscopy when they lie inside the uterine cavity.",
    whoNeedsHeading: "Signs you should get checked",
    whoNeeds: [
      "Heavy or prolonged periods, or anaemia",
      "Pelvic pain or pressure, or frequent urination",
      "A lump or swelling in the lower abdomen",
      "Difficulty conceiving or repeated miscarriage",
    ],
    howHeading: "Treatment options",
    how: [
      "Ultrasound to map the size, number and position of fibroids",
      "Medicines to control bleeding when surgery is not yet needed",
      "Laparoscopic myomectomy: fibroids removed through small cuts, uterus preserved",
      "Hysteroscopic removal for fibroids inside the uterine cavity, with no abdominal cuts",
    ],
    recovery:
      "After laparoscopic myomectomy most women go home in 1–2 days and resume light work in about 2 weeks. After hysteroscopic removal, many go home the same day.",
    faqs: [
      {
        question: "Do all fibroids need surgery?",
        answer:
          "No. Small fibroids without symptoms are usually watched with periodic ultrasound.",
      },
      {
        question: "Can I get pregnant after fibroid removal?",
        answer:
          "Removing fibroids that distort the uterine cavity can improve the chance of pregnancy. Dr. Chouhan will advise how long to wait before trying to conceive.",
      },
      {
        question: "Can fibroids come back?",
        answer:
          "New fibroids can grow after myomectomy, especially in younger women, so follow-up scans are advised.",
      },
    ],
  },
  {
    slug: "ovarian-cyst-treatment-indore",
    name: "Ovarian Cyst Treatment in Indore",
    shortName: "Ovarian Cyst Treatment",
    specialtySlug: "laparoscopic-surgery",
    seoTitle: "Ovarian Cyst Treatment in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Ovarian cyst care in Indore: ultrasound evaluation, monitoring and laparoscopic cystectomy that saves the ovary. Dr. Sunita Chouhan, Kokilaben Hospital.",
    quickAnswer:
      "Most ovarian cysts are harmless and go away on their own within a few cycles. Cysts that are large, persistent, painful or suspicious on scan may need a laparoscopic cystectomy, which removes the cyst while saving healthy ovarian tissue.",
    whoNeedsHeading: "Signs you should get checked",
    whoNeeds: [
      "Pain or heaviness on one side of the lower abdomen",
      "Bloating or a feeling of fullness",
      "Pain during periods or intercourse",
      "Sudden severe pain, which can mean twisting or rupture and needs urgent care",
    ],
    howHeading: "How it is treated",
    how: [
      "Ultrasound, and blood tests such as CA-125 when needed",
      "Repeat scan after 6–8 weeks for simple functional cysts",
      "Laparoscopic ovarian cystectomy for large, persistent or complex cysts",
      "Ovary-sparing technique to protect future fertility",
    ],
    recovery:
      "Most women go home within 24 hours of laparoscopic cystectomy and return to normal routine in about a week.",
    faqs: [
      {
        question: "Is every ovarian cyst cancer?",
        answer:
          "No. The large majority are benign. Ultrasound features and, when needed, blood tests help decide whether a cyst should be removed.",
      },
      {
        question: "Will surgery affect my fertility?",
        answer:
          "The aim of laparoscopic cystectomy is to remove the cyst and keep as much healthy ovary as possible.",
      },
      {
        question: "When is a cyst an emergency?",
        answer:
          "Sudden severe abdominal pain with vomiting or fainting can mean a twisted or ruptured cyst. Go to an emergency department straight away.",
      },
    ],
  },
  {
    slug: "endometriosis-treatment-indore",
    name: "Endometriosis Treatment in Indore",
    shortName: "Endometriosis Treatment",
    specialtySlug: "laparoscopic-surgery",
    seoTitle: "Endometriosis Treatment in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Endometriosis and chocolate cyst treatment in Indore: pain relief, hormonal therapy and laparoscopic excision with fertility in mind. Dr. Sunita Chouhan.",
    quickAnswer:
      "Endometriosis is a condition where tissue similar to the uterine lining grows outside the uterus, causing painful periods, pelvic pain and sometimes difficulty conceiving. Treatment combines pain relief, hormonal medicines and, when needed, laparoscopic surgery to remove endometriosis and chocolate cysts.",
    whoNeedsHeading: "Common symptoms",
    whoNeeds: [
      "Very painful periods not relieved by usual painkillers",
      "Pelvic pain between periods or during intercourse",
      "Painful bowel movements or urination during periods",
      "Difficulty getting pregnant",
    ],
    howHeading: "How it is treated",
    how: [
      "Examination and ultrasound; laparoscopy confirms the diagnosis",
      "Pain relief and hormonal treatment to control symptoms",
      "Laparoscopic removal of endometriosis and endometriomas (chocolate cysts)",
      "Fertility planning, including timing of surgery and conception",
    ],
    recovery:
      "After laparoscopic surgery most women go home in 1–2 days and return to routine in 1–2 weeks. Many continue medicines afterwards to lower the chance of recurrence.",
    faqs: [
      {
        question: "Can endometriosis be cured?",
        answer:
          "It is a long-term condition, but symptoms can be controlled well with the right mix of medicines and surgery.",
      },
      {
        question: "Can I conceive with endometriosis?",
        answer:
          "Many women with endometriosis conceive, some naturally and some with treatment. The plan depends on age, cyst size and the condition of the tubes.",
      },
      {
        question: "Is pain during periods normal?",
        answer:
          "Mild cramps are common. Pain that stops your daily work or needs strong painkillers every month should be checked.",
      },
    ],
  },
  {
    slug: "ectopic-pregnancy-treatment-indore",
    name: "Ectopic Pregnancy Treatment in Indore",
    shortName: "Ectopic Pregnancy Treatment",
    specialtySlug: "laparoscopic-surgery",
    seoTitle: "Ectopic Pregnancy Treatment in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Ectopic (tubal) pregnancy care in Indore: early diagnosis with scan and beta-hCG, medicine or laparoscopic surgery, 24x7 emergency at Kokilaben Hospital.",
    quickAnswer:
      "An ectopic pregnancy grows outside the uterus, most often in a fallopian tube, and cannot continue normally. Found early, it may be treated with medicine; otherwise laparoscopic surgery removes it. A ruptured ectopic pregnancy is an emergency.",
    whoNeedsHeading: "Warning signs",
    whoNeeds: [
      "Missed period with one-sided lower abdominal pain",
      "Spotting or bleeding in early pregnancy",
      "Shoulder-tip pain, dizziness or fainting: go to emergency",
      "Positive pregnancy test but no pregnancy seen in the uterus on scan",
    ],
    howHeading: "How it is treated",
    how: [
      "Transvaginal ultrasound and serial beta-hCG blood tests",
      "Medicine (methotrexate) for selected early, stable cases",
      "Laparoscopic surgery to remove the ectopic pregnancy, saving the tube where possible",
      "Emergency care with 24x7 support at Kokilaben Hospital, Indore",
    ],
    recovery:
      "After laparoscopic surgery most women go home in 1–2 days. Dr. Chouhan will guide you on when it is safe to plan the next pregnancy.",
    faqs: [
      {
        question: "Can I get pregnant again after an ectopic pregnancy?",
        answer:
          "Yes, most women can. An early scan in the next pregnancy is advised to confirm it is inside the uterus.",
      },
      {
        question: "Does ectopic pregnancy always need surgery?",
        answer:
          "No. Some early, stable cases are treated with medicine and close blood-test follow-up.",
      },
      {
        question: "What should I do if I have severe pain in early pregnancy?",
        answer:
          "Go to the nearest emergency department straight away. Kokilaben Hospital Indore emergency: +91-731-4811000.",
      },
    ],
  },
  {
    slug: "normal-delivery-indore",
    name: "Normal & Painless Delivery in Indore",
    shortName: "Normal & Painless Delivery",
    specialtySlug: "high-risk-pregnancy",
    seoTitle: "Normal & Painless Delivery in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Normal delivery, painless labour (epidural) and safe C-section when needed at Kokilaben Hospital Indore, with Level-III NICU backup. Dr. Sunita Chouhan.",
    quickAnswer:
      "Dr. Sunita Chouhan supports normal delivery whenever it is safe for mother and baby, with the option of painless labour through epidural analgesia. If a caesarean becomes necessary, it is done at Kokilaben Hospital, Indore, which has a Level-III NICU for newborn care.",
    whoNeedsHeading: "Who it suits",
    whoNeeds: [
      "Healthy pregnancies with the baby head-down at term",
      "Women wishing to try normal delivery after one previous caesarean (VBAC), after assessment",
      "Mothers who want pain relief during labour",
      "High-risk pregnancies that need close monitoring in labour",
    ],
    howHeading: "What to expect",
    how: [
      "Regular antenatal visits, scans and a birth-plan discussion",
      "Continuous monitoring of mother and baby during labour",
      "Epidural for painless labour, given by an anaesthetist",
      "Caesarean section only when medically needed",
    ],
    recovery:
      "After a normal delivery most mothers go home in 1–2 days; after a caesarean, usually in 3–4 days.",
    faqs: [
      {
        question: "Is painless delivery safe for the baby?",
        answer:
          "Epidural analgesia is widely used and considered safe for mother and baby when given and monitored by an anaesthetist.",
      },
      {
        question: "Can I have a normal delivery after a C-section?",
        answer:
          "Many women can try VBAC after one previous caesarean. It needs an assessment of the previous surgery and delivery in a hospital ready for emergency surgery.",
      },
      {
        question: "When should I first visit in pregnancy?",
        answer:
          "As soon as your pregnancy test is positive, ideally within the first 6–8 weeks.",
      },
    ],
  },
  {
    slug: "iui-treatment-indore",
    name: "IUI Treatment in Indore",
    shortName: "IUI Treatment",
    specialtySlug: "infertility-treatment",
    seoTitle: "IUI Treatment in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "IUI (intrauterine insemination) in Indore with ovulation tracking and follicle scans: a simple first step in fertility care with Dr. Sunita Chouhan.",
    quickAnswer:
      "IUI (intrauterine insemination) places washed, prepared sperm directly into the uterus around the time of ovulation. It is a simple outpatient procedure and is often the first step for couples with unexplained infertility, mild male-factor issues or ovulation problems such as PCOS.",
    whoNeedsHeading: "Who it can help",
    whoNeeds: [
      "Unexplained infertility",
      "Ovulation problems, including PCOS",
      "Mild male-factor infertility",
      "Cervical factor or difficulty with intercourse",
    ],
    howHeading: "How it is done",
    how: [
      "Basic fertility tests for both partners, including a tube check",
      "Ovulation induction and follicle tracking by ultrasound",
      "Washed sperm placed in the uterus with a thin catheter: a few painless minutes",
      "Pregnancy test about 2 weeks later",
    ],
    recovery:
      "There is no recovery time: you can return to your normal routine the same day.",
    faqs: [
      {
        question: "How many IUI cycles should we try?",
        answer:
          "Usually 3–4 cycles, depending on age and test results, before considering other options such as IVF.",
      },
      {
        question: "Is IUI painful?",
        answer:
          "Most women feel only mild discomfort, similar to a Pap smear.",
      },
      {
        question: "Do both tubes need to be open?",
        answer:
          "At least one healthy, open fallopian tube is needed for IUI to work.",
      },
    ],
  },
  {
    slug: "uterine-prolapse-treatment-indore",
    name: "Uterine Prolapse Treatment in Indore",
    shortName: "Uterine Prolapse Treatment",
    specialtySlug: "menopause-preventive-care",
    seoTitle: "Uterine Prolapse Treatment in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Uterine prolapse care in Indore: pelvic floor exercises, pessary and surgery including laparoscopic sacrocolpopexy. Dr. Sunita Chouhan, F.MAS.",
    quickAnswer:
      "Uterine prolapse happens when weakened pelvic floor muscles let the uterus slip down into the vagina, often after childbirth or menopause. Mild prolapse is managed with pelvic floor exercises or a pessary; advanced prolapse can be corrected surgically, including by laparoscopic sacrocolpopexy.",
    whoNeedsHeading: "Common symptoms",
    whoNeeds: [
      "Heaviness or a feeling of something coming down in the vagina",
      "A bulge felt or seen at the vaginal opening",
      "Leaking urine on coughing, or difficulty emptying the bladder",
      "Lower back ache that eases on lying down",
    ],
    howHeading: "Treatment options",
    how: [
      "Pelvic examination to grade the prolapse",
      "Pelvic floor exercises and lifestyle advice for mild prolapse",
      "Vaginal pessary for women who prefer to avoid surgery",
      "Surgical repair, including laparoscopic sacrocolpopexy, for advanced prolapse",
    ],
    recovery:
      "After surgical repair most women go home in 2–3 days, return to light routine in 2–3 weeks and avoid heavy lifting for about 6 weeks.",
    faqs: [
      {
        question: "Is prolapse dangerous?",
        answer:
          "It is not life-threatening, but it can affect comfort, bladder function and quality of life, and it is treatable.",
      },
      {
        question: "Can prolapse be treated without surgery?",
        answer:
          "Yes. Mild prolapse often improves with pelvic floor exercises, and a pessary can support the uterus.",
      },
      {
        question: "Is removing the uterus always needed?",
        answer:
          "Not always. Some repairs, such as sacrocolpopexy, can be done with or without removing the uterus, depending on your age and wishes.",
      },
    ],
  },
];

export interface LocationPage {
  slug: string;
  /** Matches CLINIC_LOCATIONS[].id */
  clinicId: string;
  name: string;
  area: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  nearbyAreas: string[];
  faqs: QaItem[];
}

/** Nearby cities whose patients travel to Indore for consultation and surgery. */
export const NEARBY_CITIES = [
  "Dewas",
  "Ujjain",
  "Dhar",
  "Khargone",
  "Mhow",
  "Pithampur",
];

export const LOCATION_PAGES: LocationPage[] = [
  {
    slug: "gynecologist-vijay-nagar-indore",
    clinicId: "womens-care",
    name: "Gynecologist in Vijay Nagar, Indore",
    area: "Vijay Nagar",
    seoTitle: "Gynecologist in Vijay Nagar, Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Dr. Sunita Chouhan's Women's Care Clinic, Satya Sai Chouraha, Vijay Nagar, Indore: pregnancy care, PCOS, fertility and laparoscopy consultations.",
    intro:
      "Dr. Sunita Chouhan has run the Women's Care Clinic & Gynec Laparoscopic Center in Vijay Nagar since 2002. The clinic is for consultations, antenatal check-ups, PCOS and fertility counselling and surgery planning; operations are done at Kokilaben Hospital, Nipania.",
    nearbyAreas: [
      "Scheme No. 54",
      "Scheme No. 74",
      "Scheme No. 78",
      "Sukhliya",
      "Lasudia",
      "Bapat Square",
      "Nipania",
    ],
    faqs: [
      {
        question: "Where exactly is the Vijay Nagar clinic?",
        answer:
          "203, Ankur Alley, Satya Sai Chouraha (above HDFC Bank), Scheme No. 54, Vijay Nagar, Indore 452010.",
      },
      {
        question: "Do I need an appointment?",
        answer:
          "Please call or WhatsApp +91 98260 66765 before visiting to confirm the timing and avoid waiting.",
      },
    ],
  },
  {
    slug: "gynecologist-nipania-indore",
    clinicId: "kdah",
    name: "Gynecologist at Kokilaben Hospital, Nipania, Indore",
    area: "Nipania",
    seoTitle: "Gynecologist in Nipania, Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Dr. Sunita Chouhan, Lead Consultant OB-GYN at Kokilaben Hospital, Nipania, Indore: delivery, high-risk pregnancy and laparoscopic surgery.",
    intro:
      "At Kokilaben Dhirubhai Ambani Hospital, Nipania, Dr. Sunita Chouhan is Lead Consultant in Obstetrics & Gynaecology. Deliveries, high-risk pregnancies and all laparoscopic and hysteroscopic surgeries are done here, with 24x7 emergency care and a Level-III NICU.",
    nearbyAreas: [
      "Vijay Nagar",
      "Tulsi Nagar",
      "Mahalaxmi Nagar",
      "Lasudia",
      "Scheme No. 78",
      "Bicholi Mardana",
    ],
    faqs: [
      {
        question: "How do I book with Dr. Chouhan at Kokilaben Hospital?",
        answer:
          "Call or WhatsApp +91 98260 66765, or call the hospital helpline +91-731-4811111.",
      },
      {
        question: "Is emergency care available at night?",
        answer:
          "Yes. Kokilaben Hospital Indore has 24x7 emergency services: +91-731-4811000.",
      },
    ],
  },
];
