import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Leaf, Recycle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateSustainabilityEstimate } from '../utils/healthCalculations';

export const SustainabilityPage: React.FC = () => {
  const { orders } = useApp();
  const [padsPerCycle, setPadsPerCycle] = useState(12);
  const [cyclesPerYear, setCyclesPerYear] = useState(12);
  const [reusablePercent, setReusablePercent] = useState(50);

  const estimate = calculateSustainabilityEstimate(
    padsPerCycle,
    cyclesPerYear,
    reusablePercent
  );

  const totalPurchasedItems = orders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
    0
  );
  const reusablePurchased = orders.reduce(
    (sum, o) =>
      sum +
      o.items.reduce((s, i) => s + (i.product.isReusable ? i.quantity : 0), 0),
    0
  );

  const chartData = [
    { name: 'Conventional (Annual)', pads: estimate.annualPads },
    { name: 'Replaced by Eco/Reusable', pads: estimate.padsReplaced },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
          <Leaf className="h-3.5 w-3.5" /> Environmental Sustainability Dashboard
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Care for Her, Care for Earth
        </h1>
        <p className="text-xs text-[#4E6356] flex items-center gap-1.5">
          <Info className="h-4 w-4 text-[#285C40] shrink-0" />
          All environmental impact figures are illustrative estimates based on user-entered
          assumptions and are not presented as scientifically verified lifecycle certifications.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#285C40] p-6 text-white">
          <p className="text-xs text-[#DCE8D8]">Sustainable Products Purchased (Demo)</p>
          <p className="font-serif text-3xl font-bold mt-1">{totalPurchasedItems}</p>
        </div>
        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-6">
          <p className="text-xs text-[#4E6356]">Reusable Products Adopted (Demo)</p>
          <p className="font-serif text-3xl font-bold text-[#285C40] mt-1">
            {reusablePurchased}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-6">
          <p className="text-xs text-[#4E6356]">Illustrative Plastic Waste Reduced</p>
          <p className="font-serif text-3xl font-bold text-[#24352B] mt-1">
            {estimate.plasticReducedKg} kg/yr
          </p>
        </div>
      </div>

      {/* Interactive Calculator + Chart */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-5 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-[#24352B] flex items-center gap-2">
            <Recycle className="h-5 w-5 text-[#285C40]" /> Interactive Sustainability Calculator
          </h2>

          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-xs font-semibold text-[#4E6356] mb-1">
                <span>Pads used per cycle</span>
                <span className="text-[#285C40]">{padsPerCycle}</span>
              </label>
              <input
                type="range"
                min={4}
                max={25}
                value={padsPerCycle}
                onChange={(e) => setPadsPerCycle(Number(e.target.value))}
                className="w-full accent-[#285C40]"
              />
            </div>

            <div>
              <label className="flex justify-between text-xs font-semibold text-[#4E6356] mb-1">
                <span>Cycles per year</span>
                <span className="text-[#285C40]">{cyclesPerYear}</span>
              </label>
              <input
                type="range"
                min={8}
                max={14}
                value={cyclesPerYear}
                onChange={(e) => setCyclesPerYear(Number(e.target.value))}
                className="w-full accent-[#285C40]"
              />
            </div>

            <div>
              <label className="flex justify-between text-xs font-semibold text-[#4E6356] mb-1">
                <span>Switch to reusable / eco-care (%)</span>
                <span className="text-[#285C40]">{reusablePercent}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={reusablePercent}
                onChange={(e) => setReusablePercent(Number(e.target.value))}
                className="w-full accent-[#285C40]"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F2] p-4 border border-[#A8C3A0]/30 text-xs text-[#4E6356] space-y-1">
            <p>
              <strong>Assumptions (Illustrative):</strong> Assumes ~3g conventional plastic
              equivalent per standard disposable pad.
            </p>
            <p>
              Estimated pads replaced: <strong>{estimate.padsReplaced}</strong>/year (
              {estimate.plasticReducedGrams}g plastic equivalent).
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-[#24352B] mb-4">
            Annual Product Footprint (Illustrative)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE8D8" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="pads" fill="#285C40" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
