import {
  Activity,
  Baby,
  Bone,
  Brain,
  CalendarCheck,
  ClipboardList,
  FolderOpen,
  HeartPulse,
  Search,
  Sparkles,
  Stethoscope,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { mockDoctors } from './mockData';

/**
 * Everything on the public homepage is derived from data the app already has:
 * mockDoctors for doctors + specialties, and the real routes for every action.
 * Nothing here claims a capability the application does not implement.
 */

export const DEMO_NOTICE =
  'Doctor profiles, availability and reviews in this build are demonstration data included with the app.';

export interface PublicSpecialty {
  name: string;
  blurb: string;
  Icon: LucideIcon;
  doctors: number;
}

const SPECIALTY_META: Array<{ name: string; blurb: string; Icon: LucideIcon }> = [
  { name: 'Cardiology', blurb: 'Heart, blood pressure and circulation care.', Icon: HeartPulse },
  { name: 'Orthopedics', blurb: 'Bones, joints, spine and mobility.', Icon: Bone },
  { name: 'Dermatology', blurb: 'Skin, hair and nail conditions.', Icon: Sparkles },
  { name: 'General Medicine', blurb: 'Everyday health, fever and check-ups.', Icon: Stethoscope },
  { name: 'Neurology', blurb: 'Brain, nerves, migraine and epilepsy.', Icon: Brain },
  { name: 'Pediatrics', blurb: 'Child health, growth and vaccination.', Icon: Baby },
];

export const publicSpecialties: PublicSpecialty[] = SPECIALTY_META.map(meta => ({
  ...meta,
  doctors: mockDoctors.filter(doctor => doctor.specialization === meta.name).length,
}));

export const featuredDoctors = mockDoctors.slice(0, 4);

export interface QuickAction {
  title: string;
  text: string;
  href: string;
  Icon: LucideIcon;
}

export const quickActions: QuickAction[] = [
  {
    title: 'Find a Doctor',
    text: 'Search specialists by name or browse by specialty.',
    href: '/patient/doctors',
    Icon: Search,
  },
  {
    title: 'Book an Appointment',
    text: 'Pick a doctor and choose from their available slots.',
    href: '/patient/doctors',
    Icon: CalendarCheck,
  },
  {
    title: 'Online Consultation',
    text: 'Join video consultations from your appointments.',
    href: '/patient/appointments',
    Icon: Video,
  },
  {
    title: 'Manage Health Records',
    text: 'Keep reports, prescriptions and documents together.',
    href: '/patient/documents',
    Icon: FolderOpen,
  },
];

export interface ProcessStep {
  title: string;
  text: string;
  Icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Find Your Doctor',
    text: 'Explore doctors by specialty and compare qualifications, experience and fees.',
    Icon: Search,
  },
  {
    title: 'Book Your Appointment',
    text: 'Choose a date and one of the doctor’s available time slots, in person or by video.',
    Icon: CalendarCheck,
  },
  {
    title: 'Consult Your Doctor',
    text: 'Complete a short health briefing, then meet in the consultation room.',
    Icon: Video,
  },
  {
    title: 'Manage Your Health',
    text: 'Prescriptions, documents and follow-ups stay organised in your timeline.',
    Icon: ClipboardList,
  },
];

export interface Benefit {
  title: string;
  text: string;
  Icon: LucideIcon;
}

export const benefits: Benefit[] = [
  {
    title: 'Convenient doctor discovery',
    text: 'Search by name or filter by specialty, then read a full profile before booking.',
    Icon: Search,
  },
  {
    title: 'Simplified appointment management',
    text: 'Today, upcoming and past appointments sit in one list with a clear status.',
    Icon: CalendarCheck,
  },
  {
    title: 'Organised medical records',
    text: 'Upload documents once and share them with a doctor for a consultation.',
    Icon: FolderOpen,
  },
  {
    title: 'A connected consultation',
    text: 'Health briefing, waiting room and post-consultation notes in a single flow.',
    Icon: Video,
  },
  {
    title: 'Health information in one place',
    text: 'A timeline of consultations, prescriptions, reports and follow-ups.',
    Icon: Activity,
  },
  {
    title: 'Family health management',
    text: 'Keep family profiles alongside your own appointments and records.',
    Icon: Users,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'What is YourCare360?',
    answer:
      'YourCare360 is a digital healthcare application that brings doctor discovery, appointment booking, video and in-person consultations, medical documents and health tracking into one place for patients and doctors. This build runs on demonstration data.',
  },
  {
    question: 'How can I find a doctor?',
    answer:
      'Search by doctor name or specialty from this page, or open the Find Doctors page. You can filter by specialty and open any profile to see qualifications, years of experience, consultation fee and the doctor’s available time slots.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'Open a doctor’s profile and choose Book Appointment, then select a date and an available time slot and confirm. The appointment appears under Appointments with its status, and you can open it for details at any time.',
  },
  {
    question: 'Can I consult a doctor online?',
    answer:
      'Yes. Appointments can be booked as video consultations. A video appointment includes a health briefing you complete beforehand, a waiting room, and a post-consultation summary once the doctor has finished.',
  },
  {
    question: 'Can I store my medical documents?',
    answer:
      'Documents you add are listed under Documents with their category, date and size. You can share a document with a doctor for a consultation and see when it was shared.',
  },
  {
    question: 'How do doctors register?',
    answer:
      'Choose Create Account and select the Doctor role during registration. A doctor profile includes specialization, qualification, years of experience and clinic details, and starts with verification pending so the profile is clearly marked until it is reviewed.',
  },
  {
    question: 'How is my account managed?',
    answer:
      'Accounts are created with an email address and password. Patients and doctors sign in from the same page and are taken to their own dashboard, and profile and settings let you update your details afterwards.',
  },
  {
    question: 'Is the information on this site real?',
    answer:
      'No. This is a demonstration build: doctor profiles, ratings, availability, appointments and documents are sample data stored in your own browser. It is not a medical service and must not be used for real medical decisions.',
  },
];
