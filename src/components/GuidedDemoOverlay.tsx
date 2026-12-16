import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, ArrowLeft, RotateCcw, Presentation } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DEMO_STEPS = [
  {
    title: '1. Browse Sustainable Menstrual Products',
    desc: 'Explore Hervana’s 6 illustrative eco-care products with search, category filters, and branded packaging.',
    route: '/shop',
  },
  {
    title: '2. Scan a Product Transparency QR Code',
    desc: 'Every product has a unique QR code linking to material composition, safe disposal, and demo batch details.',
    route: '/product/biodegradable-pads',
  },
  {
    title: '3. Complete a Demo Purchase',
    desc: 'Update quantities in the cart and place a simulated order persisted in LocalStorage.',
    route: '/cart',
  },
  {
    title: '4. Ask Hervana Sakhi (EN / हिंदी)',
    desc: 'Try asking a menstrual health question in English or Hindi, or test emergency red-flag guidance.',
    route: '/assistant',
  },
  {
    title: '5. Book a Hospital Appointment',
    desc: 'Select city, simulated hospital, department, doctor, and slot to book an OPD visit.',
    route: '/book-appointment',
  },
  {
    title: '6. Generate a Digital OPD Token',
    desc: 'A deterministic, sequential OPD token (e.g. GYN-025) is generated and synced with the live queue.',
    route: '/book-appointment',
  },
  {
    title: '7. Advance Queue via Admin Panel',
    desc: 'Click "Call Next Patient" in the Hospital Administrator Demo Panel to watch the patient view update live.',
    route: '/book-appointment',
  },
  {
    title: '8. Receive Approaching-Turn Notification',
    desc: 'When your token is 1–2 patients away, an in-app notification appears in My Dashboard.',
    route: '/dashboard',
  },
  {
    title: '9. Launch Simulated Doctor Consultation',
    desc: 'Browse fictional specialists in Hervana Connect, enter the waiting room, and test simulated video/chat.',
    route: '/connect',
  },
  {
    title: '10. Explore Period & Pregnancy Tracking',
    desc: 'Log cycles, edit entries, view trend charts, and calculate approximate gestational weeks.',
    route: '/womens-health',
  },
  {
    title: '11. View Sustainability Analytics',
    desc: 'Use the interactive calculator to estimate annual plastic-waste reduction with transparent assumptions.',
    route: '/sustainability',
  },
];

export const GuidedDemoOverlay: React.FC = () => {
  const { isDemoOpen, demoStep, setDemoStep, closeLiveDemo, resetDemoData } = useApp();
  const navigate = useNavigate();

  if (!isDemoOpen) return null;

  const current = DEMO_STEPS[demoStep] || DEMO_STEPS[0];

  const goToStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, idx));
    setDemoStep(clamped);
    navigate(DEMO_STEPS[clamped].route);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 w-full max-w-md rounded-3xl border border-[#285C40]/30 bg-white p-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#A8C3A0]/30 pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#285C40]">
          <Presentation className="h-4 w-4" /> Live Demo ({demoStep + 1}/{DEMO_STEPS.length})
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={resetDemoData}
            title="Reset Demo Data"
            className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F2] border border-[#A8C3A0]/50 px-2.5 py-1 text-[11px] font-semibold text-[#285C40] hover:bg-[#DCE8D8]/50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
          <button
            onClick={closeLiveDemo}
            aria-label="Close Live Demo"
            className="text-[#4E6356] hover:text-[#24352B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="py-3 space-y-1.5">
        <h3 className="font-serif text-lg font-bold text-[#24352B]">{current.title}</h3>
        <p className="text-xs text-[#4E6356] leading-relaxed">{current.desc}</p>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => goToStep(demoStep - 1)}
          disabled={demoStep === 0}
          className="inline-flex items-center gap-1 rounded-full border border-[#A8C3A0] px-3.5 py-1.5 text-xs font-semibold text-[#285C40] disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Prev
        </button>
        <button
          onClick={() => goToStep(demoStep)}
          className="text-xs font-semibold text-[#285C40] hover:underline"
        >
          Open Page
        </button>
        {demoStep < DEMO_STEPS.length - 1 ? (
          <button
            onClick={() => goToStep(demoStep + 1)}
            className="inline-flex items-center gap-1 rounded-full bg-[#285C40] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E4731]"
          >
            Next <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            onClick={closeLiveDemo}
            className="rounded-full bg-[#285C40] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E4731]"
          >
            Finish Demo
          </button>
        )}
      </div>
    </div>
  );
};
