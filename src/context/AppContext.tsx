import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Appointment,
  CartItem,
  ConsultationSession,
  DemoOrder,
  Doctor,
  MenstrualLog,
  NotificationItem,
  OPDQueueState,
  PartnershipSubmission,
  PregnancyProfile,
  Product,
  UserProfile,
} from '../types';
import { ILLUSTRATIVE_PRODUCTS } from '../data/products';
import { getRelativeDate } from '../utils/healthCalculations';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextValue {
  // Cart & Orders
  cart: CartItem[];
  orders: DemoOrder[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeDemoOrder: (customerName: string, city: string) => DemoOrder;

  // Appointments & Shared OPD Queue
  appointments: Appointment[];
  addAppointment: (
    appt: Omit<
      Appointment,
      'id' | 'token' | 'tokenNumber' | 'queueKey' | 'status' | 'createdAt'
    >
  ) => Appointment | null;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, newDate: string, newSlot: string) => void;
  selectActiveQueueAppointment: (id: string) => void;
  queueState: OPDQueueState;
  advanceQueue: () => void;
  completeCurrentConsultation: () => void;
  skipCurrentToken: () => void;
  togglePauseQueue: () => void;

  // Menstrual & Pregnancy Trackers
  menstrualLogs: MenstrualLog[];
  addMenstrualLog: (log: Omit<MenstrualLog, 'id'>) => boolean;
  updateMenstrualLog: (log: MenstrualLog) => boolean;
  deleteMenstrualLog: (id: string) => void;
  pregnancyProfile: PregnancyProfile;
  updatePregnancyProfile: (profile: PregnancyProfile) => boolean;

  // Hervana Connect (Doctor Consultation Demo)
  consultations: ConsultationSession[];
  startConsultation: (doctor: Doctor, hospitalName: string) => ConsultationSession | null;
  joinConsultationCall: (sessionId: string) => void;
  sendConsultationMessage: (sessionId: string, text: string) => void;
  endConsultation: (sessionId: string) => void;

  // Partnerships
  partnerships: PartnershipSubmission[];
  addPartnership: (p: Omit<PartnershipSubmission, 'id' | 'submittedAt'>) => void;

  // Profile, Consent, Notifications, Demo Mode
  userProfile: UserProfile;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
  deleteAllHealthData: () => void;

  // Guided Presentation Mode
  isDemoOpen: boolean;
  demoStep: number;
  startLiveDemo: () => void;
  closeLiveDemo: () => void;
  setDemoStep: (step: number) => void;
}

export const STORAGE_KEY = 'hervana_v2_state';

