export interface SpecializationItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  aeoQuickAnswer: string;
  description: string;
  clinicalFacts: string[];
  procedures: {
    name: string;
    detail: string;
  }[];
  recoveryNote: string;
  idealFor: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: { question: string; answer: string }[];
  iconKey:
    | "laparoscopy"
    | "pregnancy"
    | "infertility"
    | "hysteroscopy"
    | "pcos"
    | "menopause";
}

export interface CareerMilestone {
  id: string;
  period: string;
  institution: string;
  location: string;
  role: string;
  details: string;
  badge: string;
}

export interface ClinicLocation {
  id: "kdah" | "womens-care";
  name: string;
  shortName: string;
  role: string;
  streetAddress: string;
  locality: string;
  postalCode: string;
  fullAddress: string;
  timings: string;
  note: string;
  phone: string;
  feeNote: string;
  coordinates: { lat: number; lng: number };
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const DOCTOR_PROFILE = {
  name: "Dr. Sunita Chouhan",
  credentials: "MBBS, MS (OB-GYN), F.MAS, FICOG",
  roleTitle:
    "Obstetrician, Gynaecologist, Laparoscopic Surgeon & Infertility Specialist",
  shortRole:
    "Consultant, Obstetrics & Gynaecology • Kokilaben Dhirubhai Ambani Hospital, Indore",
  experienceYears: 25,
  rating: "4.8",
  ratingSource: "4.7–4.8★ verified ratings across Practo, Credihealth & Justdial",
  memberships: ["FOGSI", "AMASI"],
  city: "Indore, Madhya Pradesh",
  phoneDisplay: "+91 98260 66765",
  phoneHref: "+919826066765",
  whatsappNumber: "919826066765",
  consultationFeeRange: "₹1,000 approx. (KDAH Indore OPD; follow-ups ₹800–₹1,500)",
  signatureQuote: "Healthy Women, Healthy Families, A Healthier Society.",
  kdahOfficialPortal:
    "https://www.kokilabenhospital.com/indore/",
} as const;

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: "kdah",
    name: "Kokilaben Dhirubhai Ambani Hospital, Indore",
    shortName: "Kokilaben Hospital (Nipania)",
    role: "Consultant — Department of Obstetrics & Gynaecology (Mother & Child Care)",
    streetAddress:
      "No. 1, BCM Estate, Shri Badalchand Mehta Marg, Tulsi Nagar, Nipania",
    locality: "Indore, Madhya Pradesh",
    postalCode: "452010",
    fullAddress:
      "No. 1, BCM Estate, Shri Badalchand Mehta Marg, Tulsi Nagar, Nipania, Indore, MP 452010",
    timings: "Mon – Sat • 10:00 AM – 6:00 PM (Subject to surgical schedule)",
    note: "Full-Time Doctor System, Modular 3D Laparoscopy Suites, Painless Labor Rooms & Level-III NICU / PICU",
    phone: "+91 98260 66765",
    feeNote: "Standard OPD consultation approx. ₹1,000",
    coordinates: { lat: 22.7615, lng: 75.9125 },
  },
  {
    id: "womens-care",
    name: "Women's Care Clinic & Gynec Laparoscopic Center",
    shortName: "Women's Care Clinic (Vijay Nagar)",
    role: "Private Specialty Practice & Diagnostic Consultation Center",
    streetAddress:
      "203, Ankur Alley, Satya Sai Chouraha (Above HDFC Bank), Scheme No. 54, Slice 2, Vijay Nagar",
    locality: "Indore, Madhya Pradesh",
    postalCode: "452010",
    fullAddress:
      "203, Ankur Alley, Satya Sai Chouraha (Above HDFC Bank), Scheme No. 54, Slice 2, Vijay Nagar, Indore, MP 452010",
    timings: "Morning OPD • 10:30 AM – 1:30 PM (Confirm by call before visit)",
    note: "Dedicated private gynecological, antenatal, PCOS & fertility counseling clinic",
    phone: "+91 98260 66765",
    feeNote: "Call clinic desk ahead to confirm slot availability",
    coordinates: { lat: 22.7485, lng: 75.8975 },
  },
];

