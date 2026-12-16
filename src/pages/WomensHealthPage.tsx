import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Calendar, Trash2, PlusCircle, AlertCircle, Pencil } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateCyclePrediction, getRelativeDate } from '../utils/healthCalculations';
import { MenstrualLog } from '../types';

const SYMPTOM_OPTIONS = [
  'Mild Cramps',
  'Fatigue',
  'Bloating',
  'Backache',
  'Headache',
  'Mood Swings',
];

export const WomensHealthPage: React.FC = () => {
  const { menstrualLogs, addMenstrualLog, updateMenstrualLog, deleteMenstrualLog, showToast } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [startDate, setStartDate] = useState(getRelativeDate(-4));
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);
  const [mood, setMood] = useState<MenstrualLog['mood']>('Calm');
  const [painLevel, setPainLevel] = useState(2);
  const [symptoms, setSymptoms] = useState<string[]>(['Mild Cramps']);
  const [notes, setNotes] = useState('');

  const latestLog = menstrualLogs[0];
  const prediction = latestLog
    ? calculateCyclePrediction(latestLog.startDate, latestLog.cycleLength)
    : null;

  const toggleSymptom = (sym: string) => {
    setSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || startDate > getRelativeDate(0)) {
      showToast('Invalid date', 'Period start date cannot be in the future.', 'error');
      return;
    }
    if (editingId) {
      updateMenstrualLog({
        id: editingId,
        startDate,
        cycleLength,
        periodDuration,
        symptoms,
        mood,
        painLevel,
        notes,
      });
      setEditingId(null);
    } else {
      addMenstrualLog({
        startDate,
        cycleLength,
        periodDuration,
        symptoms,
        mood,
        painLevel,
        notes,
      });
    }
    setNotes('');
  };

  const startEdit = (log: MenstrualLog) => {
    setEditingId(log.id);
    setStartDate(log.startDate);
    setCycleLength(log.cycleLength);
    setPeriodDuration(log.periodDuration);
    setMood(log.mood);
    setPainLevel(log.painLevel);
    setSymptoms(log.symptoms);
    setNotes(log.notes || '');
  };

  const chartData = [...menstrualLogs]
    .reverse()
    .map((l) => ({
      date: l.startDate,
      cycleLength: l.cycleLength,
      painLevel: l.painLevel,
    }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-[#F4DCE3] px-3 py-1 text-xs font-semibold text-[#24352B]">
          Smart Menstrual Health Tracker
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Cycle Tracking & Insights
        </h1>
        <p className="text-xs text-[#4E6356] flex items-center gap-1.5">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          Predictions are approximate estimates stored locally and should NOT be used as
          contraception or medical diagnosis.
        </p>
      </div>

      {/* Prediction Summary */}
      {prediction && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#285C40] p-5 text-white">
            <p className="text-xs text-[#DCE8D8]">Estimated Next Period</p>
            <p className="font-serif text-2xl font-bold mt-1">{prediction.nextPeriodDate}</p>
            <p className="text-xs text-[#A8C3A0] mt-1">
              {prediction.daysUntilNext >= 0
                ? `In ~${prediction.daysUntilNext} days`
                : `${Math.abs(prediction.daysUntilNext)} days overdue (approx.)`}
            </p>
          </div>
          <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
            <p className="text-xs text-[#4E6356]">Estimated Fertile Window</p>
            <p className="font-serif text-xl font-bold text-[#24352B] mt-1">
              {prediction.fertileWindowStart} to {prediction.fertileWindowEnd}
            </p>
            <p className="text-[11px] text-[#4E6356] mt-1">Approximate educational estimate only</p>
          </div>
          <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
            <p className="text-xs text-[#4E6356]">Recorded Cycles</p>
            <p className="font-serif text-2xl font-bold text-[#285C40] mt-1">
              {menstrualLogs.length}
            </p>
            <p className="text-[11px] text-[#4E6356] mt-1">Stored locally in browser</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Log Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4 shadow-sm h-fit"
        >
          <h2 className="font-serif text-xl font-bold text-[#24352B] flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-[#285C40]" /> Log Period & Symptoms
          </h2>

          <div>
            <label className="block text-xs font-semibold text-[#4E6356] mb-1">
              Period Start Date
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Cycle Length (days)
              </label>
              <input
                type="number"
                min={21}
                max={45}
                value={cycleLength}
                onChange={(e) => setCycleLength(Number(e.target.value))}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Duration (days)
              </label>
              <input
                type="number"
                min={2}
                max={10}
                value={periodDuration}
                onChange={(e) => setPeriodDuration(Number(e.target.value))}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Mood</label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value as MenstrualLog['mood'])}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              >
                {['Calm', 'Happy', 'Tired', 'Irritable', 'Anxious'].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Pain Level (1–5)
              </label>
              <input
                type="number"
                min={1}
                max={5}
                value={painLevel}
                onChange={(e) => setPainLevel(Number(e.target.value))}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4E6356] mb-1.5">Symptoms</label>
            <div className="flex flex-wrap gap-1.5">
              {SYMPTOM_OPTIONS.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => toggleSymptom(sym)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    symptoms.includes(sym)
                      ? 'bg-[#285C40] text-white'
                      : 'bg-[#FAF8F2] border border-[#A8C3A0]/50 text-[#4E6356]'
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#285C40] py-2.5 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
          >
            {editingId ? 'Update Cycle Log' : 'Save Cycle Log'}
          </button>
        </form>

        {/* Chart & History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#24352B] mb-4">
              Cycle Length & Pain Trend
            </h2>
            {chartData.length === 0 ? (
              <p className="text-sm text-[#4E6356]">Log at least one cycle to view trends.</p>
            ) : (
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DCE8D8" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="cycleLength"
                      name="Cycle (days)"
                      stroke="#285C40"
                      strokeWidth={2.5}
                    />
                    <Line
                      type="monotone"
                      dataKey="painLevel"
                      name="Pain (1-5)"
                      stroke="#E07A5F"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#24352B]">Cycle History</h2>
            {menstrualLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#A8C3A0]/40 bg-white p-4"
              >
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-[#24352B] flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#285C40]" /> {log.startDate} •{' '}
                    {log.cycleLength}-day cycle ({log.periodDuration} days)
                  </p>
                  <p className="text-xs text-[#4E6356]">
                    Mood: {log.mood} • Pain: {log.painLevel}/5 •{' '}
                    {log.symptoms.join(', ') || 'No symptoms'}
                  </p>
                </div>
                <div className="flex items-center gap-1 self-start sm:self-center">
                  <button
                    onClick={() => startEdit(log)}
                    aria-label="Edit cycle log"
                    className="text-[#285C40] hover:text-[#1E4731] p-1.5"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteMenstrualLog(log.id)}
                    aria-label="Delete cycle log"
                    className="text-rose-600 hover:text-rose-800 p-1.5"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
