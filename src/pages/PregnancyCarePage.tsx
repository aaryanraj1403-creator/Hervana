import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Baby, CalendarCheck, CheckSquare, Square, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculatePregnancyDetails } from '../utils/healthCalculations';

const CHECKUPS = [
  'First Trimester Registration',
  'Folic Acid & Iron Supplementation Review',
  'Anomaly Ultrasound Scan (18–20 Weeks)',
  'Gestational Diabetes Screening (24–28 Weeks)',
  'Third Trimester Growth & BP Check',
];

export const PregnancyCarePage: React.FC = () => {
  const { pregnancyProfile, updatePregnancyProfile } = useApp();
  const [noteInput, setNoteInput] = useState('');

  const calc = calculatePregnancyDetails(
    pregnancyProfile.inputType,
    pregnancyProfile.referenceDate
  );

  const toggleCheckup = (item: string) => {
    const exists = pregnancyProfile.completedCheckups.includes(item);
    updatePregnancyProfile({
      ...pregnancyProfile,
      completedCheckups: exists
        ? pregnancyProfile.completedCheckups.filter((c) => c !== item)
        : [...pregnancyProfile.completedCheckups, item],
    });
  };

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    updatePregnancyProfile({
      ...pregnancyProfile,
      notes: [noteInput.trim(), ...pregnancyProfile.notes],
    });
    setNoteInput('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4DCE3] px-3 py-1 text-xs font-semibold text-[#24352B]">
          <Baby className="h-3.5 w-3.5" /> Smart Pregnancy Care Tracker
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Maternal & Antenatal Care Companion
        </h1>
        <p className="text-xs text-[#4E6356] flex items-center gap-1.5">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          All calculations are approximate estimates. Educational guidance does not substitute for
          professional antenatal care.
        </p>
      </div>

      {/* Date Input Card */}
      <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
        <div>
          <label className="block text-xs font-semibold text-[#4E6356] mb-1">
            Calculation Basis
          </label>
          <select
            value={pregnancyProfile.inputType}
            onChange={(e) =>
              updatePregnancyProfile({
                ...pregnancyProfile,
                enabled: true,
                inputType: e.target.value as 'lmp' | 'edd',
              })
            }
            className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
          >
            <option value="lmp">Last Menstrual Period (LMP)</option>
            <option value="edd">Clinician-Provided Due Date (EDD)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#4E6356] mb-1">
            Reference Date
          </label>
          <input
            type="date"
            value={pregnancyProfile.referenceDate}
            onChange={(e) =>
              updatePregnancyProfile({
                ...pregnancyProfile,
                enabled: true,
                referenceDate: e.target.value,
              })
            }
            className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
          />
        </div>
        <Link
          to="/book-appointment"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#285C40] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
        >
          <CalendarCheck className="h-4 w-4" /> Book Antenatal Checkup
        </Link>
      </div>

      {!calc.isValid ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          {calc.error}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#285C40] p-5 text-white">
              <p className="text-xs text-[#DCE8D8]">Estimated Gestational Age</p>
              <p className="font-serif text-3xl font-bold mt-1">
                Week {calc.gestationalWeeks}
              </p>
              <p className="text-xs text-[#A8C3A0] mt-1">
                +{calc.gestationalDays} days (Estimate)
              </p>
            </div>
            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <p className="text-xs text-[#4E6356]">Current Trimester</p>
              <p className="font-serif text-3xl font-bold text-[#24352B] mt-1">
                Trimester {calc.trimester}
              </p>
              <p className="text-xs text-[#4E6356] mt-1">{calc.progressPercent}% of 40 weeks</p>
            </div>
            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
              <p className="text-xs text-[#4E6356]">Estimated Due Date</p>
              <p className="font-serif text-2xl font-bold text-[#285C40] mt-1">
                {calc.estimatedDueDate}
              </p>
              <p className="text-xs text-[#4E6356] mt-1">Approximate 40-week estimate</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
            <div className="flex justify-between text-xs font-semibold text-[#4E6356] mb-2">
              <span>Pregnancy Progress</span>
              <span>{calc.progressPercent}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#DCE8D8]/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#285C40] transition-all"
                style={{ width: `${calc.progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Checklist & Notes */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#24352B]">
            Antenatal Checkup Checklist
          </h2>
          <div className="space-y-2.5">
            {CHECKUPS.map((item) => {
              const checked = pregnancyProfile.completedCheckups.includes(item);
              return (
                <button
                  key={item}
                  onClick={() => toggleCheckup(item)}
                  className="flex w-full items-center gap-3 rounded-xl border border-[#A8C3A0]/30 bg-[#FAF8F2] p-3 text-left text-sm hover:border-[#285C40]"
                >
                  {checked ? (
                    <CheckSquare className="h-5 w-5 text-[#285C40] shrink-0" />
                  ) : (
                    <Square className="h-5 w-5 text-[#4E6356] shrink-0" />
                  )}
                  <span className={checked ? 'line-through text-[#4E6356]' : 'text-[#24352B]'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#24352B]">
            Nutrition & Personal Notes
          </h2>
          <p className="text-xs text-[#4E6356]">
            General guidance: Focus on iron-rich greens, lentils, calcium, hydration, and
            clinician-prescribed prenatal supplements.
          </p>
          <form onSubmit={addNote} className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add a reminder or doctor question..."
              className="flex-1 rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#285C40] px-4 py-2 text-xs font-semibold text-white"
            >
              Add
            </button>
          </form>
          <ul className="space-y-2 text-sm text-[#4E6356]">
            {pregnancyProfile.notes.map((n, i) => (
              <li key={i} className="rounded-xl bg-[#FAF8F2] px-3 py-2 border border-[#A8C3A0]/20">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