export const SPECIALIZATIONS: SpecializationItem[] = [
  {
    slug: "laparoscopic-surgery",
    title: "Gynaec Laparoscopic Surgery",
    shortTitle: "Laparoscopic Surgery",
    subtitle: "Minimally Invasive Keyhole Precision",
    tagline:
      "Tiny keyhole incisions, minimal blood loss, and rapid 24–48 hour recovery.",
    aeoQuickAnswer:
      "Dr. Sunita Chouhan (MBBS, MS, F.MAS, FICOG) performs advanced minimally invasive gynaec laparoscopic surgeries in Indore—including Total Laparoscopic Hysterectomy (TLH), laparoscopic fibroid myomectomy, ovarian cystectomy, endometriosis excision, and ectopic pregnancy management—allowing most patients to return home within 1 to 2 days with minimal pain and scarring.",
    description:
      "Trained at Paul's Hospital (Cochin) and holding a Fellowship in Minimal Access Surgery (F.MAS), Dr. Sunita Chouhan brings over 25 years of experience to complex keyhole gynaecological surgeries. Minimally invasive techniques replace large abdominal cuts with precision micro-instruments, preserving healthy tissue and accelerating healing.",
    clinicalFacts: [
      "3 to 4 tiny keyhole incisions instead of large open abdominal cuts",
      "Significantly lower intraoperative blood loss and post-operative pain",
      "Typical hospital stay of 24–48 hours vs. 3–5 days for open surgery",
      "Return to light daily activity in 5–7 days; full recovery in 2–4 weeks",
    ],
    procedures: [
      {
        name: "Total Laparoscopic Hysterectomy (TLH)",
        detail:
          "Keyhole uterus removal for symptomatic fibroids, adenomyosis, or refractory abnormal bleeding with minimal hospital stay.",
      },
      {
        name: "Laparoscopic Fibroid Myomectomy",
        detail:
          "Uterus-preserving removal of symptomatic uterine fibroids while safeguarding future fertility.",
      },
      {
        name: "Ovarian Cystectomy & Endometriosis Care",
        detail:
          "Precision removal of ovarian cysts and deep endometriotic lesions while protecting healthy ovarian reserve.",
      },
      {
        name: "Ectopic Pregnancy & Tubal Management",
        detail:
          "Prompt, tissue-conserving laparoscopic management for ectopic pregnancies and pelvic adhesions.",
      },
    ],
    recoveryNote: "24–48 hr hospital stay • Minimal scarring",
    idealFor: "Uterine fibroids, ovarian cysts, endometriosis, adenomyosis",
    seoTitle:
      "Best Gynaec Laparoscopic Surgeon in Indore | Dr. Sunita Chouhan (F.MAS)",
    seoDescription:
      "Minimally invasive Total Laparoscopic Hysterectomy (TLH), fibroid myomectomy, ovarian cyst & endometriosis surgery in Indore by Dr. Sunita Chouhan (MBBS, MS, F.MAS, FICOG) at Kokilaben Hospital.",
    keywords: [
      "Laparoscopic Surgeon Indore",
      "Total Laparoscopic Hysterectomy Indore",
      "Laparoscopic Myomectomy Indore",
      "Fibroid Surgery Indore",
      "Endometriosis Specialist Indore",
    ],
    faqs: [
      {
        question:
          "How long is the hospital stay after laparoscopic fibroid or hysterectomy surgery?",
        answer:
          "Most patients undergoing laparoscopic myomectomy or Total Laparoscopic Hysterectomy (TLH) are walking comfortably within hours and discharged within 24 to 48 hours, compared to 3 to 5 days for traditional open surgery.",
      },
      {
        question: "Can large uterine fibroids be removed laparoscopically?",
        answer:
          "Many symptomatic fibroids can be safely removed via keyhole laparoscopy depending on fibroid count, size, and uterine position. Dr. Chouhan evaluates ultrasound and MRI imaging carefully to recommend the safest fertility-preserving route.",
      },
    ],
    iconKey: "laparoscopy",
  },
  {
    slug: "high-risk-pregnancy",
    title: "High-Risk Pregnancy & Obstetrics",
    shortTitle: "High-Risk Pregnancy",
    subtitle: "Maternal-Fetal Vigilance & Safe Birth",
    tagline:
      "Calm, individualized prenatal surveillance backed by Level-III NICU readiness.",
    aeoQuickAnswer:
      "At Kokilaben Dhirubhai Ambani Hospital, Indore, Dr. Sunita Chouhan provides comprehensive high-risk pregnancy care covering gestational diabetes, pregnancy-induced hypertension, asthma during pregnancy, twin pregnancies, recurrent pregnancy loss, painless epidural normal deliveries, and precision cesarean sections with 24×7 Level-III NICU support.",
    description:
      "Managing a complicated pregnancy demands clinical foresight paired with emotional calm. Whether navigating maternal hypertension, gestational diabetes, chronic asthma, thyroid imbalance, or twin gestation, Dr. Chouhan designs structured trimester-by-trimester monitoring coordinated with neonatology and fetal medicine teams.",
    clinicalFacts: [
      "Dedicated monitoring for gestational diabetes, hypertension & preeclampsia",
      "Multidisciplinary coordination for asthma & medical disorders in pregnancy",
      "Support for painless normal delivery (epidural analgesia) & safe VBAC assessment",
      "Backed by 24×7 labor suites and Level-III NICU / PICU at KDAH Indore",
    ],
    procedures: [
      {
        name: "High-Risk Antenatal & Doppler Tracking",
        detail:
          "Scheduled fetal growth scans, umbilical Doppler surveillance, and individualized delivery timing.",
      },
      {
        name: "Normal & Painless Labor Management",
        detail:
          "Evidence-based labor support prioritizing maternal safety, epidural analgesia options, and calm delivery care.",
      },
      {
        name: "Complex Cesarean & VBAC Counseling",
        detail:
          "Safe surgical planning for placenta previa, breech, multiple pregnancies, or previous cesarean evaluations.",
      },
      {
        name: "Recurrent Pregnancy Loss Evaluation",
        detail:
          "Systematic anatomical, endocrine, and thrombophilia workup to protect subsequent pregnancies.",
      },
    ],
    recoveryNote: "24×7 Labor Suites & Level-III NICU Support",
    idealFor: "GDM, hypertension, twin pregnancies, asthma, prior pregnancy loss",
    seoTitle:
      "High-Risk Pregnancy Specialist in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Trusted high-risk pregnancy, painless normal delivery, gestational diabetes & cesarean care at Kokilaben Hospital Indore by Dr. Sunita Chouhan (MBBS, MS, FICOG).",
    keywords: [
      "High Risk Pregnancy Doctor Indore",
      "Best Obstetrician Indore",
      "Normal Delivery Doctor Kokilaben Indore",
      "Gestational Diabetes Pregnancy Indore",
    ],
    faqs: [
      {
        question: "What makes a pregnancy high-risk?",
        answer:
          "Factors such as gestational diabetes, high blood pressure (preeclampsia), thyroid disease, maternal asthma, twin/multiple gestation, prior miscarriages, or placenta previa classify a pregnancy as high-risk—requiring closer monitoring for maternal and fetal safety.",
      },
      {
        question: "Are asthma inhalers safe to continue during pregnancy?",
        answer:
          "Yes. Clinical guidelines emphasize that maintaining well-controlled maternal asthma with prescribed inhalers is far safer for fetal oxygenation than risking uncontrolled asthma flare-ups.",
      },
    ],
    iconKey: "pregnancy",
  },
  {
    slug: "infertility-treatment",
    title: "Infertility & Fertility-Enhancing Care",
    shortTitle: "Infertility Treatment",
    subtitle: "Root-Cause Reproductive Medicine",
    tagline:
      "Ethical, transparent diagnostics before escalating to assisted cycles.",
    aeoQuickAnswer:
      "Trained at Niles & Aakar IVF Center (Mumbai) and Paul's Hospital (Cochin), Dr. Sunita Chouhan offers evidence-based infertility evaluation in Indore—including ovulation induction, follicular ultrasound tracking, IUI, fertility-enhancing laparoscopic/hysteroscopic surgeries, and pre-IVF counseling.",
    description:
      "Fertility care begins with accurate diagnosis for both partners rather than rushing straight into high-cost interventions. Drawing on specialized training in Mumbai and Cochin alongside ultrasonography expertise, Dr. Chouhan focuses on restoring natural reproductive physiology first—resolving hormonal blocks, PCOS anovulation, polyps, or tubal factors step by step.",
    clinicalFacts: [
      "Comprehensive female & male factor diagnostic clarity in initial visits",
      "First-line ovulation induction & ultrasound follicular tracking",
      "Fertility-enhancing laparoscopy & hysteroscopy to correct anatomical barriers",
      "Clear, transparent guidance on IUI and IVF timelines when clinically indicated",
    ],
    procedures: [
      {
        name: "Ovulation Induction & Follicular Tracking",
        detail:
          "Evidence-based Letrozole/ovulation protocols monitored via high-resolution transvaginal ultrasound.",
      },
      {
        name: "Intrauterine Insemination (IUI)",
        detail:
          "Timed, gentle IUI coordination for mild male factor, cervical factor, or unexplained subfertility.",
      },
      {
        name: "Fertility-Enhancing Laparoscopy",
        detail:
          "Tubal patency evaluation, adhesiolysis, endometriosis treatment, and selective laparoscopic ovarian drilling.",
      },
      {
        name: "Pre-IVF Uterine Optimization",
        detail:
          "Hysteroscopic cavity optimization and endocrine preparation to maximize implantation potential.",
      },
    ],
    recoveryNote: "Stepwise ethical protocols • Clarity at every stage",
    idealFor: "PCOS subfertility, tubal block, endometriosis, recurrent implantation failure",
    seoTitle:
      "Infertility Specialist & Fertility Laparoscopy in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Ethical infertility diagnosis, PCOS ovulation induction, IUI & fertility-enhancing laparoscopic surgery in Indore by Dr. Sunita Chouhan.",
    keywords: [
      "Infertility Specialist Indore",
      "Fertility Doctor Vijay Nagar Indore",
      "Fertility Enhancing Laparoscopy Indore",
      "PCOS Pregnancy Treatment Indore",
    ],
    faqs: [
      {
        question: "Does every fertility consultation automatically mean IVF?",
        answer:
          "No. Many couples conceive after targeted ovulation timing, PCOS or thyroid correction, hysteroscopic polyp removal, or simple IUI without ever requiring IVF.",
      },
      {
        question: "When is fertility-enhancing laparoscopy recommended?",
        answer:
          "It is helpful when ultrasound or HSG suggests endometriosis, ovarian cysts, pelvic adhesions, or suspected tubal factors affecting natural conception.",
      },
    ],
    iconKey: "infertility",
  },
  {
    slug: "hysteroscopy",
    title: "Operative & Diagnostic Hysteroscopy",
    shortTitle: "Scarless Hysteroscopy",
    subtitle: "Zero-Incision Intrauterine Care",
    tagline:
      "Direct internal visualization and day-care treatment with zero external cuts.",
    aeoQuickAnswer:
      "Operative and diagnostic hysteroscopy uses an ultra-thin camera passed gently through the cervix to diagnose and treat uterine polyps, submucosal fibroids, uterine septa, and intrauterine adhesions in Indore with zero abdominal incisions and same-day discharge.",
    description:
      "Abnormal uterine bleeding, recurrent miscarriage, or unexplained implantation failure often stem from subtle intrauterine factors invisible on routine scans. Hysteroscopy allows Dr. Chouhan to inspect the uterine lining directly and treat structural issues cleanly in a single day-care sitting.",
    clinicalFacts: [
      "Zero external abdominal incisions or stitches",
      "Day-care procedure with same-day discharge in most cases",
      "Pinpoint precision for polyps, septa & submucosal fibroids",
      "Preserves surrounding healthy endometrial lining",
    ],
    procedures: [
      {
        name: "Hysteroscopic Polypectomy",
        detail:
          "Gentle removal of endometrial polyps causing heavy bleeding or interfering with embryo implantation.",
      },
      {
        name: "Uterine Septum Resection",
        detail:
          "Minimally invasive metroplasty to correct congenital uterine septum linked to recurrent pregnancy loss.",
      },
      {
        name: "Submucosal Fibroid Resection",
        detail:
          "Transcervical removal of fibroids projecting inside the uterine cavity without cutting the abdominal wall.",
      },
      {
        name: "Asherman's Adhesiolysis",
        detail:
          "Careful separation of intrauterine scar bands to restore menstrual flow and uterine cavity volume.",
      },
    ],
    recoveryNote: "Day-care procedure • Zero external scars",
    idealFor: "Heavy bleeding, endometrial polyps, uterine septum, recurrent miscarriage",
    seoTitle:
      "Hysteroscopy Specialist in Indore | Scarless Uterine Care — Dr. Sunita Chouhan",
    seoDescription:
      "Diagnostic and operative hysteroscopy in Indore for uterine polyps, fibroids, septum & abnormal bleeding by Dr. Sunita Chouhan (F.MAS, FICOG).",
    keywords: [
      "Hysteroscopy Indore",
      "Uterine Polyp Removal Indore",
      "Septate Uterus Surgery Indore",
      "Abnormal Uterine Bleeding Doctor Indore",
    ],
    faqs: [
      {
        question: "Is hysteroscopy painful or does it require stitches?",
        answer:
          "Hysteroscopy involves no skin incisions and no external stitches. Operative procedures are performed comfortably under short anesthesia, and patients usually walk home the same day.",
      },
    ],
    iconKey: "hysteroscopy",
  },
  {
    slug: "pcos-menstrual-health",
    title: "PCOS, Adolescent & Menstrual Health",
    shortTitle: "PCOS & Menstrual Health",
    subtitle: "Endocrine Balance Across Every Decade",
    tagline:
      "Addressing root hormonal, metabolic & menstrual rhythm—not merely masking cycles.",
    aeoQuickAnswer:
      "Dr. Sunita Chouhan provides structured, evidence-based care in Indore for PCOS, irregular or painful periods, heavy menstrual bleeding (AUB), menstrual hygiene education, and adolescent gynecological concerns without over-medicating.",
    description:
      "Menstrual irregularities and Polycystic Ovary Syndrome (PCOS) affect metabolism, skin, mood, and long-term fertility. Rather than relying solely on temporary hormone withdrawal pills, Dr. Chouhan evaluates insulin resistance, thyroid balance, pelvic ultrasound morphology, and adolescent menstrual hygiene to build sustainable care.",
    clinicalFacts: [
      "Personalized endocrine, thyroid & metabolic insulin-resistance profiling",
      "Adolescent-friendly, judgment-free counseling for teens & young women",
      "Structured evaluation of heavy menstrual bleeding (AUB) & dysmenorrhea",
      "Evidence-based nutrition, lifestyle & targeted medical therapy synergy",
    ],
    procedures: [
      {
        name: "Comprehensive PCOS Mapping",
        detail:
          "Evaluating androgen balance, insulin sensitivity, and follicular patterns for tailored care.",
      },
      {
        name: "Abnormal Uterine Bleeding (AUB) Care",
        detail:
          "Identifying fibroids, polyps, adenomyosis, or ovulatory dysfunction behind heavy cycles.",
      },
      {
        name: "Adolescent Gynaecological Guidance",
        detail:
          "Gentle education on menstrual hygiene, cycle tracking, anemia prevention, and puberty transitions.",
      },
    ],
    recoveryNote: "Sustainable hormonal rhythm & preventive wellness",
    idealFor: "PCOS, irregular periods, heavy bleeding, adolescent cycle concerns",
    seoTitle:
      "PCOS & Menstrual Health Specialist in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Comprehensive PCOS management, irregular period treatment, heavy bleeding & adolescent gynaecology in Indore by Dr. Sunita Chouhan.",
    keywords: [
      "PCOS Doctor in Indore",
      "Irregular Periods Specialist Indore",
      "Adolescent Gynecologist Indore",
      "Heavy Menstrual Bleeding Treatment Indore",
    ],
    faqs: [
      {
        question: "Can PCOS be managed without staying on birth control pills forever?",
        answer:
          "Yes. While short-term cycle regulation is occasionally useful, long-term PCOS stability focuses on improving insulin sensitivity, metabolic health, nutrition, and targeted symptom management.",
      },
    ],
    iconKey: "pcos",
  },
  {
    slug: "menopause-preventive-care",
    title: "Menopause & Preventive Screening",
    shortTitle: "Preventive & Menopause",
    subtitle: "Colposcopy, Cancer Screening & Midlife Care",
    tagline:
      "Proactive cervical, ovarian & breast wellness alongside calm menopausal support.",
    aeoQuickAnswer:
      "Dr. Sunita Chouhan offers preventive women's health screening in Indore—including Pap smears, HPV DNA testing, colposcopy, ovarian cancer awareness screening, and perimenopause/menopause symptom management at Kokilaben Hospital & Women's Care Clinic.",
    description:
      "Preventive gynecology protects women decades before symptoms escalate. Trained in colposcopy and actively advocating ovarian and cervical cancer awareness, Dr. Chouhan guides women aged 35+ through structured annual screening, perimenopausal transitions, bone health protection, and pelvic floor care.",
    clinicalFacts: [
      "Liquid-based cytology (Pap smear) & HPV co-testing for cervical protection",
      "Colposcopy evaluation for abnormal screening findings",
      "Structured assessment of persistent bloating/pelvic signs for ovarian safety",
      "Individualized perimenopause & bone/cardiovascular transition guidance",
    ],
    procedures: [
      {
        name: "Cervical Cancer Screening & Colposcopy",
        detail:
          "Early detection of pre-invasive cervical changes through Pap, HPV DNA, and magnified colposcopy.",
      },
      {
        name: "Perimenopause & Menopause Clinic",
        detail:
          "Managing hot flashes, sleep disruption, mood shifts, and post-menopausal bleeding checks.",
      },
      {
        name: "Ovarian & Preventive Annual Wellness",
        detail:
          "Targeted transvaginal ultrasound, family-risk review, and preventive wellness checklists.",
      },
    ],
    recoveryNote: "Annual wellness protocol • Early detection focus",
    idealFor: "Women 35+, perimenopause, post-menopausal checks, annual screening",
    seoTitle:
      "Menopause & Preventive Gynaecological Screening in Indore | Dr. Sunita Chouhan",
    seoDescription:
      "Pap smear, HPV screening, colposcopy, ovarian cancer awareness & menopause management in Indore by Dr. Sunita Chouhan (FICOG).",
    keywords: [
      "Menopause Doctor Indore",
      "Pap Smear & Colposcopy Indore",
      "Gynecological Cancer Screening Indore",
      "Women Preventive Health Checkup Indore",
    ],
    faqs: [
      {
        question: "When should women start routine Pap smear & HPV screening?",
        answer:
          "Standard guidelines recommend starting cervical screening by age 21–25 with periodic Pap testing, transitioning to HPV DNA co-testing every 3–5 years based on age and risk factors.",
      },
    ],
    iconKey: "menopause",
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "mgm",
    period: "1996",
    institution: "MGM Medical College",
    location: "Indore, Madhya Pradesh",
    role: "MBBS — Bachelor of Medicine & Bachelor of Surgery",
    details:
      "Completed foundational undergraduate medical education in Indore, developing a lifelong commitment to maternal and women's healthcare across Malwa.",
    badge: "MBBS • 1996",
  },
  {
    id: "grmc",
    period: "2001",
    institution: "Gajara Raja Medical College (GRMC)",
    location: "Gwalior, Madhya Pradesh",
    role: "MS — Obstetrics & Gynaecology",
    details:
      "Earned postgraduate surgical specialization in Obstetrics & Gynaecology with extensive hands-on training in complicated labor and emergency obstetric surgery.",
    badge: "MS (OB-GYN) • 2001",
  },
  {
    id: "fellowships",
    period: "2007 – 2014",
    institution: "Mumbai, Cochin & Indore Specialist Centers",
    location: "National Endoscopy & IVF Fellowships",
    role: "F.MAS (2014) • FICOG • Infertility & Endoscopy Training",
    details:
      "Completed specialized Infertility training at Niles & Aakar IVF Center (Mumbai, 2007), Advanced Laparoscopy & Hysteroscopy at Paul's Hospital (Cochin, 2007), Ultrasonography at Sodani Diagnostic Center (Indore), Fellowship in Minimal Access Surgery (F.MAS, 2014), and FICOG.",
    badge: "F.MAS • FICOG",
  },
  {
    id: "leadership",
    period: "Senior Leadership",
    institution: "Synergy Hospital & Apollo Hospitals",
    location: "Indore, Madhya Pradesh",
    role: "Ex-Head (Gynae Laparoscopy, High-Risk OB & Infertility) • Senior Consultant",
    details:
      "Served as Head of the Gynae Laparoscopic Surgery, High-Risk Obstetric & Infertility Unit at Synergy Hospital and Senior Consultant at Apollo Hospitals, Indore.",
    badge: "Apollo & Synergy",
  },
  {
    id: "kdah",
    period: "Present Practice",
    institution: "Kokilaben Dhirubhai Ambani Hospital & Women's Care Clinic",
    location: "Nipania & Vijay Nagar, Indore",
    role: "Consultant (Mother & Child Care) & Lead Gynaec Laparoscopic Surgeon",
    details:
      "Leading compassionate obstetrics, minimally invasive keyhole surgeries, and infertility care at Kokilaben Hospital Indore alongside private consultations at Women's Care Clinic, Vijay Nagar.",
    badge: "Current Practice",
  },
];

