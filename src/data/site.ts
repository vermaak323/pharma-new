export const SITE_CONFIG = {
  brandName: "PS Pharmacy",
  domain: "pspharmacydeoria.in",
  phone: "7348308052",
  phoneHref: "tel:+917348308052",
  whatsappNumber: "917348308052",
  email: "pshospitalp@gmail.com",
  emailHref: "mailto:pshospitalp@gmail.com",
  address:
    "IN CAMPUS OF PS HOSPITAL, NEAR JAIL CHOWKI, DANOPUR, DEORIA TEHSIL DEORIA SADAR, Deoria, Uttar Pradesh - 274001",
  shortAddress:
    "PS Hospital Campus, Near Jail Chowki, Danopur, Deoria, UP - 274001",
  mapQuery:
    "PS Hospital, Near Jail Chowki, Danopur, Deoria, Uttar Pradesh 274001",
  timings: "Open Daily · 8:00 AM – 10:00 PM (24×7 Emergency Support via PS Hospital)",
  primaryLicenseNumber: "RLF21UP2025014113",
  lastUpdated: "22 Dec 2026",
  trustMetrics: {
    activeLicenses: 2,
    registeredPharmacists: 2,
    medicinesTracked: "519+",
    lastUpdated: "22 Dec 2026",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
