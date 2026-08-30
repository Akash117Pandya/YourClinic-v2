export type Role = 'patient' | 'doctor';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  dob?: string;
  gender?: string;
  specialization?: string;
  qualification?: string;
  experience?: number;
  clinic?: string;
  verified?: boolean;
  verificationStatus?: 'verified' | 'pending' | 'rejected';
  verificationDate?: string;
  initials: string;
  profileImage?: string;
}

export interface Doctor {
  id: string;
  name: string;
  initials: string;
  specialization: string;
  qualification: string;
  experience: number;
  fee: number;
  rating: number;
  reviews: number;
  totalConsultations?: number;
  verified: boolean;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  verificationDate?: string;
  medicalRegistration?: string;
  identityVerified?: boolean;
  about: string;
  expertise: string[];
  languages: string[];
  availability: string[];
  color: string;
  location: string;
  whyThisDoctor?: string[];
  profileImage?: string;
}

export interface Patient {
  id: string;
  name: string;
  initials: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  dob: string;
  bloodType: string;
  conditions: string[];
  allergies: string[];
  medications: Medication[];
  lastVisit: string;
  totalVisits: number;
  emergencyContact: { name: string; relation: string; phone: string };
  vitals: { bp: string; hr: number; temp: string; weight: string };
  profileCompleteness?: number;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  initials: string;
  color: string;
  dob: string;
  age: number;
  gender: string;
  phone?: string;
  isPrimary?: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorInitials: string;
  doctorColor: string;
  doctorProfileImage?: string;
  patientId?: string;
  patientName?: string;
  patientInitials?: string;
  date: string;
  time: string;
  type: 'Video' | 'In-Person';
  status: 'upcoming' | 'today' | 'completed' | 'cancelled' | 'missed';
  fee: number;
  consultationType?: string;
  documents?: string[];
  notes?: string;
  followUp?: FollowUp;
  healthBriefing?: HealthBriefing;
  briefingStatus?: 'not_started' | 'in_progress' | 'completed';
  preparationChecklist?: PreparationChecklist;
  readinessStatus?: 'pending' | 'ready';
  waitingRoom?: WaitingRoomState;
  familyMemberId?: string;
  familyMemberName?: string;
  missedReason?: string;
  doctorRunningLate?: { minutes: number; estimatedTime: string };
  postConsultation?: PostConsultationData;
  rescheduledFrom?: string;
}

export interface PreparationChecklist {
  appointmentConfirmed: boolean;
  doctorSelected: boolean;
  healthBriefingCompleted: boolean;
  documentsUploaded: boolean;
  cameraChecked: boolean;
  microphoneChecked: boolean;
}

export interface WaitingRoomState {
  position: number;
  totalAhead: number;
  estimatedWait: string;
  doctorStatus: 'preparing' | 'joined' | 'delayed';
  connectionStatus: 'connecting' | 'connected';
  documentsUploaded: boolean;
  briefingCompleted: boolean;
}

export interface PostConsultationData {
  prescription?: string[];
  testsRequested?: string[];
  doctorNotes?: string;
  followUpRequired: boolean;
  followUpDate?: string;
  followUpTime?: string;
  followUpInstructions?: string;
}

export interface HealthBriefing {
  reason: string;
  duration: string;
  severity: 'mild' | 'moderate' | 'severe' | '';
  hasHappenedBefore: boolean;
  previousDescription?: string;
  currentMedicines: string;
  allergies: string;
  additionalNotes: string;
  completedAt?: string;
}

export interface HealthTimelineEvent {
  id: string;
  type: 'consultation' | 'document' | 'prescription' | 'follow_up' | 'appointment_booked' | 'appointment_cancelled' | 'test_added' | 'doctor_note' | 'medication' | 'shared' | 'missed';
  title: string;
  subtitle: string;
  date: string;
  time?: string;
  icon?: string;
  color?: string;
  relatedId?: string;
  details?: string;
}

export interface MedicalDocument {
  id: string;
  name: string;
  category: string;
  date: string;
  size: string;
  fileType: string;
  sharedWith?: DocumentShare[];
  accessHistory?: DocumentAccess[];
  patientId?: string;
  appointmentId?: string;
  uploadedBy?: string;
}

export interface DocumentShare {
  doctorId: string;
  doctorName: string;
  sharedDate: string;
  sharedTime: string;
  expiresAt?: string;
  expiryType?: 'consultation' | '24h' | 'date' | 'manual';
  revoked?: boolean;
}

export interface DocumentAccess {
  doctorId: string;
  doctorName: string;
  viewedDate: string;
  viewedTime: string;
}

export interface Consultation {
  id: string;
  doctorId?: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorInitials: string;
  doctorProfileImage?: string;
  patientName?: string;
  patientId?: string;
  date: string;
  time: string;
  type: 'Video' | 'In-Person';
  status: 'completed' | 'upcoming' | 'cancelled';
  notes?: string;
  followUp?: FollowUp;
  documents?: string[];
  postConsultation?: PostConsultationData;
}

export interface FollowUp {
  required: boolean;
  date?: string;
  time?: string;
  instructions?: string;
  originalConsultationId?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  timing: string;
  startDate: string;
  endDate?: string;
  instructions?: string;
  active: boolean;
  prescribedBy?: string;
  prescribedDate?: string;
}

export interface MedicationReminder {
  id: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  time: string;
  status: 'pending' | 'taken' | 'skipped' | 'snoozed';
  date: string;
}

export interface Notification {
  id: string;
  text: string;
  time: string;
  read: boolean;
  type: 'appointment' | 'document' | 'consultation' | 'system' | 'medication' | 'follow_up' | 'sharing' | 'urgent';
  link?: string;
  actionLabel?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ConsultationNote {
  reasonForConsultation: string;
  observations: string;
  assessment: string;
  recommendations: string;
  followUpRequired: boolean;
  followUpDate?: string;
  followUpTime?: string;
  followUpInstructions?: string;
  medications?: Medication[];
}

export interface ReadinessCheck {
  camera: 'checking' | 'ready' | 'problem';
  microphone: 'checking' | 'ready' | 'problem';
  speaker: 'checking' | 'ready' | 'problem';
  internet: 'checking' | 'ready' | 'problem';
}

export interface TranslationMap {
  [key: string]: string;
}

export type DataMode = 'standard' | 'low';
export type AppLanguage = 'en' | 'hi';

export interface ActivityFeedItem {
  id: string;
  action: string;
  detail: string;
  date: string;
  time: string;
  type: string;
  clickable: boolean;
  link?: string;
}

export interface SmartSpecialtyResult {
  specialty: string;
  description: string;
  disclaimer: string;
}
