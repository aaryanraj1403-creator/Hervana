import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Calendar,
  Clock,
  Building2,
  UserCheck,
  Play,
  Pause,
  SkipForward,
  CheckCircle,
  ArrowRight,
  XCircle,
} from 'lucide-react';
import { CITIES, SIMULATED_HOSPITALS } from '../data/hospitals';
import { Department } from '../types';
import { useApp } from '../context/AppContext';
import { getRelativeDate } from '../utils/healthCalculations';

export const BookAppointmentPage: React.FC = () => {
  const {
    appointments,
    addAppointment,
    cancelAppointment,
    rescheduleAppointment,
    queueState,
    advanceQueue,
    completeCurrentConsultation,
    skipCurrentToken,
    togglePauseQueue,
  } = useApp();

  const [city, setCity] = useState(CITIES[0]);
  const hospitalsInCity = SIMULATED_HOSPITALS.filter((h) => h.city === city);
  const [hospitalId, setHospitalId] = useState(hospitalsInCity[0]?.id || '');
  const selectedHospital =
    SIMULATED_HOSPITALS.find((h) => h.id === hospitalId) || hospitalsInCity[0];

  const [department, setDepartment] = useState<Department>(
    selectedHospital?.departments[0] || 'Gynaecology'
  );
  const doctorsInDept =
    selectedHospital?.doctors.filter((d) => d.department === department) || [];
  const [doctorId, setDoctorId] = useState(doctorsInDept[0]?.id || '');
  const selectedDoctor =
    doctorsInDept.find((d) => d.id === doctorId) || doctorsInDept[0];

  const [date, setDate] = useState(getRelativeDate(2));
  const [timeSlot, setTimeSlot] = useState(selectedDoctor?.slots[0] || '10:00 AM');
  const [patientName, setPatientName] = useState('Aarohi Sharma');
  const [patientAge, setPatientAge] = useState(26);
  const [patientPhone, setPatientPhone] = useState('9876543210');
  const [notes, setNotes] = useState('');

  const handleCityChange = (newCity: string) => {
    setCity(newCity);
    const firstHosp = SIMULATED_HOSPITALS.find((h) => h.city === newCity);
    if (firstHosp) {
      setHospitalId(firstHosp.id);
      const firstDept = firstHosp.departments[0];
      setDepartment(firstDept);
      const firstDoc = firstHosp.doctors.find((d) => d.department === firstDept);
      if (firstDoc) {
        setDoctorId(firstDoc.id);
        setTimeSlot(firstDoc.slots[0]);
      }
    }
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHospital || !selectedDoctor) return;
    if (date < getRelativeDate(0)) {
      return;
    }
    addAppointment({
      city,
      hospitalId: selectedHospital.id,
      hospitalName: selectedHospital.name,
      department,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      date,
      timeSlot,
      patientName,
      patientAge,
      patientPhone,
      notes,
    });
  };

  const patientsAhead = Math.max(
    0,
    queueState.patientTokenNumber - queueState.currentTokenNumber
  );
  const estimatedWait = patientsAhead * queueState.avgMinutesPerPatient;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
          Simulated Hospital & OPD System
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Smart Hospital Appointment & Live OPD Queue
        </h1>
        <p className="text-sm text-[#4E6356] max-w-3xl">
          All hospitals, doctors, and slots below are simulated for startup demonstration.
          Real-world queue updates require hospital management system integration.
        </p>
      </div>

      {/* Live OPD Queue + Admin Demo Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Patient Queue View */}
        <div className="rounded-3xl border border-[#A8C3A0]/50 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
                Patient Live Queue View
              </p>
              <h2 className="font-serif text-xl font-bold text-[#24352B]">
                {queueState.hospitalName}
              </h2>
              <p className="text-xs text-[#4E6356]">
                {queueState.department} • {queueState.doctorName}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                queueState.isPaused
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-[#DCE8D8] text-[#285C40]'
              }`}
            >
              {queueState.isPaused ? 'Queue Paused' : 'Doctor Available'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[#285C40] p-4 text-white">
              <p className="text-[11px] text-[#DCE8D8]">Your Token</p>
              <p className="font-serif text-2xl font-bold mt-1">
                {queueState.prefix}-0{queueState.patientTokenNumber}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4DCE3]/60 p-4">
              <p className="text-[11px] text-[#4E6356]">Current Token</p>
              <p className="font-serif text-2xl font-bold text-[#24352B] mt-1">
                {queueState.prefix}-0{queueState.currentTokenNumber}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F2] border border-[#A8C3A0]/40 p-4">
              <p className="text-[11px] text-[#4E6356]">Patients Ahead</p>
              <p className="font-serif text-2xl font-bold text-[#285C40] mt-1">
                {patientsAhead}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF8F2] border border-[#A8C3A0]/40 p-4">
              <p className="text-[11px] text-[#4E6356]">Est. Wait</p>
              <p className="font-serif text-2xl font-bold text-[#24352B] mt-1">
                {estimatedWait}m
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#FAF8F2] p-4 border border-[#A8C3A0]/30">
            <div className="text-xs text-[#4E6356] space-y-1">
              <p className="font-semibold text-[#24352B]">Digital Check-In QR (Simulated)</p>
              <p>Scan at hospital reception kiosk to mark arrival.</p>
            </div>
            <QRCodeSVG
              value={`HERVANA-OPD:${queueState.prefix}-0${queueState.patientTokenNumber}`}
              size={64}
              fgColor="#285C40"
              bgColor="#FAF8F2"
            />
          </div>
        </div>

        {/* Hospital Admin Demo Panel */}
        <div className="rounded-3xl border border-[#285C40]/30 bg-[#24352B] p-6 text-white shadow-sm space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A8C3A0]">
              Hospital Administrator Demo Panel
            </p>
            <h2 className="font-serif text-xl font-bold mt-1">
              Simulate Live OPD Queue Controls
            </h2>
            <p className="text-xs text-[#DCE8D8]/80 mt-1">
              Use these controls during a startup pitch to demonstrate real-time patient queue
              synchronization.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={advanceQueue}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A8C3A0] px-4 py-3 text-xs font-bold text-[#24352B] hover:bg-white transition"
            >
              <ArrowRight className="h-4 w-4" /> Call Next Patient
            </button>
            <button
              onClick={completeCurrentConsultation}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-xs font-semibold text-white hover:bg-white/25 transition"
            >
              <CheckCircle className="h-4 w-4" /> Mark Complete
            </button>
            <button
              onClick={skipCurrentToken}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-xs font-semibold text-white hover:bg-white/25 transition"
            >
              <SkipForward className="h-4 w-4" /> Skip Token
            </button>
            <button
              onClick={togglePauseQueue}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-xs font-semibold text-white hover:bg-white/25 transition"
            >
              {queueState.isPaused ? (
                <>
                  <Play className="h-4 w-4" /> Resume Queue
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" /> Pause Queue
                </>
              )}
            </button>
          </div>

          <div className="text-xs text-[#DCE8D8]/80 border-t border-white/15 pt-3 flex justify-between">
            <span>Completed: {queueState.completedTokens.length}</span>
            <span>Skipped: {queueState.skippedTokens.length}</span>
          </div>
        </div>
      </div>

      {/* Appointment Booking Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleBook}
          className="lg:col-span-2 rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-[#24352B]">
            Book a Simulated OPD Appointment
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">City</label>
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Partner Hospital (Simulated)
              </label>
              <select
                value={selectedHospital?.id || ''}
                onChange={(e) => setHospitalId(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              >
                {hospitalsInCity.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              >
                {selectedHospital?.departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Doctor (Simulated)
              </label>
              <select
                value={selectedDoctor?.id || ''}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              >
                {doctorsInDept.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} ({doc.qualification})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Time Slot</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              >
                {(selectedDoctor?.slots || ['10:00 AM', '11:30 AM']).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Patient Name
              </label>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#4E6356] mb-1">Age</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  required
                  value={patientAge}
                  onChange={(e) => setPatientAge(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E6356] mb-1">Phone</label>
                <input
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4E6356] mb-1">
              Reason / Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Routine checkup, irregular cycles"
              className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-[#285C40] px-8 py-3 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
          >
            Confirm Appointment & Generate OPD Token
          </button>
        </form>

        {/* Your Appointments */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#24352B]">Your Appointments</h2>
          {appointments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#A8C3A0] bg-white p-6 text-center text-sm text-[#4E6356]">
              No appointments booked yet.
            </div>
          ) : (
            appointments.map((appt) => (
              <div
                key={appt.id}
                className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#285C40] px-3 py-0.5 text-xs font-bold text-white">
                    {appt.token}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      appt.status === 'Cancelled' ? 'text-rose-600' : 'text-[#285C40]'
                    }`}
                  >
                    {appt.status}
                  </span>
                </div>
                <p className="font-semibold text-sm text-[#24352B] flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#285C40]" /> {appt.hospitalName}
                </p>
                <p className="text-xs text-[#4E6356] flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5" /> {appt.doctorName} • {appt.department}
                </p>
                <p className="text-xs text-[#4E6356] flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {appt.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {appt.timeSlot}
                  </span>
                </p>
                {appt.status === 'Scheduled' && (
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={() => rescheduleAppointment(appt.id, '2026-12-20', '11:30 AM')}
                      className="rounded-full border border-[#A8C3A0] px-3 py-1 text-[11px] font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40"
                    >
                      Reschedule (Demo)
                    </button>
                    <button
                      onClick={() => cancelAppointment(appt.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-200 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <XCircle className="h-3 w-3" /> Cancel
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