function createDefaultDemoState() {
  const apptDate = getRelativeDate(2);
  const queueKey = `hosp-delhi-1|Gynaecology|${apptDate}`;
  return {
    cart: [{ product: ILLUSTRATIVE_PRODUCTS[0], quantity: 1 }] as CartItem[],
    orders: [
      {
        id: 'ORD-DEMO-1042',
        date: getRelativeDate(-10),
        items: [{ product: ILLUSTRATIVE_PRODUCTS[2], quantity: 1 }],
        total: 299,
        customerName: 'Aarohi Sharma (Demo)',
        city: 'New Delhi',
        status: 'Confirmed (Demo)' as const,
      },
    ] as DemoOrder[],
    appointments: [
      {
        id: 'APT-DEMO-901',
        token: 'GYN-025',
        tokenNumber: 25,
        queueKey,
        city: 'New Delhi',
        hospitalId: 'hosp-delhi-1',
        hospitalName: 'Janata Women & Maternal Care Hospital (Simulated)',
        department: 'Gynaecology' as const,
        doctorId: 'doc-1',
        doctorName: 'Dr. Ananya Sharma (Simulated)',
        date: apptDate,
        timeSlot: '11:00 AM',
        patientName: 'Aarohi Sharma (Demo)',
        patientAge: 26,
        patientPhone: '9876543210',
        notes: 'Routine menstrual health consultation (Demo)',
        status: 'Scheduled' as const,
        createdAt: new Date().toISOString(),
      },
    ] as Appointment[],
    queueState: {
      activeQueueKey: queueKey,
      activeAppointmentId: 'APT-DEMO-901',
      department: 'Gynaecology' as const,
      hospitalName: 'Janata Women & Maternal Care Hospital (Simulated)',
      doctorName: 'Dr. Ananya Sharma (Simulated)',
      doctorAvailable: true,
      isPaused: false,
      currentTokenNumber: 21,
      patientTokenNumber: 25,
      skippedTokens: [] as number[],
      completedTokens: [18, 19, 20],
      prefix: 'GYN',
      avgMinutesPerPatient: 5,
    } as OPDQueueState,
    menstrualLogs: [
      {
        id: 'log-1',
        startDate: getRelativeDate(-62),
        cycleLength: 28,
        periodDuration: 5,
        symptoms: ['Mild Cramps', 'Fatigue'],
        mood: 'Calm' as const,
        painLevel: 2,
        notes: 'Demo cycle log',
      },
      {
        id: 'log-2',
        startDate: getRelativeDate(-34),
        cycleLength: 29,
        periodDuration: 5,
        symptoms: ['Bloating', 'Backache'],
        mood: 'Tired' as const,
        painLevel: 3,
        notes: 'Demo cycle log',
      },
    ] as MenstrualLog[],
    pregnancyProfile: {
      enabled: false,
      inputType: 'lmp' as const,
      referenceDate: getRelativeDate(-120),
      notes: ['Take prescribed folic acid daily (Demo note)'],
      completedCheckups: ['First Trimester Registration'],
    } as PregnancyProfile,
    consultations: [] as ConsultationSession[],
    partnerships: [] as PartnershipSubmission[],
    userProfile: {
      name: 'Aarohi Sharma (Demo)',
      age: 26,
      city: 'New Delhi',
      phone: '9876543210',
      isGuestDemo: true,
      healthDataConsent: true,
    } as UserProfile,
    notifications: [
      {
        id: 'notif-1',
        title: 'OPD Token Active (Demo)',
        message: 'Your simulated token GYN-025 is 4th in queue.',
        type: 'info' as const,
        timestamp: 'Just now',
        read: false,
        isHealthRelated: true,
      },
    ] as NotificationItem[],
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadInitial = () => {
    const defaults = createDefaultDemoState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...defaults, ...parsed };
      }
    } catch {
      // Fallback to default
    }
    return defaults;
  };

  const [state, setState] = useState(loadInitial);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  // Enforce consent at persistence layer
  useEffect(() => {
    try {
      if (state.userProfile.healthDataConsent) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        // Strip sensitive health records when consent is disabled
        const sanitized = {
          ...state,
          menstrualLogs: [],
          pregnancyProfile: {
            enabled: false,
            inputType: 'lmp',
            referenceDate: '',
            notes: [],
            completedCheckups: [],
          },
          appointments: [],
          consultations: [],
          notifications: state.notifications.filter((n: NotificationItem) => !n.isHealthRelated),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (
    title: string,
    description?: string,
    type: ToastMessage['type'] = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const requireConsent = (): boolean => {
    if (!state.userProfile.healthDataConsent) {
      showToast(
        'Health Data Consent Required',
        'Enable health data consent in My Dashboard to save health records.',
        'warning'
      );
      return false;
    }
    return true;
  };

  const addNotification = (
    title: string,
    message: string,
    type: NotificationItem['type'] = 'info',
    isHealthRelated = false
  ) => {
    const item: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      isHealthRelated,
    };
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      notifications: [item, ...prev.notifications].slice(0, 15),
    }));
  };

  // Cart & Orders
  const addToCart = (product: Product, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(10, Math.round(quantity)));
    setState((prev: ReturnType<typeof createDefaultDemoState>) => {
      const existing = prev.cart.find((i: CartItem) => i.product.id === product.id);
      const updatedCart = existing
        ? prev.cart.map((i: CartItem) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + safeQty } : i
          )
        : [...prev.cart, { product, quantity: safeQty }];
      return { ...prev, cart: updatedCart };
    });
    showToast('Added to cart', `${product.name} × ${safeQty}`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      cart: prev.cart.map((i: CartItem) =>
        i.product.id === productId ? { ...i, quantity: Math.min(20, quantity) } : i
      ),
    }));
  };

  const removeFromCart = (productId: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      cart: prev.cart.filter((i: CartItem) => i.product.id !== productId),
    }));
    showToast('Item removed from cart', undefined, 'info');
  };

  const clearCart = () => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({ ...prev, cart: [] }));
  };

  const placeDemoOrder = (customerName: string, city: string): DemoOrder => {
    const total = state.cart.reduce(
      (sum: number, item: CartItem) => sum + item.product.price * item.quantity,
      0
    );
    const newOrder: DemoOrder = {
      id: `ORD-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      date: getRelativeDate(0),
      items: [...state.cart],
      total,
      customerName,
      city,
      status: 'Confirmed (Demo)',
    };
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
    }));
    showToast('Demo Order Confirmed!', `Order ${newOrder.id} saved locally.`);
    addNotification('Order Confirmed (Demo)', `Order ${newOrder.id} for ₹${total}`, 'success', false);
    return newOrder;
  };

  // Appointments & Deterministic OPD Queue
  const addAppointment = (
    appt: Omit<
      Appointment,
      'id' | 'token' | 'tokenNumber' | 'queueKey' | 'status' | 'createdAt'
    >
  ): Appointment | null => {
    if (!requireConsent()) return null;

    const queueKey = `${appt.hospitalId}|${appt.department}|${appt.date}`;
    const existingForScope = state.appointments.filter(
      (a: Appointment) => a.queueKey === queueKey
    );
    const maxExisting = existingForScope.reduce(
      (max: number, a: Appointment) => Math.max(max, a.tokenNumber),
      24
    );
    const tokenNumber = maxExisting + 1;
    const prefix = appt.department.slice(0, 3).toUpperCase();
    const token = `${prefix}-${String(tokenNumber).padStart(3, '0')}`;

    const newAppt: Appointment = {
      ...appt,
      id: `APT-${Date.now().toString().slice(-5)}`,
      token,
      tokenNumber,
      queueKey,
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
    };

    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      appointments: [newAppt, ...prev.appointments],
      queueState: {
        ...prev.queueState,
        activeQueueKey: queueKey,
        activeAppointmentId: newAppt.id,
        department: appt.department,
        hospitalName: appt.hospitalName,
        doctorName: appt.doctorName,
        prefix,
        patientTokenNumber: tokenNumber,
        currentTokenNumber: Math.max(1, tokenNumber - 4),
      },
    }));

    showToast('Appointment Confirmed', `Digital OPD Token: ${token}`);
    addNotification(
      'OPD Token Generated',
      `Token ${token} at ${appt.hospitalName}`,
      'success',
      true
    );
    return newAppt;
  };

  const cancelAppointment = (id: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => {
      const updatedAppointments = prev.appointments.map((a: Appointment) =>
        a.id === id ? { ...a, status: 'Cancelled' as const } : a
      );
      const isCancellingActive = prev.queueState.activeAppointmentId === id;
      const nextActive = updatedAppointments.find(
        (a: Appointment) => a.status === 'Scheduled' || a.status === 'Checked-In'
      );
      return {
        ...prev,
        appointments: updatedAppointments,
        queueState: isCancellingActive
          ? nextActive
            ? {
                ...prev.queueState,
                activeAppointmentId: nextActive.id,
                activeQueueKey: nextActive.queueKey,
                patientTokenNumber: nextActive.tokenNumber,
                department: nextActive.department,
                hospitalName: nextActive.hospitalName,
                doctorName: nextActive.doctorName,
                prefix: nextActive.department.slice(0, 3).toUpperCase(),
              }
            : {
                ...prev.queueState,
                activeAppointmentId: null,
                patientTokenNumber: 0,
              }
          : prev.queueState,
      };
    });
    showToast('Appointment cancelled', 'Associated OPD token invalidated.', 'info');
  };

  const rescheduleAppointment = (id: string, newDate: string, newSlot: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      appointments: prev.appointments.map((a: Appointment) =>
        a.id === id ? { ...a, date: newDate, timeSlot: newSlot, status: 'Scheduled' } : a
      ),
    }));
    showToast('Appointment rescheduled', `${newDate} at ${newSlot}`);
  };

  const selectActiveQueueAppointment = (id: string) => {
    const target = state.appointments.find((a: Appointment) => a.id === id);
    if (!target) return;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      queueState: {
        ...prev.queueState,
        activeAppointmentId: target.id,
        activeQueueKey: target.queueKey,
        department: target.department,
        hospitalName: target.hospitalName,
        doctorName: target.doctorName,
        prefix: target.department.slice(0, 3).toUpperCase(),
        patientTokenNumber: target.tokenNumber,
        currentTokenNumber: Math.max(1, target.tokenNumber - 4),
      },
    }));
  };

  const checkQueueApproachNotification = (
    nextToken: number,
    patientToken: number,
    prefix: string
  ) => {
    if (patientToken <= 0) return;
    const ahead = patientToken - nextToken;
    const formatted = `${prefix}-${String(patientToken).padStart(3, '0')}`;
    if (ahead === 2 || ahead === 1) {
      addNotification(
        'Your OPD Turn is Approaching!',
        `Token ${formatted}: Only ${ahead} patient(s) ahead.`,
        'warning',
        true
      );
      showToast('OPD Queue Alert', `Your token ${formatted} is almost up!`, 'warning');
    } else if (ahead === 0) {
      addNotification(
        'It is Your Turn Now!',
        `Token ${formatted} is now being served.`,
        'urgent',
        true
      );
      showToast('OPD Turn Now!', `Proceed to consultation room for ${formatted}`, 'success');
    }
  };

  const advanceQueue = () => {
    if (state.queueState.isPaused) {
      showToast('Queue is paused', 'Resume the queue before calling next patient.', 'warning');
      return;
    }
    const nextToken = state.queueState.currentTokenNumber + 1;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      queueState: {
        ...prev.queueState,
        currentTokenNumber: nextToken,
      },
    }));
    checkQueueApproachNotification(
      nextToken,
      state.queueState.patientTokenNumber,
      state.queueState.prefix
    );
  };

  const completeCurrentConsultation = () => {
    if (state.queueState.isPaused) {
      showToast('Queue is paused', 'Resume the queue first.', 'warning');
      return;
    }
    const current = state.queueState.currentTokenNumber;
    const nextToken = current + 1;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      appointments: prev.appointments.map((a: Appointment) =>
        a.queueKey === prev.queueState.activeQueueKey && a.tokenNumber === current
          ? { ...a, status: 'Completed' as const }
          : a
      ),
      queueState: {
        ...prev.queueState,
        completedTokens: [...prev.queueState.completedTokens, current],
        currentTokenNumber: nextToken,
      },
    }));
    checkQueueApproachNotification(
      nextToken,
      state.queueState.patientTokenNumber,
      state.queueState.prefix
    );
  };

  const skipCurrentToken = () => {
    if (state.queueState.isPaused) {
      showToast('Queue is paused', 'Resume the queue first.', 'warning');
      return;
    }
    const current = state.queueState.currentTokenNumber;
    const nextToken = current + 1;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      appointments: prev.appointments.map((a: Appointment) =>
        a.queueKey === prev.queueState.activeQueueKey && a.tokenNumber === current
          ? { ...a, status: 'Skipped' as const }
          : a
      ),
      queueState: {
        ...prev.queueState,
        skippedTokens: [...prev.queueState.skippedTokens, current],
        currentTokenNumber: nextToken,
      },
    }));
    showToast(
      'Token skipped',
      `Skipped ${state.queueState.prefix}-${String(current).padStart(3, '0')}`,
      'info'
    );
  };

  const togglePauseQueue = () => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      queueState: {
        ...prev.queueState,
        isPaused: !prev.queueState.isPaused,
      },
    }));
  };

  // Menstrual & Pregnancy
  const addMenstrualLog = (log: Omit<MenstrualLog, 'id'>): boolean => {
    if (!requireConsent()) return false;
    const newLog: MenstrualLog = { ...log, id: `log-${Date.now()}` };
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      menstrualLogs: [newLog, ...prev.menstrualLogs].sort((a, b) =>
        b.startDate.localeCompare(a.startDate)
      ),
    }));
    showToast('Cycle log saved locally');
    return true;
  };

  const updateMenstrualLog = (log: MenstrualLog): boolean => {
    if (!requireConsent()) return false;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      menstrualLogs: prev.menstrualLogs
        .map((l: MenstrualLog) => (l.id === log.id ? log : l))
        .sort((a: MenstrualLog, b: MenstrualLog) => b.startDate.localeCompare(a.startDate)),
    }));
    showToast('Cycle log updated');
    return true;
  };

  const deleteMenstrualLog = (id: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      menstrualLogs: prev.menstrualLogs.filter((l: MenstrualLog) => l.id !== id),
    }));
    showToast('Cycle log deleted', undefined, 'info');
  };

  const updatePregnancyProfile = (profile: PregnancyProfile): boolean => {
    if (!requireConsent()) return false;
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      pregnancyProfile: profile,
    }));
    showToast('Pregnancy tracker updated');
    return true;
  };

  // Hervana Connect (Doctor Consultation Demo)
  const startConsultation = (
    doctor: Doctor,
    hospitalName: string
  ): ConsultationSession | null => {
    if (!requireConsent()) return null;
    const session: ConsultationSession = {
      id: `CON-DEMO-${Date.now().toString().slice(-4)}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department,
      hospitalName,
      status: 'Waiting Room',
      startedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [
        {
          id: `sys-${Date.now()}`,
          sender: 'system',
          text: 'Fictional Consultation Demo: You are in the simulated waiting room. No real medical advice or prescriptions are provided.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      consultations: [session, ...prev.consultations],
    }));
    showToast('Joined Waiting Room (Demo)', `${doctor.name}`);
    return session;
  };

  const joinConsultationCall = (sessionId: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      consultations: prev.consultations.map((c: ConsultationSession) =>
        c.id === sessionId
          ? {
              ...c,
              status: 'In Call (Simulated)' as const,
              messages: [
                ...c.messages,
                {
                  id: `doc-greet-${Date.now()}`,
                  sender: 'doctor' as const,
                  text: `Hello! I am ${c.doctorName}. This is a simulated consultation interface for prototype demonstration.`,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                },
              ],
            }
          : c
      ),
    }));
  };

  const sendConsultationMessage = (sessionId: string, text: string) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      consultations: prev.consultations.map((c: ConsultationSession) =>
        c.id === sessionId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: `pat-${Date.now()}`, sender: 'patient' as const, text: text.trim(), timestamp: now },
                {
                  id: `doc-rep-${Date.now() + 1}`,
                  sender: 'doctor' as const,
                  text: 'Thank you for sharing (Simulated response). In production, a licensed clinician will review your symptoms and history.',
                  timestamp: now,
                },
              ],
            }
          : c
      ),
    }));
  };

  const endConsultation = (sessionId: string) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      consultations: prev.consultations.map((c: ConsultationSession) =>
        c.id === sessionId
          ? {
              ...c,
              status: 'Ended' as const,
              endedAt: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : c
      ),
    }));
    showToast('Consultation Ended (Demo)', 'Saved to consultation history.', 'info');
  };

  const addPartnership = (p: Omit<PartnershipSubmission, 'id' | 'submittedAt'>) => {
    const newSub: PartnershipSubmission = {
      ...p,
      id: `PART-${Date.now().toString().slice(-4)}`,
      submittedAt: getRelativeDate(0),
    };
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      partnerships: [newSub, ...prev.partnerships],
    }));
    showToast('Partnership inquiry submitted (Demo)', `Reference: ${newSub.id}`);
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      userProfile: { ...prev.userProfile, ...updates },
    }));
    showToast('Profile updated');
  };

  const markAllNotificationsRead = () => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      notifications: prev.notifications.map((n: NotificationItem) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createDefaultDemoState());
    showToast('Demo data reset', 'All fictional sample records restored.', 'info');
  };

  const deleteAllHealthData = () => {
    setState((prev: ReturnType<typeof createDefaultDemoState>) => ({
      ...prev,
      menstrualLogs: [],
      pregnancyProfile: {
        enabled: false,
        inputType: 'lmp',
        referenceDate: '',
        notes: [],
        completedCheckups: [],
      },
      appointments: [],
      consultations: [],
      queueState: {
        ...prev.queueState,
        activeAppointmentId: null,
        patientTokenNumber: 0,
      },
      notifications: prev.notifications.filter((n: NotificationItem) => !n.isHealthRelated),
      userProfile: {
        ...prev.userProfile,
        healthDataConsent: false,
      },
    }));
    showToast(
      'Health records deleted',
      'All locally stored health data, appointments, and tokens have been cleared.',
      'info'
    );
  };

  const startLiveDemo = () => {
    setDemoStep(0);
    setIsDemoOpen(true);
  };

  const closeLiveDemo = () => {
    setIsDemoOpen(false);
  };

  return (
    <AppContext.Provider
      value={{
        cart: state.cart,
        orders: state.orders,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        placeDemoOrder,
        appointments: state.appointments,
        addAppointment,
        cancelAppointment,
        rescheduleAppointment,
        selectActiveQueueAppointment,
        queueState: state.queueState,
        advanceQueue,
        completeCurrentConsultation,
        skipCurrentToken,
        togglePauseQueue,
        menstrualLogs: state.menstrualLogs,
        addMenstrualLog,
        updateMenstrualLog,
        deleteMenstrualLog,
        pregnancyProfile: state.pregnancyProfile,
        updatePregnancyProfile,
        consultations: state.consultations,
        startConsultation,
        joinConsultationCall,
        sendConsultationMessage,
        endConsultation,
        partnerships: state.partnerships,
        addPartnership,
        userProfile: state.userProfile,
        updateUserProfile,
        notifications: state.notifications,
        markAllNotificationsRead,
        toasts,
        showToast,
        dismissToast,
        resetDemoData,
        deleteAllHealthData,
        isDemoOpen,
        demoStep,
        startLiveDemo,
        closeLiveDemo,
        setDemoStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
