import React from 'react';
import { ShieldCheck, Cpu, Rocket, Presentation } from 'lucide-react';

const INNOVATIONS = [
  { title: '1. AI-Ready Reproductive Health Assistant', status: 'Prototype Implemented', desc: 'Bilingual (EN/HI) rule-based Sakhi engine with emergency red-flag detection.' },
  { title: '2. Intelligent Digital OPD Queue Management', status: 'Prototype Implemented', desc: 'Shared patient & admin demo queue reducing hospital waiting room confusion.' },
  { title: '3. QR-Based Sustainable Product Transparency', status: 'Prototype Implemented', desc: 'Unique QR per product linking to composition, disposal, and batch details.' },
  { title: '4. Smart Menstrual Cycle Estimation', status: 'Prototype Implemented', desc: 'Local cycle logging, trend charts, and approximate next-period predictions.' },
  { title: '5. Digital Pregnancy Care Monitoring', status: 'Prototype Implemented', desc: 'Gestational week, trimester, and antenatal checklist tracking.' },
  { title: '6. Environmental Impact Analytics', status: 'Prototype Implemented', desc: 'Interactive plastic-waste reduction calculator with transparent assumptions.' },
  { title: '7. Regional Language Healthcare Accessibility', status: 'Prototype Implemented', desc: 'Hindi & English support for broader urban and rural reach.' },
  { title: '8. Digital Healthcare & Institutional Partnerships', status: 'Prototype Implemented', desc: 'Hospital & college portal for menstrual kit distribution & workshops.' },
];

const ROADMAP = [
  'Clinically validated AI health risk screening',
  'Regional-language voice assistant',
  'ABDM and ABHA integration (subject to authorization)',
  'Hospital Management System (HMS) API integration',
  'Telemedicine consultations with qualified doctors',
  'Wearable and IoT-based maternal health monitoring',
  'Encrypted electronic health records (EHR)',
  'Real payment gateway & SMS/WhatsApp notifications',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      <div className="max-w-3xl space-y-3">
        <span className="inline-block rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
          About Hervana • Care for Her, Care for Earth
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Bridging Women’s Healthcare & Environmental Sustainability
        </h1>
        <p className="text-sm sm:text-base text-[#4E6356] leading-relaxed">
          Hervana is a FemTech and sustainability startup prototype designed to make biodegradable
          menstrual care, bilingual reproductive health education, and smart hospital OPD queues
          accessible across urban and rural India.
        </p>
      </div>

      {/* Innovation Section */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#24352B] flex items-center gap-2">
          <Cpu className="h-6 w-6 text-[#285C40]" /> Technological Innovations
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INNOVATIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 space-y-2"
            >
              <span className="inline-block rounded-full bg-[#DCE8D8] px-2.5 py-0.5 text-[10px] font-semibold text-[#285C40]">
                {item.status}
              </span>
              <h3 className="font-serif text-base font-bold text-[#24352B]">{item.title}</h3>
              <p className="text-xs text-[#4E6356] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy & Roadmap */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#24352B] flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#285C40]" /> Privacy & Security Architecture
          </h2>
          <ul className="space-y-2 text-sm text-[#4E6356] list-disc pl-5">
            <li>Clear user consent before storing demonstration health records.</li>
            <li>All prototype data stays in browser LocalStorage—zero external transmission.</li>
            <li>One-click local data deletion and Guest Demo Mode.</li>
            <li>
              <strong>Future Production Requirements:</strong> Secure authentication, encrypted
              health records, role-based access control, audit logging, and regulatory review.
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-[#24352B] p-6 sm:p-8 text-white space-y-4">
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
            <Rocket className="h-6 w-6 text-[#A8C3A0]" /> Future Technology Roadmap
          </h2>
          <p className="text-xs text-[#DCE8D8]">
            Planned future integrations (not currently implemented in this prototype):
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#DCE8D8]">
            {ROADMAP.map((r) => (
              <li key={r} className="rounded-lg bg-white/10 px-3 py-2">
                • {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Presentation Walkthrough */}
      <section className="rounded-3xl border border-[#A8C3A0]/50 bg-[#FAF8F2] p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl font-bold text-[#24352B] flex items-center gap-2">
          <Presentation className="h-6 w-6 text-[#285C40]" /> Startup Presentation Demo Flow
        </h2>
        <p className="text-sm text-[#4E6356]">
          1. Explore Homepage → 2. Browse Shop & Scan Product QR → 3. Complete Demo Purchase →
          4. Ask Hervana Sakhi (EN/HI) → 5. Book OPD Appointment → 6. Advance Queue in Admin Demo
          Panel → 7. Check Menstrual & Pregnancy Trackers → 8. View Sustainability Analytics.
        </p>
      </section>
    </div>
  );
};
