export type ClinicCategory = "all" | "dental" | "medspa" | "dermatology" | "plastics";

export interface Treatment {
  id: string;
  name: string;
  category: Exclude<ClinicCategory, "all">;
  categoryLabel: string;
  duration: string;
  downtime: string;
  price: string;
  monthlyFrom: string;
  summary: string;
  highlights: string[];
  popular?: boolean;
}

export interface Specialist {
  name: string;
  credentials: string;
  role: string;
  experience: string;
  specialty: string;
}

export const TREATMENTS: Treatment[] = [
  {
    id: "porcelain-veneers",
    name: "Ultra-Thin Porcelain Veneers",
    category: "dental",
    categoryLabel: "Cosmetic Dental",
    duration: "2 Visits",
    downtime: "Zero Downtime",
    price: "$1,450 / tooth",
    monthlyFrom: "$189/mo",
    popular: true,
    summary: "Hand-layered Swiss porcelain veneers designed with 3D digital smile simulation before any tooth prep.",
    highlights: ["3D Digital Smile Trial preview", "Minimal-prep enamel preservation", "15-year clinical luster warranty"],
  },
  {
    id: "invisalign-diamond",
    name: "Clear Aligner & Laser Whitening",
    category: "dental",
    categoryLabel: "Cosmetic Dental",
    duration: "6–12 Months",
    downtime: "None",
    price: "$4,200 complete",
    monthlyFrom: "$145/mo",
    summary: "Diamond-tier Invisalign® paired with Philips Zoom! sensitivity-free laser whitening and iTero 3D scans.",
    highlights: ["No messy putty impressions", "Complimentary Vivera retainers", "Remote AI progress check-ins"],
  },
  {
    id: "micro-tox-filler",
    name: "Full-Face Facial Balancing (Tox + HA)",
    category: "medspa",
    categoryLabel: "Med Spa",
    duration: "45 Mins",
    downtime: "Minimal (24h)",
    price: "$890 package",
    monthlyFrom: "$74/mo",
    popular: true,
    summary: "Natural, undetectable micro-dosed neuromodulators and biostimulatory filler tailored to facial proportions.",
    highlights: ["Ultrasound-guided vascular safety", "Performed exclusively by MD/NP injectors", "Complimentary 2-week touch-up"],
  },
  {
    id: "morpheus-laser",
    name: "BBL HEROic™ + Moxi Laser Resurfacing",
    category: "dermatology",
    categoryLabel: "Dermatology",
    duration: "60 Mins",
    downtime: "2–3 Days",
    price: "$950 / session",
    monthlyFrom: "$79/mo",
    summary: "Dual-wavelength photofacial and non-ablative fractional laser targeting sun damage, melasma, and pores.",
    highlights: ["Safe across Fitzpatrick skin types I–V", "Stimulates deep dermal collagen", "Medical-grade recovery kit included"],
  },
  {
    id: "hydrafacial-md",
    name: "Platinum Exosome HydraFacial MD",
    category: "medspa",
    categoryLabel: "Med Spa",
    duration: "60 Mins",
    downtime: "Zero Downtime",
    price: "$345 / session",
    monthlyFrom: "$199/mo VIP",
    summary: "Lymphatic drainage, painless vortex extraction, LED phototherapy, and topical exosome infusion for instant glow.",
    highlights: ["Red-carpet ready immediately", "Custom peptide booster selection", "Included in Lumina Glow VIP"],
  },
  {
    id: "deep-plane-consult",
    name: "Deep-Plane Facial Rejuvenation Consult",
    category: "plastics",
    categoryLabel: "Plastic Surgery",
    duration: "60-Min 3D Consult",
    downtime: "10–14 Days",
    price: "$250 consult (credited)",
    monthlyFrom: "0% Financing",
    summary: "Private surgical consultation with Vectra 3D imaging for deep-plane facelift, blepharoplasty, or preservation rhinoplasty.",
    highlights: ["Double board-certified facial surgeon", "AAAASF accredited private OR suite", "Concierge post-op nursing care"],
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    name: "Dr. Elena Vance, DDS, AACD",
    credentials: "UCLA School of Dentistry • Accredited Cosmetic Dentist",
    role: "Director of Aesthetic Dentistry",
    experience: "14+ Years • 3,200+ Smile Designs",
    specialty: "Porcelain Veneers & Full-Mouth Rehabilitation",
  },
  {
    name: "Dr. Julian Sterling, MD, FACS",
    credentials: "Johns Hopkins Trained • Double Board-Certified",
    role: "Lead Facial Plastic Surgeon",
    experience: "16+ Years • Top Doctor 2024–2026",
    specialty: "Deep-Plane Facelift & Preservation Rhinoplasty",
  },
  {
    name: "Dr. Maya Lin, MD, FAAD",
    credentials: "Stanford Dermatology Residency • Board-Certified",
    role: "Medical Director, Laser & Med Spa",
    experience: "11+ Years • Clinical Laser Researcher",
    specialty: "BBL/Moxi Lasers, Biostimulators & Melasma",
  },
];

export const TIME_SLOTS = ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:45 PM"];
