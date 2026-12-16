import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Leaf,
  QrCode,
  MessageCircleHeart,
  Activity,
  Baby,
  Building2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../data/products';
import { useApp } from '../context/AppContext';

const FAQS = [
  {
    q: 'Are the products and hospital bookings on this site real?',
    a: 'This is a functional startup prototype MVP. All products, prices, hospitals, doctors, OPD tokens, and batch numbers are clearly labelled illustrative/demonstration data.',
  },
  {
    q: 'How does the Smart OPD Queue work?',
    a: 'Patients receive a digital OPD token upon booking. A shared simulated queue lets you watch live updates as the Hospital Admin Demo Panel advances, skips, or pauses the queue.',
  },
  {
    q: 'Is Hervana Sakhi a replacement for a doctor?',
    a: 'No. Hervana Sakhi is an educational health assistant in English and Hindi. It never diagnoses or prescribes, and advises urgent medical care for red-flag symptoms.',
  },
  {
    q: 'How is my health data stored?',
    a: 'In this prototype, data is stored locally in your browser via LocalStorage. No personal health data is sent to any external server, and you can delete it anytime.',
  },
];

export const HomePage: React.FC = () => {
  const { addToCart, queueState } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8F2] via-[#DCE8D8]/35 to-[#F4DCE3]/40 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#285C40]/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#285C40] shadow-sm">
                <Leaf className="h-3.5 w-3.5" />
                Care for Her, Care for Earth • FemTech & Sustainability
              </span>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-[#24352B] sm:text-5xl lg:text-6xl leading-[1.12]">
                Healthier Women.{' '}
                <span className="text-[#285C40]">Greener Planet.</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-[#4E6356] leading-relaxed">
                Empowering women through sustainable menstrual care, accessible reproductive
                healthcare, and intelligent health technology.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-[#285C40] px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#1E4731] transition"
                >
                  Explore Hervana
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full border border-[#285C40] bg-white px-7 py-3.5 text-sm font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40 transition"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book a Consultation
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#A8C3A0]/40 max-w-lg">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#285C40]">6+</p>
                  <p className="text-xs text-[#4E6356]">Eco-Care Products (Demo)</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#285C40]">EN / हिं</p>
                  <p className="text-xs text-[#4E6356]">Bilingual Sakhi AI</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#285C40]">Live OPD</p>
                  <p className="text-xs text-[#4E6356]">Simulated Token Queue</p>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-[#A8C3A0]/30 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
                      Live OPD Queue Preview (Simulated)
                    </p>
                    <p className="text-sm font-medium text-[#24352B] mt-0.5">
                      {queueState.hospitalName}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
                    {queueState.isPaused ? 'Paused' : 'Active'}
                  </span>
                </div>
                <div className="my-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FAF8F2] p-4 border border-[#A8C3A0]/30">
                    <p className="text-xs text-[#4E6356]">Your Token</p>
                    <p className="font-serif text-2xl font-bold text-[#285C40] mt-1">
                      {queueState.prefix}-0{queueState.patientTokenNumber}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4DCE3]/50 p-4 border border-[#F4DCE3]">
                    <p className="text-xs text-[#4E6356]">Now Serving</p>
                    <p className="font-serif text-2xl font-bold text-[#24352B] mt-1">
                      {queueState.prefix}-0{queueState.currentTokenNumber}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-[#4E6356]">
                  <span>
                    Patients Ahead:{' '}
                    <strong className="text-[#24352B]">
                      {Math.max(0, queueState.patientTokenNumber - queueState.currentTokenNumber)}
                    </strong>
                  </span>
                  <Link
                    to="/book-appointment"
                    className="font-semibold text-[#285C40] hover:underline inline-flex items-center gap-1"
                  >
                    Open Queue & Admin Demo <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainable Product Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
              Illustrative Store
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#24352B] mt-1">
              Sustainable Menstrual & Maternal Care
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-[#285C40] hover:underline inline-flex items-center gap-1"
          >
            View all 6 products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATIVE_PRODUCTS.slice(0, 3).map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 shadow-sm hover:shadow-md transition"
            >
              <div>
                <div
                  className={`h-40 rounded-xl bg-gradient-to-br ${product.imageBg} flex items-center justify-center relative mb-4`}
                >
                  <Leaf className="h-12 w-12 text-[#285C40]/60" />
                  {product.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#285C40]">
                      {product.badge}
                    </span>
                  )}
                  <Link
                    to={`/product/${product.id}`}
                    title="View QR Transparency"
                    className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 text-[#285C40] hover:bg-white"
                  >
                    <QrCode className="h-4 w-4" />
                  </Link>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#24352B]">
                    {product.name}
                  </h3>
                  <span className="font-semibold text-[#285C40]">₹{product.price}</span>
                </div>
                <p className="mt-2 text-sm text-[#4E6356]">{product.shortDescription}</p>
              </div>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => addToCart(product, 1)}
                  className="flex-1 rounded-full bg-[#285C40] py-2 text-xs font-semibold text-white hover:bg-[#1E4731] transition"
                >
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="rounded-full border border-[#A8C3A0] px-3.5 py-2 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40 transition"
                >
                  QR Info
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Women's Healthcare Services */}
      <section className="bg-white py-16 border-y border-[#A8C3A0]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#24352B]">
              Integrated Women’s Healthcare Ecosystem
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4E6356]">
              Connecting sustainable products with digital health tracking, bilingual guidance, and
              smart hospital OPD queues.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CalendarCheck,
                title: 'Smart OPD Booking',
                desc: 'Book simulated hospital slots, get digital tokens, and track live queue progress.',
                to: '/book-appointment',
              },
              {
                icon: MessageCircleHeart,
                title: 'Hervana Sakhi AI',
                desc: 'Bilingual (English & Hindi) educational assistant with emergency red-flag guidance.',
                to: '/assistant',
              },
              {
                icon: Activity,
                title: 'Menstrual Tracker',
                desc: 'Log cycles, symptoms, mood & pain with approximate next-period predictions.',
                to: '/womens-health',
              },
              {
                icon: Baby,
                title: 'Pregnancy Care',
                desc: 'Track gestational week, trimester, checkup checklists & maternal nutrition.',
                to: '/pregnancy-care',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-2xl border border-[#A8C3A0]/40 bg-[#FAF8F2] p-6 hover:border-[#285C40] transition"
              >
                <div className="inline-flex rounded-xl bg-[#DCE8D8] p-3 text-[#285C40] group-hover:bg-[#285C40] group-hover:text-white transition">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#24352B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4E6356] leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How Hervana Works + Partnerships */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-[#285C40] p-8 text-white space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <Building2 className="h-3.5 w-3.5" />
              Proposed Institutional Model
            </div>
            <h2 className="font-serif text-3xl font-bold">
              Hospital & College Partnerships
            </h2>
            <p className="text-sm text-[#DCE8D8] leading-relaxed">
              Hervana proposes collaborating with government hospitals, colleges, and NGOs to
              distribute biodegradable menstrual kits and streamline women’s OPD queues.
            </p>
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F2] px-6 py-2.5 text-sm font-semibold text-[#285C40] hover:bg-white transition"
            >
              Explore Partnership Portal <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#A8C3A0]/50 bg-[#F4DCE3]/40 p-8 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#285C40]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy-First Prototype
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#24352B]">
              Illustrative Testimonials
            </h2>
            <div className="space-y-3">
              <blockquote className="rounded-xl bg-white p-4 text-sm text-[#4E6356] shadow-sm">
                “Having a digital OPD token and Hindi health guidance makes hospital visits far less
                stressful.”
                <footer className="mt-1.5 text-xs font-semibold text-[#285C40]">
                  — Illustrative Student Persona, Delhi University (Demo)
                </footer>
              </blockquote>
              <blockquote className="rounded-xl bg-white p-4 text-sm text-[#4E6356] shadow-sm">
                “QR-based disposal instructions help our hostel students adopt sustainable pads
                responsibly.”
                <footer className="mt-1.5 text-xs font-semibold text-[#285C40]">
                  — Illustrative Hostel Coordinator (Demo)
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-center text-[#24352B] mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#24352B]"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#285C40] transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-sm text-[#4E6356] leading-relaxed border-t border-[#A8C3A0]/20 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
