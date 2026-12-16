import { Product } from '../types';

export const ILLUSTRATIVE_PRODUCTS: Product[] = [
  {
    id: 'biodegradable-pads',
    name: 'Biodegradable Sanitary Pads',
    price: 149,
    category: 'Menstrual Care',
    badge: 'Bestseller',
    shortDescription: 'Ultra-soft plant-based pads designed for Rash-free comfort (Pack of 10).',
    description:
      'Illustrative product: Crafted with organic cotton top-sheet and plant-derived absorbent core, designed to minimize plastic contact with skin while supporting responsible disposal.',
    imageBg: 'from-[#DCE8D8] to-[#FAF8F2]',
    materials: [
      'GOTS-inspired organic cotton top sheet (illustrative)',
      'Plant-based cellulose & corn-starch bio-polymer core',
      'Compostable bio-film leak barrier',
      'Fragrance-free, chlorine-free',
    ],
    sustainabilityInfo:
      'Demonstration data: Designed to reduce conventional single-use petrochemical plastic per pad compared to standard synthetic pads.',
    usageInstructions: [
      'Peel off the paper backing and press firmly onto underwear.',
      'Change every 4–6 hours depending on flow.',
      'Wrap used pad in the biodegradable disposal pouch provided.',
    ],
    disposalInstructions: [
      'Wrap securely in paper or the included bio-pouch.',
      'Dispose in designated organic/biomedical waste bin.',
      'Do NOT flush down the toilet.',
    ],
    compostingNote:
      'Demonstration guidance: Under controlled industrial composting conditions, plant-based layers break down faster than conventional plastics. Always follow local municipal waste rules.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-01',
      manufacturedDate: '2026-10-15 (Demo)',
      facility: 'Hervana Partner Unit, Pune (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: false,
    plasticSavedPerUnitGrams: 45,
  },
  {
    id: 'organic-pantyliners',
    name: 'Organic Cotton Pantyliners',
    price: 99,
    category: 'Menstrual Care',
    shortDescription: 'Breathable everyday liners for light flow and daily freshness (Pack of 20).',
    description:
      'Illustrative product: Thin, breathable pantyliners made with unbleached organic cotton for daily discharge, spotting, or backup protection.',
    imageBg: 'from-[#F4DCE3] to-[#FAF8F2]',
    materials: [
      '100% organic cotton top layer (illustrative)',
      'Plant-based absorbent pulp',
      'Breathable bio-backing',
    ],
    sustainabilityInfo:
      'Demonstration data: Eliminates synthetic fragrances and bleached rayon from daily intimate care.',
    usageInstructions: [
      'Remove adhesive strip and place centrally on clean underwear.',
      'Replace every 4 hours or as needed.',
    ],
    disposalInstructions: [
      'Fold and wrap in paper.',
      'Place in dry/sanitary waste bin; never flush.',
    ],
    compostingNote:
      'Demonstration guidance: Unsoiled cotton layers are plant-derived; soiled sanitary products should follow local sanitary waste guidelines.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-02',
      manufacturedDate: '2026-10-20 (Demo)',
      facility: 'Hervana Partner Unit, Pune (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: false,
    plasticSavedPerUnitGrams: 25,
  },
  {
    id: 'reusable-cloth-pads',
    name: 'Reusable Cloth Pads',
    price: 299,
    category: 'Reusable Care',
    badge: 'Zero Waste',
    shortDescription: 'Washable, leak-proof organic cotton pads (Set of 3, lasts up to 2 years).',
    description:
      'Illustrative product: Soft multi-layer washable cloth pads with snap buttons, ideal for college students and eco-conscious users seeking long-term savings.',
    imageBg: 'from-[#A8C3A0]/40 to-[#FAF8F2]',
    materials: [
      '4-layer organic cotton flannel',
      'Breathable PUL leak-resistant backing',
      'Nickel-free snap fasteners',
    ],
    sustainabilityInfo:
      'Demonstration data: One set of 3 reusable pads can replace dozens of disposable pads over its lifecycle.',
    usageInstructions: [
      'Snap around underwear with the soft cotton side facing up.',
      'Change every 4–6 hours.',
      'Rinse in cold water after use, then wash with mild soap.',
    ],
    disposalInstructions: [
      'Air dry completely in sunlight before storing.',
      'At end of life (18–24 months), upcycle cotton layers or dispose in textile waste.',
    ],
    compostingNote:
      'Demonstration guidance: Cotton inner layers can be separated from synthetic snap/backing at end of life.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-03',
      manufacturedDate: '2026-11-01 (Demo)',
      facility: 'Hervana Women SHG Collective, Jaipur (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: true,
    plasticSavedPerUnitGrams: 320,
  },
  {
    id: 'menstrual-cup',
    name: 'Medical-Grade Menstrual Cup',
    price: 399,
    category: 'Reusable Care',
    badge: 'Long-Lasting',
    shortDescription: 'Soft, flexible reusable cup for up to 8–10 hours of leak-free protection.',
    description:
      'Illustrative product: Ergonomic menstrual cup designed for active women and students, offering up to 8–10 hours of comfortable wear.',
    imageBg: 'from-[#DCE8D8] to-[#F4DCE3]/40',
    materials: [
      '100% medical-grade silicone (illustrative)',
      'BPA-free, latex-free, dye-free',
      'Includes organic cotton storage pouch',
    ],
    sustainabilityInfo:
      'Demonstration data: A single reusable cup can last several years, significantly reducing monthly disposable waste.',
    usageInstructions: [
      'Sterilize in boiling water for 3–5 minutes before first use.',
      'Fold (C-fold or punch-down) and insert gently.',
      'Empty, rinse, and reinsert every 8–10 hours.',
    ],
    disposalInstructions: [
      'Sterilize at the end of each cycle and store in the cotton pouch.',
      'At end of life (3–5 years), dispose in dry waste.',
    ],
    compostingNote:
      'Demonstration guidance: Silicone is not compostable but offers ultra-long reuse life.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-04',
      manufacturedDate: '2026-11-05 (Demo)',
      facility: 'Hervana MedTech Partner, Bengaluru (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: true,
    plasticSavedPerUnitGrams: 500,
  },
  {
    id: 'menstrual-hygiene-kit',
    name: 'Complete Menstrual Hygiene Kit',
    price: 599,
    category: 'Hygiene Kits',
    badge: 'College & Travel',
    shortDescription: 'All-in-one kit with biodegradable pads, liners, intimate wipes, and heat patch.',
    description:
      'Illustrative product: Thoughtfully curated kit for colleges, hostels, and rural outreach programs—combining sustainable period care with comfort essentials.',
    imageBg: 'from-[#F4DCE3]/70 to-[#DCE8D8]/60',
    materials: [
      '10 Biodegradable Pads + 10 Organic Pantyliners',
      '2 Herbal Cramp Comfort Patches',
      '1 Reusable Cotton Carry Pouch',
    ],
    sustainabilityInfo:
      'Demonstration data: Packaged in 100% recycled kraft paper with zero single-use outer plastic.',
    usageInstructions: [
      'Keep the compact pouch in your college bag or travel kit.',
      'Use pads/liners as needed and apply heat patch over clothing for cramps.',
    ],
    disposalInstructions: [
      'Wrap used pads in disposal pouches.',
      'Recycle the outer kraft box.',
    ],
    compostingNote:
      'Demonstration guidance: Kraft packaging is recyclable; pads follow sanitary waste disposal.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-05',
      manufacturedDate: '2026-11-10 (Demo)',
      facility: 'Hervana Partner Unit, Pune (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: false,
    plasticSavedPerUnitGrams: 85,
  },
  {
    id: 'postpartum-care-kit',
    name: 'Postpartum Recovery Care Kit',
    price: 799,
    category: 'Postpartum Care',
    badge: 'New Mothers',
    shortDescription: 'Gentle, extra-absorbent maternity pads, perineal wash bottle, and soothing balm.',
    description:
      'Illustrative product: Designed in consultation with maternal health educators to support new mothers during the crucial first weeks after childbirth.',
    imageBg: 'from-[#FAF8F2] to-[#F4DCE3]',
    materials: [
      '12 Extra-long organic cotton maternity pads',
      '1 BPA-free peri-wash bottle',
      '1 Chamomile & calendula soothing balm (illustrative)',
    ],
    sustainabilityInfo:
      'Demonstration data: Uses unbleached organic cotton to protect sensitive postpartum skin.',
    usageInstructions: [
      'Use maternity pads during heavy postpartum bleeding (lochia).',
      'Use peri-wash bottle with lukewarm water for gentle cleansing.',
    ],
    disposalInstructions: [
      'Wrap used maternity pads securely and dispose in sanitary waste.',
      'Reuse or recycle the wash bottle after thorough cleaning.',
    ],
    compostingNote:
      'Demonstration guidance: Outer box is recyclable cardboard.',
    batchInfo: {
      batchNumber: 'HRV-DEMO-2026-06',
      manufacturedDate: '2026-11-12 (Demo)',
      facility: 'Hervana Maternal Care Unit, Delhi (Simulated)',
      qualityCheck: 'Passed — Demonstration Batch',
    },
    isReusable: false,
    plasticSavedPerUnitGrams: 110,
  },
];
