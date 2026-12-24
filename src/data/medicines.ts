export type MedicineCategory =
  | "Tablets/Capsules"
  | "Syrups"
  | "Injections"
  | "Surgical/Devices"
  | "Baby Care";

export type StockStatus = "In Stock" | "Low Stock";

export interface MedicineItem {
  id: string;
  name: string;
  category: MedicineCategory;
  status: StockStatus;
  mrp: number;
  packSize: string;
}

export const MEDICINE_CATEGORIES: readonly ("All" | MedicineCategory)[] = [
  "All",
  "Tablets/Capsules",
  "Syrups",
  "Injections",
  "Surgical/Devices",
  "Baby Care",
] as const;

export const MEDICINES: MedicineItem[] = [
  {
    id: "med-01",
    name: "Betadine Gargle",
    category: "Syrups",
    status: "In Stock",
    mrp: 158.0,
    packSize: "100 ml Bottle",
  },
  {
    id: "med-02",
    name: "Betadine Liquid",
    category: "Surgical/Devices",
    status: "In Stock",
    mrp: 132.0,
    packSize: "100 ml Solution",
  },
  {
    id: "med-03",
    name: 'Bandage 4"',
    category: "Surgical/Devices",
    status: "In Stock",
    mrp: 28.0,
    packSize: "1 Roll (10 cm × 4 m)",
  },
  {
    id: "med-04",
    name: "Baby Diaper",
    category: "Baby Care",
    status: "In Stock",
    mrp: 299.0,
    packSize: "Pack of 20 (Medium)",
  },
  {
    id: "med-05",
    name: "Becosules Capsules",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 54.5,
    packSize: "Strip of 20 Capsules",
  },
  {
    id: "med-06",
    name: "Clopitab A 75",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 112.0,
    packSize: "Strip of 15 Capsules",
  },
  {
    id: "med-07",
    name: "Dalacin C 300mg",
    category: "Tablets/Capsules",
    status: "Low Stock",
    mrp: 268.0,
    packSize: "Strip of 10 Capsules",
  },
  {
    id: "med-08",
    name: "Ecosprin AV 75/20",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 78.4,
    packSize: "Strip of 15 Capsules",
  },
  {
    id: "med-09",
    name: "BiPAP Mask",
    category: "Surgical/Devices",
    status: "Low Stock",
    mrp: 2450.0,
    packSize: "1 Full-Face Mask",
  },
  {
    id: "med-10",
    name: "Augmentin 625 Duo",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 223.2,
    packSize: "Strip of 10 Tablets",
  },
  {
    id: "med-11",
    name: "Azithral 500",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 131.5,
    packSize: "Strip of 5 Tablets",
  },
  {
    id: "med-12",
    name: "Calpol 250 Pediatric Syrup",
    category: "Syrups",
    status: "In Stock",
    mrp: 48.0,
    packSize: "60 ml Bottle",
  },
  {
    id: "med-13",
    name: "Clexane 40mg Injection",
    category: "Injections",
    status: "Low Stock",
    mrp: 428.0,
    packSize: "0.4 ml Prefilled Syringe",
  },
  {
    id: "med-14",
    name: "Monocef 1g Injection",
    category: "Injections",
    status: "In Stock",
    mrp: 66.5,
    packSize: "1 Vial with WFI",
  },
  {
    id: "med-15",
    name: "Pan 40 Injection",
    category: "Injections",
    status: "In Stock",
    mrp: 52.0,
    packSize: "1 Vial (40 mg)",
  },
  {
    id: "med-16",
    name: "Digene Gel Mint",
    category: "Syrups",
    status: "In Stock",
    mrp: 162.0,
    packSize: "200 ml Bottle",
  },
  {
    id: "med-17",
    name: "Gripe Water Pediatric",
    category: "Baby Care",
    status: "In Stock",
    mrp: 75.0,
    packSize: "130 ml Bottle",
  },
  {
    id: "med-18",
    name: "Nebulizer Mask Adult",
    category: "Surgical/Devices",
    status: "In Stock",
    mrp: 145.0,
    packSize: "1 Kit with Tubing",
  },
  {
    id: "med-19",
    name: "Shelcal 500",
    category: "Tablets/Capsules",
    status: "In Stock",
    mrp: 144.3,
    packSize: "Strip of 15 Tablets",
  },
  {
    id: "med-20",
    name: "Cerelac Stage 1 Wheat",
    category: "Baby Care",
    status: "Low Stock",
    mrp: 295.0,
    packSize: "300 g Box",
  },
  {
    id: "med-21",
    name: "Creon 10000",
    category: "Tablets/Capsules",
    status: "Low Stock",
    mrp: 495.0,
    packSize: "Strip of 15 Capsules",
  },
  {
    id: "med-22",
    name: "Ascoril LS Syrup",
    category: "Syrups",
    status: "In Stock",
    mrp: 129.0,
    packSize: "100 ml Bottle",
  },
  {
    id: "med-23",
    name: "IV Cannula 20G",
    category: "Surgical/Devices",
    status: "In Stock",
    mrp: 45.0,
    packSize: "1 Sterile Unit",
  },
  {
    id: "med-24",
    name: "Human Mixtard 30/70",
    category: "Injections",
    status: "In Stock",
    mrp: 168.0,
    packSize: "10 ml Vial (40 IU/ml)",
  },
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
