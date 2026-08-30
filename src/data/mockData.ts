import type { Doctor, Patient, Appointment, MedicalDocument, Consultation, Notification, FamilyMember, Medication, MedicationReminder, HealthTimelineEvent, ActivityFeedItem } from '../types';
import ananyaSvg from '../assets/doctors/ananya-sharma.svg';
import rohanSvg from '../assets/doctors/rohan-mehta.svg';
import priyaSvg from '../assets/doctors/priya-nair.svg';
import arjunSvg from '../assets/doctors/arjun-patel.svg';
import nehaSvg from '../assets/doctors/neha-iyer.svg';
import kavitaSvg from '../assets/doctors/kavita-singh.svg';

export const mockDoctors: Doctor[] = [
  {
    id: 'doc1', name: 'Dr. Ananya Sharma', initials: 'AS', specialization: 'Cardiology',
    qualification: 'MD, DM Cardiology', experience: 12, fee: 400, rating: 4.8, reviews: 234,
    totalConsultations: 3200, verified: true, verificationStatus: 'verified',
    verificationDate: '2024-06-15', medicalRegistration: 'Medical Council of India - MCI/2014/12345',
    identityVerified: true, profileImage: ananyaSvg,
    about: 'Dr. Ananya Sharma is a renowned cardiologist with over 12 years of experience in interventional cardiology.',
    expertise: ['Interventional Cardiology', 'Heart Failure', 'ECG Analysis', 'Preventive Cardiology', 'Hypertension'],
    languages: ['English', 'Hindi', 'Marathi'],
    availability: ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM'],
    color: 'from-blue-400 to-blue-600', location: 'Apollo Hospital, Mumbai',
    whyThisDoctor: ['12 years of experience', '3,200+ consultations', 'Specialist in hypertension', '4.8 patient rating', 'Available today'],
  },
  {
    id: 'doc2', name: 'Dr. Rohan Mehta', initials: 'RM', specialization: 'Orthopedics',
    qualification: 'MS Orthopedics, Fellowship', experience: 15, fee: 500, rating: 4.9, reviews: 312,
    totalConsultations: 4100, verified: true, verificationStatus: 'verified',
    verificationDate: '2023-03-20', medicalRegistration: 'Medical Council of India - MCI/2010/54321',
    identityVerified: true, profileImage: rohanSvg,
    about: 'Dr. Rohan Mehta is a leading orthopedic surgeon specializing in joint replacement and sports medicine.',
    expertise: ['Joint Replacement', 'Sports Medicine', 'Spine Surgery', 'Fracture Management', 'Arthroscopy'],
    languages: ['English', 'Hindi', 'Gujarati'],
    availability: ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM'],
    color: 'from-teal-400 to-teal-600', location: 'Fortis Hospital, Delhi',
    whyThisDoctor: ['15 years of experience', '4,100+ consultations', 'Top-rated orthopedic surgeon', '4.9 patient rating', 'Fellowship trained'],
  },
  {
    id: 'doc3', name: 'Dr. Priya Nair', initials: 'PN', specialization: 'Dermatology',
    qualification: 'MD Dermatology', experience: 9, fee: 350, rating: 4.7, reviews: 189,
    totalConsultations: 2100, verified: true, verificationStatus: 'verified',
    verificationDate: '2025-01-10', medicalRegistration: 'Medical Council of India - MCI/2016/67890',
    identityVerified: true, profileImage: priyaSvg,
    about: 'Dr. Priya Nair is a skilled dermatologist with expertise in cosmetic dermatology and skin allergy management.',
    expertise: ['Acne Treatment', 'Cosmetic Dermatology', 'Skin Allergy', 'Psoriasis', 'Eczema'],
    languages: ['English', 'Hindi', 'Tamil'],
    availability: ['10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM'],
    color: 'from-purple-400 to-purple-600', location: 'Manipal Hospital, Bangalore',
    whyThisDoctor: ['9 years of experience', '2,100+ consultations', 'Expert in skin allergies', '4.7 patient rating', 'Available today'],
  },
  {
    id: 'doc4', name: 'Dr. Arjun Patel', initials: 'AP', specialization: 'General Medicine',
    qualification: 'MBBS, MD Internal Medicine', experience: 11, fee: 300, rating: 4.6, reviews: 267,
    totalConsultations: 2800, verified: true, verificationStatus: 'verified',
    verificationDate: '2024-09-05', medicalRegistration: 'Medical Council of India - MCI/2013/11223',
    identityVerified: true, profileImage: arjunSvg,
    about: 'Dr. Arjun Patel is a compassionate general physician with 11 years of experience.',
    expertise: ['Diabetes Management', 'Thyroid Disorders', 'Fever Management', 'Chronic Diseases', 'Preventive Health'],
    languages: ['English', 'Hindi', 'Gujarati'],
    availability: ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','02:00 PM','02:30 PM','03:00 PM'],
    color: 'from-amber-400 to-amber-600', location: 'Civil Hospital, Ahmedabad',
    whyThisDoctor: ['11 years of experience', '2,800+ consultations', 'General health expert', '4.6 patient rating', 'Affordable fees'],
  },
  {
    id: 'doc5', name: 'Dr. Neha Iyer', initials: 'NI', specialization: 'Neurology',
    qualification: 'MD, DM Neurology', experience: 14, fee: 450, rating: 4.8, reviews: 198,
    totalConsultations: 2500, verified: true, verificationStatus: 'verified',
    verificationDate: '2024-02-28', medicalRegistration: 'Medical Council of India - MCI/2011/44556',
    identityVerified: true, profileImage: nehaSvg,
    about: 'Dr. Neha Iyer is a highly experienced neurologist specializing in headache disorders and epilepsy.',
    expertise: ['Epilepsy', 'Migraine Treatment', 'Stroke Management', "Parkinson's Disease", 'Neuropathy'],
    languages: ['English', 'Hindi', 'Malayalam'],
    availability: ['09:00 AM','10:00 AM','10:30 AM','11:00 AM','02:00 PM','03:00 PM','03:30 PM','04:00 PM'],
    color: 'from-rose-400 to-rose-600', location: 'Narayana Health, Bangalore',
    whyThisDoctor: ['14 years of experience', '2,500+ consultations', 'Headache specialist', '4.8 patient rating', 'DM qualified'],
  },
  {
    id: 'doc6', name: 'Dr. Kavita Singh', initials: 'KS', specialization: 'Pediatrics',
    qualification: 'MD Pediatrics', experience: 8, fee: 250, rating: 4.5, reviews: 156,
    totalConsultations: 1800, verified: true, verificationStatus: 'verified',
    verificationDate: '2025-05-12', medicalRegistration: 'Medical Council of India - MCI/2017/77889',
    identityVerified: true, profileImage: kavitaSvg,
    about: 'Dr. Kavita Singh is a caring pediatrician with 8 years of experience in child healthcare.',
    expertise: ['Child Vaccination', 'Growth Monitoring', 'Pediatric Infections', 'Nutrition', 'Developmental Assessment'],
    languages: ['English', 'Hindi'],
    availability: ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM'],
    color: 'from-green-400 to-green-600', location: 'Max Hospital, Delhi',
    whyThisDoctor: ['8 years of experience', '1,800+ consultations', 'Child healthcare expert', '4.5 patient rating', 'Vaccination specialist'],
  },
];

