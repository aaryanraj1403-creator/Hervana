import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Trash2,
  ShieldAlert,
  MessageCircleHeart,
  Activity,
  ShoppingBag,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateCyclePrediction } from '../utils/healthCalculations';

export const DashboardPage: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    appointments,
    queueState,
    menstrualLogs,
    orders,
    notifications,
    markAllNotificationsRead,
    deleteAllHealthData,
    resetDemoData,
  } = useApp();

  const latestCycle = menstrualLogs[0];
  const cyclePred = latestCycle
    ? calculateCyclePrediction(latestCycle.startDate, latestCycle.cycleLength)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
            {userProfile.isGuestDemo ? 'Guest Demo Mode Active' : 'Local Prototype Profile'}
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#24352B] mt-2">
            Welcome, {userProfile.name}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#285C40]/30 bg-white px-4 py-2 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
          </button>
          <button
            onClick={deleteAllHealthData}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete Local Health Data
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-[#285C40] p-5 text-white">
          <p className="text-xs text-[#DCE8D8]">Active OPD Token</p>
          <p className="font-serif text-2xl font-bold mt-1">
            {queueState.prefix}-0{queueState.patientTokenNumber}
          </p>
          <Link to="/book-appointment" className="text-xs text-[#A8C3A0] hover:underline mt-2 inline-block">
            View Live Queue →
          </Link>
        </div>

        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
          <p className="text-xs text-[#4E6356]">Next Estimated Period</p>
          <p className="font-serif text-xl font-bold text-[#24352B] mt-1">
            {cyclePred ? cyclePred.nextPeriodDate : 'Not logged'}
          </p>
          <Link to="/womens-health" className="text-xs text-[#285C40] hover:underline mt-2 inline-block">
            Open Tracker →
          </Link>
        </div>

        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
          <p className="text-xs text-[#4E6356]">Appointments</p>
          <p className="font-serif text-2xl font-bold text-[#285C40] mt-1">
            {appointments.filter((a) => a.status !== 'Cancelled').length}
          </p>
          <Link to="/book-appointment" className="text-xs text-[#285C40] hover:underline mt-2 inline-block">
            Manage Bookings →
          </Link>
        </div>

        <div className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5">
          <p className="text-xs text-[#4E6356]">Demo Orders</p>
          <p className="font-serif text-2xl font-bold text-[#24352B] mt-1">{orders.length}</p>
          <Link to="/cart" className="text-xs text-[#285C40] hover:underline mt-2 inline-block">
            View Orders →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Notifications & Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#24352B] flex items-center gap-2">
                <Bell className="h-5 w-5 text-[#285C40]" /> Notifications & Reminders
              </h2>
              <button
                onClick={markAllNotificationsRead}
                className="text-xs font-semibold text-[#285C40] hover:underline"
              >
                Mark all read
              </button>
            </div>
            {notifications.length === 0 ? (
              <p className="text-sm text-[#4E6356]">No notifications.</p>
            ) : (
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl p-3.5 text-sm border ${
                      n.read ? 'bg-[#FAF8F2] border-[#A8C3A0]/20' : 'bg-[#DCE8D8]/30 border-[#285C40]/30'
                    }`}
                  >
                    <div className="flex justify-between">
                      <strong className="text-[#24352B]">{n.title}</strong>
                      <span className="text-[11px] text-[#4E6356]">{n.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#4E6356] mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/assistant"
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-4 hover:border-[#285C40] flex items-center gap-3"
            >
              <MessageCircleHeart className="h-6 w-6 text-[#285C40]" />
              <span className="text-sm font-semibold text-[#24352B]">Ask Sakhi AI</span>
            </Link>
            <Link
              to="/womens-health"
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-4 hover:border-[#285C40] flex items-center gap-3"
            >
              <Activity className="h-6 w-6 text-[#285C40]" />
              <span className="text-sm font-semibold text-[#24352B]">Log Cycle</span>
            </Link>
            <Link
              to="/shop"
              className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-4 hover:border-[#285C40] flex items-center gap-3"
            >
              <ShoppingBag className="h-6 w-6 text-[#285C40]" />
              <span className="text-sm font-semibold text-[#24352B]">Eco Store</span>
            </Link>
          </div>
        </div>

        {/* Profile & Privacy */}
        <div className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4 h-fit">
          <h2 className="font-serif text-xl font-bold text-[#24352B] flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#285C40]" /> Profile & Consent
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">Name</label>
              <input
                type="text"
                value={userProfile.name}
                onChange={(e) => updateUserProfile({ name: e.target.value })}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4E6356] mb-1">City</label>
              <input
                type="text"
                value={userProfile.city}
                onChange={(e) => updateUserProfile({ city: e.target.value })}
                className="w-full rounded-xl border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-start gap-2 text-xs text-[#4E6356] pt-2">
              <input
                type="checkbox"
                checked={userProfile.healthDataConsent}
                onChange={(e) => updateUserProfile({ healthDataConsent: e.target.checked })}
                className="mt-0.5 accent-[#285C40]"
              />
              <span>
                I consent to storing demonstration health records locally in my browser
                (LocalStorage). No data is transmitted externally.
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
