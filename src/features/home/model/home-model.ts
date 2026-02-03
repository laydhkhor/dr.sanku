export type Service = {
  id: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: string;
};

export type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export const SERVICES: Service[] = [
  {
    id: "cardiology",
    title: "Cardiology Consultation",
    description: "Comprehensive heart-health assessments and personalized treatment plans.",
  },
  {
    id: "general",
    title: "General Medicine",
    description: "Thorough checkups, diagnostics, and preventive health guidance.",
  },
  {
    id: "telehealth",
    title: "Telehealth Visits",
    description: "Secure virtual consultations from the comfort of your home.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    rating: 5,
    text: "Dr. Sanku takes the time to explain everything clearly. I felt genuinely cared for during my visit.",
    source: "Google Reviews",
  },
  {
    id: "2",
    name: "Rahul Mehta",
    rating: 5,
    text: "The clinic is very organized and the staff is warm and professional. Highly recommended.",
    source: "Google Reviews",
  },
  {
    id: "3",
    name: "Ananya Rao",
    rating: 4.8,
    text: "Booking an appointment was seamless and the follow‑up care has been excellent.",
    source: "Google Reviews",
  },
];

