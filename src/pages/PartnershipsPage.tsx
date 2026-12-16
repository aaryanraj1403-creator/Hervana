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
import { Building2, Users, PackageCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PartnershipSubmission } from '../types';

const SAMPLE_ANALYTICS = [
  { month: 'Sep', kits: 320, appointments: 140 },
  { month: 'Oct', kits: 450, appointments: 210 },
  { month: 'Nov', kits: 580, appointments: 290 },
  { month: 'Dec', kits: 640, appointments: 340 },
];

export const PartnershipsPage: React.FC = () => {
  const { partnerships, addPartnership } = useApp();
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] =
    useState<PartnershipSubmission['institutionType']>('College / University');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [interests, setInterests] = useState<string[]>([
    'Menstrual Product Distribution',
  ]);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!institutionName.trim() || !contactPerson.trim()) return;
    addPartnership({
      institutionName,
      institutionType,
      contactPerson,
      email,
      phone,
      city,
      interests,
    });
    setInstitutionName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setCity('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
          <Building2 className="h-3.5 w-3.5" /> Proposed Institutional Collaborations
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24352B]">
          Hospital & College Partnership Portal
        </h1>
        <p className="text-sm text-[#4E6356] max-w-3xl">
          Hervana proposes partnering with government hospitals, private clinics, colleges, NGOs,
          and community health workers. All metrics below use clearly labelled sample data.
        </p>
      </div>

      {/* Sample Institution Dashboard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#285C40] p-6 text-white">
          <p className="text-xs text-[#DCE8D8]">Sample Kits Distributed</p>
          <p className="font-serif text-3xl font-bold mt-1">1,990+</p>
          <p className="text-[11px] text-[#A8C3A0] mt-1">Fictional demo metric</p>
        </div>
        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-6">
          <p className="text-xs text-[#4E6356]">Sample Awareness Workshops</p>
          <p className="font-serif text-3xl font-bold text-[#285C40] mt-1">18</p>
          <p className="text-[11px] text-[#4E6356] mt-1">Colleges & community centres (Demo)</p>
        </div>
        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-6">
          <p className="text-xs text-[#4E6356]">Submitted Inquiries (Local)</p>
          <p className="font-serif text-3xl font-bold text-[#24352B] mt-1">
            {partnerships.length}
          </p>
          <p className="text-[11px] text-[#4E6356] mt-1">Stored in browser</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 sm:p-8 space-y-4 shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-[#24352B] flex items-center gap-2">
            <Users className="h-5 w-5 text-[#285C40]" /> Partnership Registration (Demo)
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Institution Name
              </label>
              <input
                type="text"
                required
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
                placeholder="e.g., Miranda House Hostel"
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Institution Type
              </label>
              <select
                value={institutionType}
                onChange={(e) =>
                  setInstitutionType(
                    e.target.value as PartnershipSubmission['institutionType']
                  )
                }
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              >
                <option>Government Hospital</option>
                <option>Private Hospital</option>
                <option>College / University</option>
                <option>NGO</option>
                <option>Community Health Worker</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">
                Contact Person
              </label>
              <input
                type="text"
                required
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Phone</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4E6356] mb-1.5">
              Partnership Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                'Menstrual Product Distribution',
                'Smart OPD Queue Pilot',
                'Campus Awareness Workshops',
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleInterest(item)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    interests.includes(item)
                      ? 'bg-[#285C40] text-white'
                      : 'bg-[#FAF8F2] border border-[#A8C3A0]/50 text-[#4E6356]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#285C40] py-3 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
          >
            Submit Partnership Inquiry (Demo)
          </button>
        </form>

        {/* Analytics Chart */}
        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#24352B] flex items-center gap-2">
            <PackageCheck className="h-5 w-5 text-[#285C40]" /> Sample Participation Analytics
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SAMPLE_ANALYTICS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE8D8" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="kits" name="Kits Distributed (Sample)" fill="#285C40" radius={[6, 6, 0, 0]} />
                <Bar dataKey="appointments" name="OPD Bookings (Sample)" fill="#A8C3A0" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
