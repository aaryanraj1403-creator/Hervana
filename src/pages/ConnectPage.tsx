import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Stethoscope,
  Clock,
  ShieldAlert,
  CalendarCheck,
} from 'lucide-react';
import { SIMULATED_HOSPITALS } from '../data/hospitals';
import { Department, Doctor } from '../types';
import { useApp } from '../context/AppContext';

const DEPARTMENTS: ('All' | Department)[] = [
  'All',
  'Gynaecology',
  'Obstetrics',
  'Reproductive Healthcare',
  'Maternal Healthcare',
  "General Women's Health",
];

/**
 * Modular adapter interface for future real telemedicine integration (e.g., WebRTC / ABDM).
 */
export interface TelemedicineAdapter {
  createRoom(doctorId: string): Promise<{ roomId: string }>;
}

export const ConnectPage: React.FC = () => {
  const {
    consultations,
    startConsultation,
    joinConsultationCall,
    sendConsultationMessage,
    endConsultation,
  } = useApp();

  const [deptFilter, setDeptFilter] = useState<'All' | Department>('All');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(
    consultations[0]?.id || null
  );
  const [chatInput, setChatInput] = useState('');
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const allDoctors: { doctor: Doctor; hospitalName: string }[] = SIMULATED_HOSPITALS.flatMap(
    (h) => h.doctors.map((d) => ({ doctor: d, hospitalName: h.name }))
  );

  const filteredDoctors = allDoctors.filter(
    ({ doctor }) => deptFilter === 'All' || doctor.department === deptFilter
  );

  const activeSession = consultations.find((c) => c.id === activeSessionId) || null;

  const handleRequest = (doctor: Doctor, hospitalName: string) => {
    const session = startConsultation(doctor, hospitalName);
    if (session) {
      setActiveSessionId(session.id);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4DCE3] px-3 py-1 text-xs font-semibold text-[#24352B]">
          <Video className="h-3.5 w-3.5" /> Hervana Connect • Telemedicine Demo
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Direct Doctor Consultation (Simulated)
        </h1>
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <p>
            <strong>Fictional Demonstration Only:</strong> All doctors, availability, video rooms,
            and chat responses are simulated. This interface does not provide real medical advice,
            prescriptions, or licensed clinical consultations.
          </p>
        </div>
      </div>

      {/* Active Consultation Room */}
      {activeSession && (
        <div className="rounded-3xl border border-[#285C40]/30 bg-white p-6 shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A8C3A0]/30 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#285C40]">
                {activeSession.status} • {activeSession.id}
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#24352B]">
                {activeSession.doctorName}
              </h2>
              <p className="text-xs text-[#4E6356]">
                {activeSession.department} • {activeSession.hospitalName}
              </p>
            </div>
            <div className="flex gap-2">
              {activeSession.status === 'Waiting Room' && (
                <button
                  onClick={() => joinConsultationCall(activeSession.id)}
                  className="rounded-full bg-[#285C40] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E4731]"
                >
                  Enter Simulated Video Call
                </button>
              )}
              {activeSession.status !== 'Ended' && (
                <button
                  onClick={() => endConsultation(activeSession.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  <PhoneOff className="h-3.5 w-3.5" /> End Consultation
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Simulated Video Feed */}
            <div className="rounded-2xl bg-[#24352B] p-6 text-white flex flex-col justify-between min-h-[260px]">
              <div className="flex justify-between items-center text-xs text-[#DCE8D8]">
                <span>Simulated Video Room</span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5">
                  {activeSession.status}
                </span>
              </div>
              <div className="text-center space-y-2 my-6">
                <div className="mx-auto h-16 w-16 rounded-full bg-[#A8C3A0]/20 flex items-center justify-center">
                  <Stethoscope className="h-8 w-8 text-[#A8C3A0]" />
                </div>
                <p className="font-serif text-lg font-semibold">{activeSession.doctorName}</p>
                <p className="text-xs text-[#DCE8D8]/80">
                  {activeSession.status === 'Waiting Room'
                    ? 'Waiting for simulated clinician to join...'
                    : activeSession.status === 'In Call (Simulated)'
                    ? 'Simulated audio/video connected'
                    : 'Consultation ended'}
                </p>
              </div>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setMicOn((v) => !v)}
                  aria-label="Toggle microphone"
                  className="rounded-full bg-white/15 p-2.5 hover:bg-white/25"
                >
                  {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4 text-rose-300" />}
                </button>
                <button
                  onClick={() => setCamOn((v) => !v)}
                  aria-label="Toggle camera"
                  className="rounded-full bg-white/15 p-2.5 hover:bg-white/25"
                >
                  {camOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4 text-rose-300" />}
                </button>
              </div>
            </div>

            {/* Simulated Chat */}
            <div className="rounded-2xl border border-[#A8C3A0]/40 bg-[#FAF8F2] flex flex-col h-[280px]">
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {activeSession.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl px-3.5 py-2 text-xs max-w-[85%] ${
                      m.sender === 'patient'
                        ? 'ml-auto bg-[#285C40] text-white'
                        : m.sender === 'system'
                        ? 'mx-auto bg-amber-50 border border-amber-200 text-amber-900 text-center'
                        : 'bg-white border border-[#A8C3A0]/40 text-[#24352B]'
                    }`}
                  >
                    <p>{m.text}</p>
                    <span className="block text-[10px] opacity-60 mt-1">{m.timestamp}</span>
                  </div>
                ))}
              </div>
              {activeSession.status !== 'Ended' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendConsultationMessage(activeSession.id, chatInput);
                    setChatInput('');
                  }}
                  className="border-t border-[#A8C3A0]/30 bg-white p-2.5 flex gap-2"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a message in simulated chat..."
                    className="flex-1 rounded-full border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3.5 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    aria-label="Send consultation message"
                    className="rounded-full bg-[#285C40] p-2 text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Filter & Doctor Directory */}
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                deptFilter === dept
                  ? 'bg-[#285C40] text-white'
                  : 'bg-white border border-[#A8C3A0]/50 text-[#24352B] hover:bg-[#DCE8D8]/40'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map(({ doctor, hospitalName }) => (
            <div
              key={doctor.id}
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-[#DCE8D8] px-2.5 py-0.5 text-[11px] font-semibold text-[#285C40]">
                  {doctor.department}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#24352B]">{doctor.name}</h3>
                <p className="text-xs text-[#4E6356]">
                  {doctor.qualification} • {doctor.experienceYears} yrs exp (Simulated)
                </p>
                <p className="text-xs text-[#4E6356]">{hospitalName}</p>
                <p className="text-[11px] text-[#285C40] flex items-center gap-1 pt-1">
                  <Clock className="h-3.5 w-3.5" /> Available: {doctor.availableDays.join(', ')}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleRequest(doctor, hospitalName)}
                  className="flex-1 rounded-full bg-[#285C40] py-2 text-xs font-semibold text-white hover:bg-[#1E4731]"
                >
                  Request Consultation
                </button>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center justify-center rounded-full border border-[#A8C3A0] px-3 py-2 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40"
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consultation History */}
      {consultations.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#24352B]">
            Consultation History (Demo)
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {consultations.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveSessionId(c.id)}
                className="cursor-pointer rounded-2xl border border-[#A8C3A0]/40 bg-white p-4 hover:border-[#285C40] flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-sm text-[#24352B]">{c.doctorName}</p>
                  <p className="text-xs text-[#4E6356]">
                    {c.department} • Started {c.startedAt}
                  </p>
                </div>
                <span className="rounded-full bg-[#FAF8F2] border border-[#A8C3A0]/40 px-3 py-1 text-[11px] font-semibold text-[#285C40]">
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