export const VERIFIED_TRUST_HIGHLIGHTS = [
  {
    title: "Calm & Unhurried Communication",
    detail:
      "Across Practo, Credihealth, and Justdial reviews, patients consistently emphasize Dr. Chouhan's polite demeanor and clear explanations during high-anxiety pregnancies.",
    tag: "Patient Feedback Consensus",
  },
  {
    title: "Diagnostic Precision & Cost Transparency",
    detail:
      "Widely recommended for accurate root-cause evaluation and ethical treatment planning—avoiding unnecessary surgeries or premature escalation.",
    tag: "4.7–4.8★ Directory Rating",
  },
  {
    title: "Minimal Access Surgical Expertise",
    detail:
      "F.MAS & Cochin-trained mastery in delicate laparoscopic procedures enabling faster recovery, minimal pain, and shorter hospital stays.",
    tag: "FOGSI & AMASI Member",
  },
];

export const PATIENT_FAQS: FaqItem[] = [
  {
    id: "f1",
    category: "Clinic Locations & OPD",
    question:
      "Where does Dr. Sunita Chouhan consult in Indore and what are the timings?",
    answer:
      "Dr. Sunita Chouhan consults at Kokilaben Dhirubhai Ambani Hospital (Nipania, Indore) Monday through Saturday typically from 10:00 AM to 6:00 PM (subject to surgical schedules), and at Women's Care Clinic (203 Ankur Alley, Satya Sai Chouraha, Vijay Nagar) from 10:30 AM to 1:30 PM. Calling +91 98260 66765 ahead of visiting is recommended.",
  },
  {
    id: "f2",
    category: "Consultation Fees",
    question: "What is the typical OPD consultation fee?",
    answer:
      "Standard first-time OPD consultation fees at Kokilaben Dhirubhai Ambani Hospital Indore are approximately ₹1,000 (with follow-up or specialized slots ranging between ₹800 and ₹1,500 depending on hospital policy).",
  },
  {
    id: "f3",
    category: "Laparoscopic Surgery",
    question:
      "How quickly do patients recover after Gynaec Laparoscopic Surgery?",
    answer:
      "Unlike open surgery which requires 3–5 hospital days and 4–6 weeks recovery, most laparoscopic procedures (TLH, myomectomy, ovarian cystectomy) involve 24–48 hours of hospitalization with return to light routine within 5–7 days.",
  },
  {
    id: "f4",
    category: "First Visit Preparation",
    question: "What reports should I carry for my first appointment?",
    answer:
      "Please carry previous pelvic ultrasound or Doppler scans, recent blood panels (CBC, Thyroid, HbA1c, AMH/hormones), surgical discharge summaries if any, and current prescriptions. Online video patients can share PDF scans beforehand.",
  },
  {
    id: "f5",
    category: "High-Risk Obstetrics",
    question:
      "Can chronic conditions like asthma or gestational diabetes be managed safely in pregnancy?",
    answer:
      "Yes. With structured monthly monitoring, safe prescribed inhaler or metabolic regimens, and Level-III NICU support at Kokilaben Hospital Indore, both mother and baby are protected throughout pregnancy and birth.",
  },
];
