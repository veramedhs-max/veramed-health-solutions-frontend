import type {
  CompanyAdvantage,
  CompanySectionId,
  ComparisonItem,
  CoreValueItem,
  HospitalPartnerItem,
  PatientJourneyStep,
  RegionServedItem,
  SectionNavItem,
  TrustMetric,
} from "./company.types";

export const COMPANY_CONTACT = {
  PHONE_DISPLAY: "+91-9953306560",
  PHONE_HREF: "tel:+919953306560",
  WHATSAPP_NUMBER: "919953306560",
  WHATSAPP_DEFAULT_TEXT:
    "Hello Veramed Health Solutions, I would like free guidance for medical treatment in India.",
  EMAIL: "veramedhs@gmail.com",
  EMAIL_HREF: "mailto:veramedhs@gmail.com",
  ADDRESS_SHORT: "Sector 46, Gurugram, Haryana, India",
  ADDRESS_FULL:
    "3060-P, Near Ambedkar Chowk, Sector 46, Gurugram, Haryana 122003, India",
  OFFICE_HOURS: "Mon – Sat: 10:00 AM – 6:30 PM IST",
  CARE_DESK_HOURS: "24/7 International Patient Desk",
  MAPS_DIRECTIONS_URL:
    "https://www.google.com/maps/dir//3060-P,+near+ambedkar+chowk,+Samaspur+Village,+Sector+46,+Gurugram,+Samaspur,+Haryana+122003",
  MAPS_EMBED_URL:
    "https://maps.google.com/maps?q=28.43767067041565,77.0663185&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export const COMPANY_SECTION_NAV: readonly SectionNavItem[] = [
  { id: "about", label: "About Us", route: "/about-us" },
  { id: "why-choose-us", label: "Why Choose Us", route: "/why-choose-us" },
  { id: "contact", label: "Contact", route: "/contact" },
];

export const COMPANY_SECTION_SEO: Record<
  CompanySectionId,
  { title: string; description: string; canonical: string }
> = {
  about: {
    title: "About Veramed Health Solutions | International Medical Tourism India",
    description:
      "Veramed Health Solutions connects international patients with leading hospitals, experienced doctors and advanced medical treatment facilities in India.",
    canonical: "https://veramedhealthsolutions.com/about-us",
  },
  "why-choose-us": {
    title: "Why Choose Us | Veramed Health Solutions",
    description:
      "Discover why families from 40+ countries trust Veramed Health Solutions for transparent hospital estimates, visa support, interpreters, and 24/7 medical coordination in India.",
    canonical: "https://veramedhealthsolutions.com/why-choose-us",
  },
  contact: {
    title: "Contact Us | Veramed Health Solutions",
    description:
      "Speak with Veramed's 24/7 international care desk for free doctor opinions, treatment cost estimates, and medical visa assistance in India.",
    canonical: "https://veramedhealthsolutions.com/contact",
  },
};

export const ABOUT_TRUST_METRICS: readonly TrustMetric[] = [
  { value: "13+ Yrs", label: "Healthcare Expertise", accent: "navy" },
  { value: "40+", label: "Countries Served", accent: "crimson" },
  { value: "4.9/5", label: "Patient Rating", accent: "teal" },
];

export const ABOUT_SPECIALTIES: readonly string[] = [
  "Cancer Treatment",
  "Cardiac Surgery",
  "Organ Transplantation",
  "Orthopaedics",
  "Neurology",
  "Kidney & Liver Care",
] as const;

export const CORE_VALUES: readonly CoreValueItem[] = [
  {
    id: "patient-centred",
    title: "Patient-Centred Care",
    description:
      "Your medical needs and comfort guide every decision we coordinate.",
  },
  {
    id: "clinical-integrity",
    title: "Clinical Integrity",
    description:
      "Verified specialists and institutions; treating doctors lead all care.",
  },
  {
    id: "transparent-costs",
    title: "Transparent Costs",
    description:
      "Clear hospital estimates shared upfront before you plan travel.",
  },
  {
    id: "personalised-assistance",
    title: "Personalised Support",
    description:
      "Tailored medical and travel assistance built around your family.",
  },
  {
    id: "international-support",
    title: "End-to-End Logistics",
    description:
      "Appointments, medical visas, transfers, and stays handled smoothly.",
  },
  {
    id: "compassion-trust",
    title: "Compassion & Trust",
    description:
      "Built on honesty, empathy, respect, and long-term patient trust.",
  },
];

export const INTERNATIONAL_SERVICE_GROUPS = {
  clinical: {
    label: "Medical Care",
    items: [
      "Free Initial Medical Opinion Coordination",
      "Hospital and Doctor Selection",
      "Cancer Treatment in India",
      "Heart Treatment and Cardiac Surgery",
      "Kidney and Liver Transplant Coordination",
      "Bone Marrow Transplant Coordination",
    ],
  },
  travel: {
    label: "Travel & Support",
    items: [
      "Affordable Treatment Packages",
      "Medical Visa Assistance",
      "Hospital Appointment Coordination",
      "Airport Pickup and Drop",
      "Accommodation and Guest House Assistance",
      "Language and Translation Support",
      "Follow-up Consultation Coordination",
    ],
  },
} as const;

