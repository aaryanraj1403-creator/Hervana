export type ProductCategory =
  | 'Menstrual Care'
  | 'Reusable Care'
  | 'Hygiene Kits'
  | 'Postpartum Care';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  imageBg: string;
  badge?: string;
  materials: string[];
  sustainabilityInfo: string;
  usageInstructions: string[];
  disposalInstructions: string[];
  compostingNote: string;
  batchInfo: {
    batchNumber: string;
    manufacturedDate: string;
    facility: string;
    qualityCheck: string;
  };
  isReusable: boolean;
  plasticSavedPerUnitGrams: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DemoOrder {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  customerName: string;
  city: string;
  status: 'Confirmed (Demo)';
}

export type Department =
  | 'Gynaecology'
  | 'Obstetrics'
  | 'Reproductive Healthcare'
  | 'Maternal Healthcare'
  | "General Women's Health";

export interface Doctor {
  id: string;
  name: string;
  department: Department;
  qualification: string;
  experienceYears: number;
  availableDays: string[];
  slots: string[];
  languages?: string[];
  bio?: string;
}

export interface Hospital {
  id: string;
  name: string;
  city: string;
  type: 'Government Hospital (Simulated)' | 'Partner Clinic (Simulated)';
  address: string;
  departments: Department[];
  doctors: Doctor[];
}

export interface Appointment {
  id: string;
  token: string;
  tokenNumber: number;
  queueKey: string; // `${hospitalId}|${department}|${date}`
  city: string;
  hospitalId: string;
  hospitalName: string;
  department: Department;
  doctorId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  notes?: string;
  status: 'Scheduled' | 'Checked-In' | 'Completed' | 'Skipped' | 'Cancelled';
  createdAt: string;
}

export interface OPDQueueState {
  activeQueueKey: string;
  activeAppointmentId: string | null;
  department: Department;
  hospitalName: string;
  doctorName: string;
  doctorAvailable: boolean;
  isPaused: boolean;
  currentTokenNumber: number;
  patientTokenNumber: number;
  skippedTokens: number[];
  completedTokens: number[];
  prefix: string;
  avgMinutesPerPatient: number;
}

export interface MenstrualLog {
  id: string;
  startDate: string;
  cycleLength: number;
  periodDuration: number;
  symptoms: string[];
  mood: 'Calm' | 'Happy' | 'Tired' | 'Irritable' | 'Anxious';
  painLevel: number; // 1-5
  notes?: string;
}

export interface PregnancyProfile {
  enabled: boolean;
  inputType: 'lmp' | 'edd';
  referenceDate: string; // YYYY-MM-DD
  notes: string[];
  completedCheckups: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'sakhi';
  text: string;
  timestamp: string;
  isEmergency?: boolean;
  showBookingCta?: boolean;
  sources?: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'urgent';
  timestamp: string;
  read: boolean;
  isHealthRelated?: boolean;
}

export interface UserProfile {
  name: string;
  age: number;
  city: string;
  phone: string;
  isGuestDemo: boolean;
  healthDataConsent: boolean;
}

export interface PartnershipSubmission {
  id: string;
  institutionName: string;
  institutionType:
    | 'Government Hospital'
    | 'Private Hospital'
    | 'College / University'
    | 'NGO'
    | 'Community Health Worker';
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  interests: string[];
  submittedAt: string;
}

export interface ConsultationMessage {
  id: string;
  sender: 'patient' | 'doctor' | 'system';
  text: string;
  timestamp: string;
}

export interface ConsultationSession {
  id: string;
  doctorId: string;
  doctorName: string;
  department: Department;
  hospitalName: string;
  status: 'Waiting Room' | 'In Call (Simulated)' | 'Ended';
  startedAt: string;
  endedAt?: string;
  messages: ConsultationMessage[];
}
