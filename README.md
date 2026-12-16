# Hervana — Care for Her, Care for Earth

A modern, presentation-ready FemTech & Sustainability startup prototype MVP built with React, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Vite.

## 1. Local Setup Instructions

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build & Test Commands
- **Unit Tests:** `npx vitest run`
- **TypeScript + Production Build:** `npm run build`

## 2. Architecture & Folder Structure

- `src/types/index.ts` — Core TypeScript interfaces for products, orders, appointments, OPD queue, menstrual/pregnancy trackers, and partnerships.
- `src/data/` — Illustrative product catalog (`products.ts`), simulated hospital directory (`hospitals.ts`), and bilingual rule-based health education engine (`sakhiKnowledge.ts`).
- `src/utils/healthCalculations.ts` — Timezone-safe menstrual cycle prediction, pregnancy week/trimester/EDD calculation, and sustainability impact estimator.
- `src/context/AppContext.tsx` — Centralized LocalStorage-persisted state (`hervana_v1_state`) with shared patient/admin OPD queue synchronization, toast notifications, guest demo mode, and data deletion.
- `src/components/` — Custom SVG `Logo`, responsive `Navbar`, `Footer`, and `ToastContainer`.
- `src/pages/` — 12 full-featured pages covering Store, QR Transparency, Cart/Checkout, OPD Booking & Queue, Hervana Sakhi AI, Menstrual Tracker, Pregnancy Care, Sustainability, Partnerships, Dashboard, and About/Roadmap.

## 3. Key Features

1. **Sustainable Product Store & QR Transparency:** 6 illustrative products with search, category filters, cart/demo checkout, and unique scannable QR codes linking to `/product/:id` for composition, disposal, and batch details.
2. **Smart Hospital Appointment & Live OPD Queue:** Simulated booking workflow generating digital OPD tokens (`GYN-025`) with a shared Hospital Administrator Demo Panel to advance, skip, complete, or pause the queue in real time.
3. **Hervana Sakhi (Bilingual AI Health Assistant):** English & Hindi rule-based educational assistant with emergency red-flag detection and direct appointment booking CTAs.
4. **Menstrual & Pregnancy Trackers:** Cycle logging, Recharts trend visualization, gestational week/trimester calculator, antenatal checklist, and local persistence.
5. **Sustainability & Partnerships:** Interactive plastic-waste reduction calculator, institutional partnership registration, and sample analytics.

## 4. Known Limitations & Disclaimers

- **Prototype Data:** All products, prices, hospitals, doctors, OPD tokens, and batch numbers are illustrative/simulated.
- **Medical Disclaimer:** Hervana Sakhi and health trackers are educational only and do not diagnose, prescribe, or replace professional medical care.
- **Storage:** Data is stored locally in browser `LocalStorage` with no external backend or encryption. Production deployment would require secure authentication, encrypted EHR storage, access control, and regulatory review.

## 5. Presentation Walkthrough

1. Start on **Home** (`Healthier Women. Greener Planet.`).
2. Visit **Shop**, filter products, open a **QR Code**, and add to **Cart**.
3. Complete a **Demo Purchase** in **Cart**.
4. Ask **Hervana Sakhi** a question in English or Hindi, and test emergency guidance.
5. Book an appointment in **Book Appointment**, then click **Call Next Patient** in the **Hospital Administrator Demo Panel** to watch the live queue update.
6. Explore **Women's Health**, **Pregnancy Care**, **Sustainability**, **Partnerships**, and **My Dashboard**.
7. Use **Reset Demo Data** in the top banner anytime to restore defaults.

## 6. Deployment (Vercel / Netlify)

- **Vercel:** Connect the repository, set build command `npm run build` and output directory `dist`.
- **Netlify:** Connect the repository, set build command `npm run build` and publish directory `dist`, and add a `_redirects` rule `/* /index.html 200` for client-side routing.
