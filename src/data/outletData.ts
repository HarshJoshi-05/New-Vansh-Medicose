export interface LicenseRecord {
  id: string;
  badge: string;
  status: string;
  title: string;
  number: string;
  description: string;
  issuedDate: string;
  validUpTo: string;
  issuingAuthority: string;
  ruleReference: string;
  scopeSummary: string;
}

export interface PharmacistProfile {
  id: string;
  initials: string;
  role: string;
  name: string;
  qualification: string;
  registrationNumber: string;
  languages: string;
  council: string;
  dutyHours: string;
  responsibilities: string[];
  verifiedNote: string;
}

export type MedicineCategory =
  | "All"
  | "Allopathic"
  | "Cold-Chain"
  | "Schedule H1"
  | "Ayurvedic"
  | "Surgical & OTC";

export interface StockItem {
  id: string;
  brandName: string;
  composition: string;
  manufacturer: string;
  hsn: string;
  schedule: string;
  categories: Exclude<MedicineCategory, "All">[];
  batchNo: string;
  expiry: string;
  expirySortKey: number;
  units: number;
  mrp: number;
  storageRule: string;
  prescriptionRule: string;
  coldChain?: boolean;
}

export interface TempLogPoint {
  day: string;
  morning: number;
  evening: number;
}

export interface ReviewItem {
  id: string;
  name: string;
  locality: string;
  outletTag: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export const STORE_INFO = {
  shortName: "New Vansh Medicose",
  fullName: "New Vansh Medicose & Departmental Store",
  sectorTitle: "Sector 62 Noida",
  eyebrow: "UPFSDA Compliance Showcase · Sample Outlet Record",
  shortAddress:
    "Shop No. 6, B-Block Market, Shiv Park, Near Fortis Hospital, Sector 62, Noida – 201301",
  fullAddress:
    "New Vansh Medicose & Departmental Store, Shop No. 6, B-Block Market, Shiv Park, Near Fortis Hospital, Sector 62, Noida, Uttar Pradesh 201301",
  primaryPhone: "+91 98915 11817",
  primaryPhoneDisplay: "98915-11817",
  secondaryPhone: "+91 99106 61955",
  landline: "0120-2401900",
  hours: "Open daily · 09:00 AM – 10:30 PM",
  googleMapsUrl:
    "https://www.google.com/maps/place/New+Vansh+Medicos+%26+Departmental+Store/@28.6198008,77.3703253,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce55c64d23fdf:0x3cd4fd3e91fd0055!8m2!3d28.6198008!4d77.3703253!16s%2Fg%2F124stdrm9?entry=ttu",
  rating: "4.3 / 5",
};

export const LICENSE_RECORDS: LicenseRecord[] = [
  {
    id: "form-20",
    badge: "Form 20",
    status: "Active (Sample)",
    title: "Retail Drug License (Non-Biological)",
    number: "UP-GBN-20-2024-018412",
    description:
      "Authorizes retail sale, stocking, and dispensing of Allopathic drugs other than those specified in Schedules C, C(1), and X under Rule 61(1) of the Drugs Rules, 1945.",
    issuedDate: "01 Jan 2024",
    validUpTo: "31 Dec 2029",
    issuingAuthority:
      "Licensing Authority, Drug Administration (UPFSDA), Gautam Buddha Nagar",
    ruleReference: "Rule 61(1) · Drugs & Cosmetics Rules, 1945",
    scopeSummary:
      "Covers general allopathic tablets, capsules, syrups, ointments, and non-biological OTC formulations stored under ambient air-conditioned retail shelving (< 25°C).",
  },
  {
    id: "form-21",
    badge: "Form 21",
    status: "Active (Sample)",
    title: "Retail Drug License (Schedule C & C1)",
    number: "UP-GBN-21-2024-018413",
    description:
      "Authorizes retail sale and cold-chain storage of biological and special products under Schedules C and C(1) (insulins, vaccines, ophthalmic preparations) under Rule 61(2).",
    issuedDate: "01 Jan 2024",
    validUpTo: "31 Dec 2029",
    issuingAuthority:
      "Licensing Authority, Drug Administration (UPFSDA), Gautam Buddha Nagar",
    ruleReference: "Rule 61(2) · Drugs & Cosmetics Rules, 1945",
    scopeSummary:
      "Mandates dedicated 2°C–8°C medical refrigeration with inverter backup and twice-daily manual temperature verification for insulins, eye drops, and biologicals.",
  },
  {
    id: "fssai",
    badge: "FSSAI Reg.",
    status: "Active (Sample)",
    title: "Food Safety & Nutraceutical Registration",
    number: "22724103000819",
    description:
      "Covers packaged health supplements, infant nutrition, protein powders, electrolyte drinks, diabetic food items, and departmental wellness staples sold across the retail counter.",
    issuedDate: "14 Feb 2024",
    validUpTo: "13 Feb 2029",
    issuingAuthority: "Food Safety & Drug Administration, Uttar Pradesh",
    ruleReference: "Food Safety and Standards Act, 2006",
    scopeSummary:
      "Authorizes retail storage and sale of sealed nutraceuticals, baby nutrition formulas, ORS/electrolytes, and packaged departmental health foods.",
  },
  {
    id: "gstin",
    badge: "GSTIN",
    status: "Active (Sample)",
    title: "Taxpayer Identification (Sample Record)",
    number: "09AABFN6241K1Z4",
    description:
      "Issued to New Vansh Medicose & Departmental Store (sample retail entity) for GST-compliant tax invoicing with batch number, expiry, and HSN disclosure on every cash memo.",
    issuedDate: "01 Jul 2017",
    validUpTo: "Active Continuous",
    issuingAuthority:
      "Commercial Tax Department, Uttar Pradesh (Jurisdiction: Noida)",
    ruleReference: "UP GST Act, 2017 · Retail Pharmacy & Departmental Billing",
    scopeSummary:
      "Supports itemised GST invoicing (5% / 12% / 18% slabs) with printed batch numbers, expiry dates, and HSN codes for every medicine and departmental item.",
  },
];

export const PHARMACISTS: PharmacistProfile[] = [
  {
    id: "primary-pharmacist",
    initials: "AS",
    role: "Primary Registered Pharmacist",
    name: "Mr. Anil Kumar Sharma",
    qualification: "B.Pharm (AKTU, Lucknow) · 10 years experience",
    registrationNumber: "UPSPC-R-051942",
    languages: "Hindi, English",
    council: "Uttar Pradesh State Pharmacy Council",
    dutyHours: "Monday – Saturday · 09:00 AM – 09:00 PM",
    responsibilities: [
      "Prescription audit & dosage guidance",
      "Schedule H1 register compliance",
      "Cold-chain insulin counselling",
      "Chronic-care refill coordination",
    ],
    verifiedNote: "Sample renewal verified · Jan 2026",
  },
  {
    id: "reliever-pharmacist",
    initials: "PG",
    role: "Reliever Pharmacist",
    name: "Ms. Pooja Gupta",
    qualification: "D.Pharm (BTEUP, Lucknow) · 6 years experience",
    registrationNumber: "UPSPC-R-083417",
    languages: "Hindi, English",
    council: "Uttar Pradesh State Pharmacy Council",
    dutyHours:
      "Sunday full day & Weekday late hours (09:00 AM – 10:30 PM)",
    responsibilities: [
      "OTC & maternal-care guidance",
      "Expiry & near-expiry quarantine logs",
      "Home-delivery dispatch verification",
      "Basic vitals & glucometer demo",
    ],
    verifiedNote: "Sample renewal verified · Jan 2026",
  },
];

export const STOCK_ITEMS: StockItem[] = [
  {
    id: "sku-1",
    brandName: "Accu-Chek Active Test Strips",
    composition: "Blood Glucose Diagnostic Strips",
    manufacturer: "Roche Diabetes Care India",
    hsn: "38220090",
    schedule: "Medical Device (Class B)",
    categories: ["Surgical & OTC"],
    batchNo: "AC26D621",
    expiry: "Nov 2027",
    expirySortKey: 202711,
    units: 18,
    mrp: 1099,
    storageRule: "Store in tightly capped vial below 30°C; protect from moisture and direct sunlight.",
    prescriptionRule: "OTC diagnostic device; no prescription required. Verify vial seal before dispatch.",
  },
  {
    id: "sku-2",
    brandName: "Augmentin 625 Duo Tablet",
    composition: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    manufacturer: "GlaxoSmithKline Pharmaceuticals",
    hsn: "30041020",
    schedule: "Schedule H1",
    categories: ["Allopathic", "Schedule H1"],
    batchNo: "AG26B412",
    expiry: "Aug 2028",
    expirySortKey: 202808,
    units: 42,
    mrp: 205,
    storageRule: "Store below 25°C in a dry place; keep in original Alu-Alu blister strip.",
    prescriptionRule: "Strict Schedule H1 antibiotic. Dispense only against valid RMP prescription with register entry.",
  },
  {
    id: "sku-3",
    brandName: "Azee 500 Tablet",
    composition: "Azithromycin IP 500mg",
    manufacturer: "Cipla Ltd.",
    hsn: "30042034",
    schedule: "Schedule H1",
    categories: ["Allopathic", "Schedule H1"],
    batchNo: "AZ26C504",
    expiry: "Feb 2029",
    expirySortKey: 202902,
    units: 9,
    mrp: 132,
    storageRule: "Store at room temperature below 25°C away from humidity.",
    prescriptionRule: "Schedule H1 antibiotic. Log patient name, prescriber details, and quantity in H1 register.",
  },
  {
    id: "sku-4",
    brandName: "Betadine 10% Antiseptic Solution",
    composition: "Povidone-Iodine IP 10% w/v",
    manufacturer: "Win-Medicare Pvt. Ltd.",
    hsn: "30049099",
    schedule: "Non-Schedule OTC",
    categories: ["Surgical & OTC"],
    batchNo: "BT26E302",
    expiry: "Apr 2029",
    expirySortKey: 202904,
    units: 31,
    mrp: 145,
    storageRule: "Store below 25°C in original light-resistant bottle; keep cap tightly closed.",
    prescriptionRule: "Non-Schedule OTC topical antiseptic. Advise external use only.",
  },
  {
    id: "sku-5",
    brandName: "Dabur Chyawanprash Awaleha",
    composition: "Amla + 40 Ayurvedic herbs formulation",
    manufacturer: "Dabur India Ltd.",
    hsn: "30049011",
    schedule: "Ayurvedic Proprietary",
    categories: ["Ayurvedic"],
    batchNo: "DC26G063",
    expiry: "Jun 2028",
    expirySortKey: 202806,
    units: 22,
    mrp: 395,
    storageRule: "Store in a cool, dry place away from direct heat; do not refrigerate.",
    prescriptionRule: "Ayurvedic OTC wellness formulation; no prescription required.",
  },
  {
    id: "sku-6",
    brandName: "Dolo 650 Tablet",
    composition: "Paracetamol IP 650mg",
    manufacturer: "Micro Labs Ltd.",
    hsn: "30049099",
    schedule: "Non-Schedule OTC",
    categories: ["Allopathic", "Surgical & OTC"],
    batchNo: "DL26A774",
    expiry: "Dec 2029",
    expirySortKey: 202912,
    units: 140,
    mrp: 34,
    storageRule: "Store below 30°C protected from light and moisture.",
    prescriptionRule: "OTC antipyretic/analgesic; counsel patients not to exceed 4 doses in 24 hours.",
  },
  {
    id: "sku-7",
    brandName: "Electral ORS Powder Sachet",
    composition: "WHO Formula Oral Rehydration Salts",
    manufacturer: "FDC Limited",
    hsn: "30049099",
    schedule: "Non-Schedule OTC",
    categories: ["Allopathic", "Surgical & OTC"],
    batchNo: "EL26F418",
    expiry: "May 2028",
    expirySortKey: 202805,
    units: 112,
    mrp: 22,
    storageRule: "Store in a cool, dry place; use reconstituted solution within 24 hours.",
    prescriptionRule: "OTC oral rehydration therapy; advise dissolving entire sachet in 1 litre clean drinking water.",
  },
  {
    id: "sku-8",
    brandName: "Glycomet-GP 1 Tablet PR",
    composition: "Glimepiride 1mg + Metformin 500mg",
    manufacturer: "USV Pvt. Ltd.",
    hsn: "30049099",
    schedule: "Schedule H",
    categories: ["Allopathic"],
    batchNo: "GG26F338",
    expiry: "May 2028",
    expirySortKey: 202805,
    units: 64,
    mrp: 156,
    storageRule: "Store below 25°C in dry retail shelving.",
    prescriptionRule: "Schedule H prescription medicine. Dispense against valid physician prescription; advise taking with meals.",
  },
  {
    id: "sku-9",
    brandName: "Himalaya Liv.52 DS Tablet",
    composition: "Himsra, Kasani, Mandur Bhasma (Ayurvedic)",
    manufacturer: "Himalaya Wellness Company",
    hsn: "30049011",
    schedule: "Classical Ayurvedic",
    categories: ["Ayurvedic"],
    batchNo: "LV26H214",
    expiry: "Jul 2029",
    expirySortKey: 202907,
    units: 38,
    mrp: 240,
    storageRule: "Store in a cool, dry place below 25°C.",
    prescriptionRule: "Ayurvedic hepatoprotective formulation; OTC availability.",
  },
  {
    id: "sku-10",
    brandName: "Humalog Mix 25 KwikPen",
    composition: "Insulin Lispro Protamine 75% / Lispro 25%",
    manufacturer: "Eli Lilly & Company India",
    hsn: "30043110",
    schedule: "Schedule H · Cold-Chain",
    categories: ["Allopathic", "Cold-Chain"],
    batchNo: "HM26K112",
    expiry: "Jun 2028",
    expirySortKey: 202806,
    units: 6,
    mrp: 725,
    storageRule: "Strict 2°C–8°C medical refrigerator storage. Never freeze; issue with gel ice-pack if requested.",
    prescriptionRule: "Schedule H cold-chain biological. Dispense only under pharmacist supervision with valid prescription.",
    coldChain: true,
  },
  {
    id: "sku-11",
    brandName: "Lantus SoloStar 100 IU/ml Pen",
    composition: "Insulin Glargine (rDNA origin)",
    manufacturer: "Sanofi Healthcare India",
    hsn: "30043110",
    schedule: "Schedule H · Cold-Chain",
    categories: ["Allopathic", "Cold-Chain"],
    batchNo: "LN94C087",
    expiry: "May 2028",
    expirySortKey: 202805,
    units: 14,
    mrp: 685,
    storageRule: "Dedicated 2°C–8°C refrigerator storage; once in use by patient, keep below 25°C for up to 28 days.",
    prescriptionRule: "Schedule H cold-chain biological. Verify needle compatibility and storage instructions at counter.",
    coldChain: true,
  },
  {
    id: "sku-12",
    brandName: "Moxikind-CV 625 Tablet",
    composition: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    manufacturer: "Mankind Pharma",
    hsn: "30041020",
    schedule: "Schedule H1",
    categories: ["Allopathic", "Schedule H1"],
    batchNo: "MK26B905",
    expiry: "Jul 2027",
    expirySortKey: 202707,
    units: 26,
    mrp: 198,
    storageRule: "Store below 25°C away from moisture.",
    prescriptionRule: "Schedule H1 antibiotic. Valid signed prescription and Schedule H1 register entry mandatory.",
  },
  {
    id: "sku-13",
    brandName: "Omron HEM-7120 BP Monitor",
    composition: "Automatic Upper Arm Digital BP Monitor",
    manufacturer: "Omron Healthcare India",
    hsn: "90189099",
    schedule: "Medical Device",
    categories: ["Surgical & OTC"],
    batchNo: "OM26J019",
    expiry: "N/A (3-yr warranty)",
    expirySortKey: 209912,
    units: 7,
    mrp: 2390,
    storageRule: "Store in dry display cabinet; remove batteries if stored long-term.",
    prescriptionRule: "Class B medical device; pharmacist can demonstrate cuff placement at counter.",
  },
  {
    id: "sku-14",
    brandName: "Pan-D Capsule PR",
    composition: "Pantoprazole 40mg + Domperidone 30mg",
    manufacturer: "Alkem Laboratories",
    hsn: "30049099",
    schedule: "Schedule H",
    categories: ["Allopathic"],
    batchNo: "PD26E198",
    expiry: "Apr 2028",
    expirySortKey: 202804,
    units: 86,
    mrp: 215,
    storageRule: "Store below 25°C in dry place.",
    prescriptionRule: "Schedule H prescription drug. Advise taking 30 minutes before breakfast on empty stomach.",
  },
  {
    id: "sku-15",
    brandName: "Shelcal 500 Tablet",
    composition: "Elemental Calcium 500mg + Vitamin D3 250 IU",
    manufacturer: "Torrent Pharmaceuticals",
    hsn: "30045090",
    schedule: "Non-Schedule OTC",
    categories: ["Allopathic", "Surgical & OTC"],
    batchNo: "SC26E841",
    expiry: "Oct 2028",
    expirySortKey: 202810,
    units: 72,
    mrp: 144,
    storageRule: "Store below 25°C away from direct light.",
    prescriptionRule: "OTC nutritional supplement; advise spacing apart from iron supplements.",
  },
  {
    id: "sku-16",
    brandName: "Telma 40 Tablet",
    composition: "Telmisartan IP 40mg",
    manufacturer: "Glenmark Pharmaceuticals",
    hsn: "30049099",
    schedule: "Schedule H",
    categories: ["Allopathic"],
    batchNo: "TM26D219",
    expiry: "Mar 2029",
    expirySortKey: 202903,
    units: 58,
    mrp: 245,
    storageRule: "Store in original blister pack below 25°C (moisture-sensitive).",
    prescriptionRule: "Schedule H antihypertensive. Dispense strictly against valid prescription; do not substitute without prescriber approval.",
  },
];

export const COLD_CHAIN_LOGS: TempLogPoint[] = [
  { day: "Mon", morning: 4.1, evening: 4.5 },
  { day: "Tue", morning: 3.9, evening: 4.3 },
  { day: "Wed", morning: 4.2, evening: 4.8 },
  { day: "Thu", morning: 4.0, evening: 4.4 },
  { day: "Fri", morning: 3.8, evening: 4.2 },
  { day: "Sat", morning: 4.3, evening: 4.6 },
  { day: "Sun", morning: 4.1, evening: 4.4 },
];

export const REVIEWS_ROW_1: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Rohit Verma",
    locality: "Shiv Park, Sector 62",
    outletTag: "Sector 62 Noida",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Anil ji at the counter explains dosage schedules clearly for elderly patients. Having a dependable chemist right in B-Block Market near Fortis is very reassuring.",
  },
  {
    id: "rev-2",
    name: "Meenakshi Iyer",
    locality: "B-Block, Sector 62",
    outletTag: "Sector 62 Noida",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Ordered my father's monthly BP and diabetes refills on phone. Same batch dates, properly sealed strips, and we also picked up baby care and daily departmental items together.",
  },
  {
    id: "rev-3",
    name: "Karan Malhotra",
    locality: "Indirapuram / NH-24",
    outletTag: "Sector 62 Noida",
    rating: 4,
    timeAgo: "1 month ago",
    text: "Well-stocked medical and departmental store near Fortis Hospital. Found post-discharge surgical dressings and Accu-Chek strips immediately without hunting multiple shops.",
  },
];

export const REVIEWS_ROW_2: ReviewItem[] = [
  {
    id: "rev-4",
    name: "Sandeep Chauhan",
    locality: "Sector 62A, Noida",
    outletTag: "Sector 62 Noida",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Very clean billing with batch number and expiry printed clearly on every receipt. Staff never pushes random substitutes without checking with the doctor.",
  },
  {
    id: "rev-5",
    name: "Priya Nair",
    locality: "Sector 62, Noida",
    outletTag: "Sector 62 Noida",
    rating: 5,
    timeAgo: "3 weeks ago",
    text: "Called 98915-11817 late evening when my daughter had a high fever. They confirmed pediatric syrup stock immediately and kept it ready at the counter.",
  },
  {
    id: "rev-6",
    name: "Amitabh Saxena",
    locality: "Khora / Electronic City",
    outletTag: "Sector 62 Noida",
    rating: 4,
    timeAgo: "2 weeks ago",
    text: "Genuine allopathic medicines, cold-chain insulins kept properly refrigerated, plus everyday departmental essentials all under one roof in Shiv Park.",
  },
];