export const REGIONS_SERVED: readonly RegionServedItem[] = [
  {
    id: "cis",
    name: "CIS Region",
    detail: "Uzbekistan, Kazakhstan, Tajikistan & more",
    route: "/CIS-ivf",
  },
  {
    id: "east-africa",
    name: "East Africa",
    detail: "Kenya, Tanzania, Uganda, Ethiopia & more",
    route: "/east-africa-ivf",
  },
  {
    id: "gulf",
    name: "Arab Gulf",
    detail: "Oman, UAE, Iraq, Yemen & more",
    route: "/arabs-golf-ivf",
  },
  {
    id: "europe",
    name: "Netherlands & Europe",
    detail: "IVF and specialist care pathways",
    route: "/netherlands-ivf",
  },
];

export const PARTNER_HOSPITALS: readonly HospitalPartnerItem[] = [
  {
    name: "Medanta – The Medicity",
    city: "Gurugram",
    accreditation: "JCI & NABH",
  },
  {
    name: "Artemis Hospitals",
    city: "Gurugram",
    accreditation: "JCI & NABH",
  },
  {
    name: "Fortis Memorial (FMRI)",
    city: "Gurugram",
    accreditation: "JCI & NABH",
  },
  {
    name: "Max Healthcare",
    city: "Delhi NCR",
    accreditation: "NABH",
  },
];

export const WHY_CHOOSE_ADVANTAGES: readonly CompanyAdvantage[] = [
  {
    id: "coordination",
    badge: "Complete Care",
    title: "End-to-End Coordination",
    description:
      "One dedicated care manager handles medical opinions, appointments, airport pickup, stay, and discharge follow-up.",
    accent: "teal",
  },
  {
    id: "hospitals",
    badge: "Verified Centers",
    title: "Top Accredited Hospitals",
    description:
      "Priority scheduling with India's leading cardiac, oncology, transplant, neuro, orthopedic, and IVF specialists.",
    accent: "crimson",
  },
  {
    id: "transparent",
    badge: "Zero Markup",
    title: "Direct Hospital Billing",
    description:
      "Compare clear, written cost estimates from top hospitals before you travel — with direct hospital payment.",
    accent: "navy",
  },
  {
    id: "multilingual",
    badge: "Global Desk",
    title: "24/7 Language & Cultural Support",
    description:
      "Dedicated interpreters in Arabic, Russian, French, Swahili, and English so nothing is lost in translation.",
    accent: "amber",
  },
];

export const PATIENT_JOURNEY_STEPS: readonly PatientJourneyStep[] = [
  {
    step: "01",
    title: "Share Medical Reports",
    duration: "Within 24 Hours",
    description:
      "Send your scans or diagnosis via WhatsApp or the form below for a confidential specialist review.",
  },
  {
    step: "02",
    title: "Doctor Opinion & Estimate",
    duration: "Free & Transparent",
    description:
      "Receive curated doctor profiles, recommended treatment plans, stay duration, and written hospital estimates.",
  },
  {
    step: "03",
    title: "Visa, Travel & VIP Arrival",
    duration: "Seamless Logistics",
    description:
      "We arrange hospital visa invitation letters, complimentary airport pickup, SIM cards, and nearby accommodation.",
  },
  {
    step: "04",
    title: "Treatment & Recovery Care",
    duration: "Ongoing Support",
    description:
      "On-ground coordinator assistance during admission plus post-discharge tele-consultations after returning home.",
  },
];

export const VERAMED_COMPARISON: readonly ComparisonItem[] = [
  {
    topic: "Hospital & Doctor Selection",
    withoutVeramed: "Guesswork across dozens of clinics",
    withVeramed: "Matched to top specialists for your case",
  },
  {
    topic: "Treatment Cost Clarity",
    withoutVeramed: "Unclear quotes & surprise bills",
    withVeramed: "Written hospital estimates before flying",
  },
  {
    topic: "Medical Visa & Arrival",
    withoutVeramed: "Complex paperwork & travel stress",
    withVeramed: "Invitation letters & airport pickup handled",
  },
  {
    topic: "Communication in India",
    withoutVeramed: "Language barriers during consults",
    withVeramed: "Dedicated multilingual patient coordinator",
  },
];

export const QUICK_INQUIRY_TOPICS = [
  "Second Opinion",
  "Cost Estimate",
  "Cardiac Care",
  "Orthopedics",
  "Oncology",
  "IVF / Fertility",
  "Medical Visa",
] as const;

export const ALLOWED_CONTACT_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const ACCEPTED_CONTACT_FILES_ATTR =
  ".png,.jpg,.jpeg,.webp,.pdf,.doc,.docx";

export const MAX_CONTACT_FILE_SIZE_BYTES = 10 * 1024 * 1024;
export const MAX_CONTACT_FILES = 5;