export const mockPatients: Patient[] = [
  {
    id: 'pat1', name: 'Sarah Johnson', initials: 'SJ', age: 34, gender: 'Female',
    email: 'sarah.johnson@email.com', phone: '+91 98765 43210', dob: '1992-05-15',
    bloodType: 'O+', conditions: ['Hypertension', 'Type 2 Diabetes'],
    allergies: ['Penicillin', 'Shellfish'],
    medications: [
      { id: 'med1', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', timing: 'After meals', startDate: '2026-06-01', active: true, prescribedBy: 'Dr. Arjun Patel', prescribedDate: '2026-06-01' },
      { id: 'med2', name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', timing: 'Morning', startDate: '2026-06-14', active: true, prescribedBy: 'Dr. Ananya Sharma', prescribedDate: '2026-06-14' },
    ],
    lastVisit: 'Today', totalVisits: 12,
    emergencyContact: { name: 'Rajesh Johnson', relation: 'Spouse', phone: '+91 99887 76655' },
    vitals: { bp: '130/85', hr: 72, temp: '98.4°F', weight: '68 kg' },
    profileCompleteness: 80,
  },
  {
    id: 'pat2', name: 'Rahul Verma', initials: 'RV', age: 45, gender: 'Male',
    email: 'rahul.verma@email.com', phone: '+91 98765 43211', dob: '1981-03-22',
    bloodType: 'A+', conditions: ['Chest Pain', 'High Cholesterol'],
    allergies: ['Aspirin'],
    medications: [
      { id: 'med3', name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', timing: 'Night', startDate: '2026-05-10', active: true, prescribedBy: 'Dr. Ananya Sharma' },
    ],
    lastVisit: 'Today', totalVisits: 8,
    emergencyContact: { name: 'Priyanka Verma', relation: 'Wife', phone: '+91 99887 76656' },
    vitals: { bp: '125/82', hr: 78, temp: '98.6°F', weight: '78 kg' },
    profileCompleteness: 90,
  },
  {
    id: 'pat3', name: 'Priya Gupta', initials: 'PG', age: 52, gender: 'Female',
    email: 'priya.gupta@email.com', phone: '+91 98765 43212', dob: '1974-11-08',
    bloodType: 'B+', conditions: ['Diabetes Type 2', 'Hypothyroidism'],
    allergies: [],
    medications: [
      { id: 'med4', name: 'Metformin', dosage: '1000mg', frequency: 'Twice daily', timing: 'With meals', startDate: '2026-03-15', active: true },
      { id: 'med5', name: 'Levothyroxine', dosage: '50mcg', frequency: 'Once daily', timing: 'Empty stomach', startDate: '2026-01-10', active: true },
    ],
    lastVisit: 'Aug 25', totalVisits: 15,
    emergencyContact: { name: 'Vikram Gupta', relation: 'Husband', phone: '+91 99887 76657' },
    vitals: { bp: '135/88', hr: 70, temp: '98.2°F', weight: '72 kg' },
    profileCompleteness: 95,
  },
  {
    id: 'pat4', name: 'Amit Sharma', initials: 'AS', age: 38, gender: 'Male',
    email: 'amit.sharma@email.com', phone: '+91 98765 43213', dob: '1988-07-30',
    bloodType: 'AB+', conditions: ['Annual Checkup'],
    allergies: ['Dust'],
    medications: [],
    lastVisit: 'Today', totalVisits: 5,
    emergencyContact: { name: 'Neha Sharma', relation: 'Wife', phone: '+91 99887 76658' },
    vitals: { bp: '120/78', hr: 68, temp: '98.6°F', weight: '75 kg' },
    profileCompleteness: 70,
  },
  {
    id: 'pat5', name: 'Neha Kapoor', initials: 'NK', age: 29, gender: 'Female',
    email: 'neha.kapoor@email.com', phone: '+91 98765 43214', dob: '1997-01-12',
    bloodType: 'O-', conditions: ['Chronic Headache'],
    allergies: ['Ibuprofen'],
    medications: [
      { id: 'med6', name: 'Paracetamol', dosage: '500mg', frequency: 'As needed', timing: 'When needed', startDate: '2026-08-20', active: true },
    ],
    lastVisit: 'Today', totalVisits: 6,
    emergencyContact: { name: 'Rohit Kapoor', relation: 'Brother', phone: '+91 99887 76659' },
    vitals: { bp: '118/75', hr: 74, temp: '98.8°F', weight: '58 kg' },
    profileCompleteness: 85,
  },
];

const today = new Date();
const fmt = (d: Date) => d.toISOString().split('T')[0];
const addDays = (d: Date, n: number) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

export const mockAppointments: Appointment[] = [
  {
    id: 'apt1', doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', doctorSpecialty: 'Cardiology',
    doctorInitials: 'AS', doctorColor: 'from-blue-400 to-blue-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(today), time: '10:00 AM',
    type: 'In-Person', status: 'today', fee: 400, briefingStatus: 'completed',
    healthBriefing: { reason: 'Follow-up for blood pressure monitoring', duration: '2 weeks', severity: 'mild', hasHappenedBefore: true, previousDescription: 'Diagnosed with hypertension 2 months ago', currentMedicines: 'Amlodipine 5mg, Metformin 500mg', allergies: 'Penicillin, Shellfish', additionalNotes: 'BP has been slightly elevated this week', completedAt: fmt(today) },
    preparationChecklist: { appointmentConfirmed: true, doctorSelected: true, healthBriefingCompleted: true, documentsUploaded: true, cameraChecked: true, microphoneChecked: true },
    documents: ['Blood Test Report.pdf', 'ECG Report.pdf'],
    notes: 'Follow-up for blood pressure monitoring.',
  },
  {
    id: 'apt2', doctorId: 'doc4', doctorName: 'Dr. Arjun Patel', doctorSpecialty: 'General Medicine',
    doctorInitials: 'AP', doctorColor: 'from-amber-400 to-amber-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(today), time: '02:00 PM',
    type: 'Video', status: 'today', fee: 300, briefingStatus: 'not_started',
    preparationChecklist: { appointmentConfirmed: true, doctorSelected: true, healthBriefingCompleted: false, documentsUploaded: false, cameraChecked: false, microphoneChecked: false },
  },
  {
    id: 'apt3', doctorId: 'doc5', doctorName: 'Dr. Neha Iyer', doctorSpecialty: 'Neurology',
    doctorInitials: 'NI', doctorColor: 'from-rose-400 to-rose-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, 1)), time: '11:00 AM',
    type: 'Video', status: 'upcoming', fee: 450, briefingStatus: 'not_started',
    documents: ['MRI Scan.pdf'],
  },
  {
    id: 'apt4', doctorId: 'doc2', doctorName: 'Dr. Rohan Mehta', doctorSpecialty: 'Orthopedics',
    doctorInitials: 'RM', doctorColor: 'from-teal-400 to-teal-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, 3)), time: '09:30 AM',
    type: 'In-Person', status: 'upcoming', fee: 500,
  },
  {
    id: 'apt5', doctorId: 'doc3', doctorName: 'Dr. Priya Nair', doctorSpecialty: 'Dermatology',
    doctorInitials: 'PN', doctorColor: 'from-purple-400 to-purple-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, -3)), time: '10:30 AM',
    type: 'Video', status: 'completed', fee: 350,
    notes: 'Recurring skin allergy. Prescribed antihistamines.',
    followUp: { required: true, date: fmt(addDays(today, 11)), time: '10:30 AM', instructions: 'Bring previous allergy test results', originalConsultationId: 'con1' },
    postConsultation: { prescription: ['Cetirizine 10mg - Once daily for 2 weeks'], testsRequested: ['Patch Test'], doctorNotes: 'Recurring skin allergy on forearms. Follow up in 2 weeks.', followUpRequired: true, followUpDate: fmt(addDays(today, 11)), followUpTime: '10:30 AM' },
  },
  {
    id: 'apt6', doctorId: 'doc6', doctorName: 'Dr. Kavita Singh', doctorSpecialty: 'Pediatrics',
    doctorInitials: 'KS', doctorColor: 'from-green-400 to-green-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, -7)), time: '11:00 AM',
    type: 'In-Person', status: 'completed', fee: 250,
    notes: 'Routine check-up completed. All vitals normal.',
    followUp: { required: true, date: fmt(addDays(today, 180)), time: '11:00 AM' },
  },
  {
    id: 'apt7', doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', doctorSpecialty: 'Cardiology',
    doctorInitials: 'AS', doctorColor: 'from-blue-400 to-blue-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, -14)), time: '03:00 PM',
    type: 'In-Person', status: 'completed', fee: 400,
    notes: 'Initial consultation for hypertension. BP 140/92. Started Amlodipine 5mg.',
  },
  {
    id: 'apt8', doctorId: 'doc3', doctorName: 'Dr. Priya Nair', doctorSpecialty: 'Dermatology',
    doctorInitials: 'PN', doctorColor: 'from-purple-400 to-purple-600',
    patientName: 'Sarah Johnson', patientInitials: 'SJ', date: fmt(addDays(today, -10)), time: '02:00 PM',
    type: 'In-Person', status: 'completed', fee: 350,
    followUp: { required: true, date: fmt(addDays(today, -3)), time: '10:30 AM' },
  },
];

export const mockDocuments: MedicalDocument[] = [
  {
    id: 'doc1', name: 'Blood Test Report', category: 'Lab Reports', date: 'Aug 28, 2026', size: '1.2 MB',
    fileType: 'PDF', patientId: 'pat1', sharedWith: [
      { doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', sharedDate: 'Aug 28, 2026', sharedTime: '10:30 AM', expiryType: 'consultation' },
    ],
    accessHistory: [
      { doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', viewedDate: 'Aug 30', viewedTime: '10:04 AM' },
    ],
  },
  {
    id: 'doc2', name: 'ECG Report', category: 'Lab Reports', date: 'Aug 25, 2026', size: '856 KB',
    fileType: 'PDF', patientId: 'pat1', sharedWith: [
      { doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', sharedDate: 'Aug 25, 2026', sharedTime: '03:00 PM', expiryType: 'manual' },
    ],
    accessHistory: [
      { doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', viewedDate: 'Aug 25', viewedTime: '03:15 PM' },
    ],
  },
  {
    id: 'doc3', name: 'MRI Scan', category: 'MRI / CT', date: 'Aug 20, 2026', size: '4.5 MB',
    fileType: 'PDF', patientId: 'pat1',
    sharedWith: [{ doctorId: 'doc5', doctorName: 'Dr. Neha Iyer', sharedDate: 'Aug 20, 2026', sharedTime: '04:00 PM', expiryType: '24h' }],
  },
  {
    id: 'doc4', name: 'Prescription - Dr. Nair', category: 'Prescriptions', date: 'Aug 27, 2026', size: '234 KB',
    fileType: 'JPG', patientId: 'pat1',
  },
  {
    id: 'doc5', name: 'X-Ray Left Knee', category: 'X-Rays', date: 'Aug 15, 2026', size: '2.1 MB',
    fileType: 'PDF', patientId: 'pat1',
    sharedWith: [{ doctorId: 'doc2', doctorName: 'Dr. Rohan Mehta', sharedDate: 'Aug 15, 2026', sharedTime: '09:00 AM', expiresAt: fmt(addDays(today, 3)), expiryType: 'date' }],
  },
  {
    id: 'doc6', name: 'Annual Health Checkup', category: 'Medical History', date: 'Jan 10, 2026', size: '3.2 MB',
    fileType: 'PDF', patientId: 'pat1',
  },
];

export const mockConsultations: Consultation[] = [
  {
    id: 'con1', doctorId: 'doc3', doctorName: 'Dr. Priya Nair', doctorSpecialty: 'Dermatology',
    doctorInitials: 'PN', patientName: 'Sarah Johnson', date: 'Aug 27, 2026', time: '10:30 AM',
    type: 'Video', status: 'completed',
    notes: 'Patient complained of recurring skin allergy on forearms. Prescribed Cetirizine 10mg daily for 2 weeks.',
    followUp: { required: true, date: fmt(addDays(today, 11)), time: '10:30 AM', instructions: 'Bring previous allergy test results' },
    documents: ['Prescription.jpg'],
    postConsultation: { prescription: ['Cetirizine 10mg - Once daily for 2 weeks'], testsRequested: ['Patch Test'], doctorNotes: 'Recurring skin allergy on forearms.', followUpRequired: true, followUpDate: fmt(addDays(today, 11)), followUpTime: '10:30 AM' },
  },
  {
    id: 'con2', doctorId: 'doc1', doctorName: 'Dr. Ananya Sharma', doctorSpecialty: 'Cardiology',
    doctorInitials: 'AS', patientName: 'Sarah Johnson', date: 'Aug 23, 2026', time: '11:00 AM',
    type: 'In-Person', status: 'completed',
    notes: 'Initial consultation for hypertension. BP recorded at 140/92. Started on Amlodipine 5mg.',
    documents: ['Blood Test Report.pdf', 'ECG Report.pdf'],
    postConsultation: { prescription: ['Amlodipine 5mg - Once daily in the morning'], testsRequested: ['ECG', 'Lipid Profile'], doctorNotes: 'Hypertension stage 1. Start medication. Low-salt diet recommended.', followUpRequired: true, followUpDate: fmt(addDays(today, 14)), followUpTime: '03:00 PM' },
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', text: 'Appointment confirmed with Dr. Ananya Sharma for today at 10:00 AM', time: '2 hours ago', read: false, type: 'appointment' },
  { id: 'n2', text: 'Dr. Priya Nair has uploaded a new prescription for you', time: '1 day ago', read: false, type: 'document' },
  { id: 'n3', text: 'Your consultation with Dr. Kavita Singh has been completed', time: '3 days ago', read: true, type: 'consultation' },
  { id: 'n4', text: 'Appointment reminder: Dr. Neha Iyer tomorrow at 11:00 AM', time: '3 days ago', read: true, type: 'appointment' },
  { id: 'n5', text: 'Your lab results have been uploaded successfully', time: '5 days ago', read: true, type: 'document' },
  { id: 'n6', text: 'Follow-up reminder: Dr. Priya Nair on Sep 10', time: '1 day ago', read: false, type: 'follow_up' },
  { id: 'n7', text: 'Time to take your prescribed medication - Amlodipine 5mg', time: '8:00 AM', read: false, type: 'medication' },
  { id: 'n8', text: 'Your blood test report was viewed by Dr. Ananya Sharma', time: '30 minutes ago', read: false, type: 'sharing' },
];

export const doctorNotifications: Notification[] = [
  { id: 'dn1', text: 'New appointment booked by Sarah Johnson for Cardiology', time: '1 hour ago', read: false, type: 'appointment' },
  { id: 'dn2', text: 'Rahul Verma uploaded a new ECG report', time: '3 hours ago', read: false, type: 'document' },
  { id: 'dn3', text: 'Sarah Johnson completed health briefing for 10:00 AM appointment', time: '30 minutes ago', read: false, type: 'consultation' },
  { id: 'dn4', text: 'New patient registration: Amit Sharma', time: '2 days ago', read: true, type: 'system' },
];

export const mockFamilyMembers: FamilyMember[] = [
  { id: 'fam1', name: 'Sarah Johnson', relation: 'Self', initials: 'SJ', color: 'blue', dob: '1992-05-15', age: 34, gender: 'Female', isPrimary: true },
  { id: 'fam2', name: 'Rajesh Johnson', relation: 'Spouse', initials: 'RJ', color: 'teal', dob: '1990-08-20', age: 36, gender: 'Male', phone: '+91 99887 76655' },
  { id: 'fam3', name: 'Priya Johnson', relation: 'Daughter', initials: 'PJ', color: 'rose', dob: '2018-03-12', age: 8, gender: 'Female' },
];

export const mockMedications: Medication[] = [
  { id: 'med1', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', timing: 'After meals', startDate: '2026-06-01', active: true, prescribedBy: 'Dr. Arjun Patel', prescribedDate: '2026-06-01', instructions: 'Take with food to reduce stomach upset' },
  { id: 'med2', name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', timing: 'Morning', startDate: '2026-06-14', active: true, prescribedBy: 'Dr. Ananya Sharma', prescribedDate: '2026-06-14', instructions: 'Take in the morning' },
  { id: 'med3', name: 'Cetirizine', dosage: '10mg', frequency: 'Once daily', timing: 'Night', startDate: '2026-08-27', endDate: '2026-09-10', active: true, prescribedBy: 'Dr. Priya Nair', prescribedDate: '2026-08-27' },
];

export const mockTimelineEvents: HealthTimelineEvent[] = [
  { id: 'tl1', type: 'consultation', title: 'Consultation with Dr. Ananya Sharma', subtitle: 'Cardiology - In-Person', date: fmt(today), time: '10:00 AM', relatedId: 'apt1', color: 'blue' },
  { id: 'tl2', type: 'document', title: 'Blood Test Report uploaded', subtitle: 'Lab Reports', date: 'Aug 28, 2026', relatedId: 'doc1', color: 'emerald' },
  { id: 'tl3', type: 'follow_up', title: 'Follow-up scheduled with Dr. Priya Nair', subtitle: 'Sep 10, 2026 at 10:30 AM', date: 'Aug 27, 2026', color: 'amber' },
  { id: 'tl4', type: 'prescription', title: 'Prescription received from Dr. Priya Nair', subtitle: 'Cetirizine 10mg for 2 weeks', date: 'Aug 27, 2026', color: 'purple' },
  { id: 'tl5', type: 'document', title: 'ECG Report uploaded', subtitle: 'Lab Reports', date: 'Aug 25, 2026', relatedId: 'doc2', color: 'emerald' },
  { id: 'tl6', type: 'consultation', title: 'Consultation with Dr. Ananya Sharma', subtitle: 'Cardiology - In-Person', date: 'Aug 23, 2026', relatedId: 'con2', color: 'blue' },
  { id: 'tl7', type: 'medication', title: 'Medication prescribed: Amlodipine 5mg', subtitle: 'Once daily, morning', date: 'Aug 23, 2026', color: 'rose' },
  { id: 'tl8', type: 'test_added', title: 'ECG and Lipid Profile tests requested', subtitle: 'By Dr. Ananya Sharma', date: 'Aug 23, 2026', color: 'blue' },
  { id: 'tl9', type: 'appointment_booked', title: 'Appointment booked with Dr. Rohan Mehta', subtitle: 'Orthopedics - Sep 2', date: 'Aug 22, 2026', color: 'teal' },
  { id: 'tl10', type: 'document', title: 'Annual Health Checkup uploaded', subtitle: 'Medical History', date: 'Jan 10, 2026', color: 'emerald' },
];

export const mockActivityFeed: ActivityFeedItem[] = [
  { id: 'af1', action: 'Appointment booked', detail: 'Dr. Ananya Sharma - Cardiology', date: fmt(today), time: '10:00 AM', type: 'appointment', clickable: true, link: '/patient/appointments/apt1' },
  { id: 'af2', action: 'Document shared', detail: 'Blood Test Report with Dr. Ananya Sharma', date: 'Aug 28', time: '10:30 AM', type: 'document', clickable: true, link: '/patient/documents' },
  { id: 'af3', action: 'Consultation completed', detail: 'Dr. Priya Nair - Dermatology', date: 'Aug 27', time: '10:30 AM', type: 'consultation', clickable: true, link: '/patient/consultations' },
  { id: 'af4', action: 'Follow-up scheduled', detail: 'Dr. Priya Nair - Sep 10', date: 'Aug 27', time: '11:00 AM', type: 'follow_up', clickable: true },
  { id: 'af5', action: 'Medication prescribed', detail: 'Cetirizine 10mg', date: 'Aug 27', time: '11:00 AM', type: 'medication', clickable: true },
];

export const mockMedicationReminders: MedicationReminder[] = [
  { id: 'mr1', medicationId: 'med2', medicationName: 'Amlodipine', dosage: '5mg', time: '08:00 AM', status: 'taken', date: fmt(today) },
  { id: 'mr2', medicationId: 'med1', medicationName: 'Metformin', dosage: '500mg', time: '09:00 AM', status: 'taken', date: fmt(today) },
  { id: 'mr3', medicationId: 'med1', medicationName: 'Metformin', dosage: '500mg', time: '02:00 PM', status: 'pending', date: fmt(today) },
  { id: 'mr4', medicationId: 'med3', medicationName: 'Cetirizine', dosage: '10mg', time: '09:00 PM', status: 'pending', date: fmt(today) },
];

export const SPECIALTY_MAP: Record<string, string[]> = {
  'Gastroenterology': ['stomach', 'digestion', 'bowel', 'gastric', 'acid', 'constipation', 'diarrhea', 'vomiting', 'nausea', 'bloating'],
  'Dermatology': ['skin', 'rash', 'acne', 'eczema', 'psoriasis', 'allergy', 'itching', 'hair', 'nail'],
  'Orthopedics': ['bone', 'joint', 'knee', 'back', 'spine', 'fracture', 'sprain', 'muscle', 'shoulder', 'hip'],
  'Cardiology': ['heart', 'chest', 'blood pressure', 'palpitation', 'bp', 'cardiac'],
  'Neurology': ['headache', 'migraine', 'seizure', 'dizziness', 'numbness', 'tingling', 'brain', 'nerve'],
  'General Medicine': ['fever', 'cold', 'cough', 'flu', 'infection', 'fatigue', 'general', 'checkup', 'check-up'],
  'Pediatrics': ['child', 'baby', 'infant', 'vaccination', 'growth', 'pediatric'],
};

export const URGENT_KEYWORDS = ['chest pain', 'difficulty breathing', 'severe bleeding', 'unconscious', 'stroke', 'heart attack', 'seizure', 'severe allergic reaction', 'anaphylaxis', 'severe burn', 'poisoning'];
