export interface RegisteredPharmacist {
  id: string;
  name: string;
  qualification: string;
  registrationNumber: string;
  authority: string;
  status: "Currently Appointed";
  updatedDate: string;
  initials: string;
  photoAlt: string;
}

export const REGISTERED_PHARMACISTS: RegisteredPharmacist[] = [
  {
    id: "km-rani-kumari",
    name: "Km Rani Kumari",
    qualification: "D.Pharma",
    registrationNumber: "REG/181022/0040168",
    authority: "Uttar Pradesh Pharmacy Council",
    status: "Currently Appointed",
    updatedDate: "22 Dec 2026",
    initials: "RK",
    photoAlt: "Km Rani Kumari — Registered Pharmacist (D.Pharma) at PS Pharmacy",
  },
  {
    id: "vishal-kumar",
    name: "Vishal Kumar",
    qualification: "D.Pharma",
    registrationNumber: "REG/160223/0061989",
    authority: "Uttar Pradesh Pharmacy Council",
    status: "Currently Appointed",
    updatedDate: "22 Dec 2026",
    initials: "VK",
    photoAlt: "Vishal Kumar — Registered Pharmacist (D.Pharma) at PS Pharmacy",
  },
];
