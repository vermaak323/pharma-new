export interface PharmacyLicense {
  id: string;
  tier: "Primary" | "Secondary";
  licenseNumber: string;
  formType: string;
  formNote?: string;
  status: "Valid";
  issueDate: string;
  validUntil: string;
  holderName: string;
  establishmentName: string;
  premisesAddress: string;
  issuingAuthority: string;
}

export const PHARMACY_LICENSES: PharmacyLicense[] = [
  {
    id: "primary-form-20",
    tier: "Primary",
    licenseNumber: "RLF21UP2025014113",
    formType: "Form 20 (Retail Drug License)",
    status: "Valid",
    issueDate: "26 Jun 2025",
    validUntil: "25 Jun 2030",
    holderName: "Pradeep Kumar",
    establishmentName: "PS Pharmacy",
    premisesAddress:
      "IN CAMPUS OF PS HOSPITAL, NEAR JAIL CHOWKI, DANOPUR, DEORIA TEHSIL DEORIA SADAR, Deoria, Uttar Pradesh - 274001",
    issuingAuthority:
      "Food Safety and Drug Administration, Gorakhpur Division, Office of Commissioner, Gorakhpur, Uttar Pradesh - 273001, India",
  },
  {
    id: "secondary-form-21",
    tier: "Secondary",
    licenseNumber: "RLF21UP2025014167",
    formType: "Form 21 (Schedule C & C(1) Retail License)",
    // Note: Confirm with PS Pharmacy regulatory records whether RLF21UP2025014167 is Form 21 or Form 20.
    formNote: "Confirm Form 21 vs Form 20 classification against physical certificate.",
    status: "Valid",
    issueDate: "26 Jun 2025",
    validUntil: "25 Jun 2030",
    holderName: "Pradeep Kumar",
    establishmentName: "PS Pharmacy",
    premisesAddress:
      "IN CAMPUS OF PS HOSPITAL, NEAR JAIL CHOWKI, DANOPUR, DEORIA TEHSIL DEORIA SADAR, Deoria, Uttar Pradesh - 274001",
    issuingAuthority:
      "Food Safety and Drug Administration, Gorakhpur Division, Office of Commissioner, Gorakhpur, Uttar Pradesh - 273001, India",
  },
];
