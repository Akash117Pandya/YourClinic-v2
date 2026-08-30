import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { validateAppointmentSlot, validateReschedule } from '../utils/dateUtils';
import type {
  Appointment, MedicalDocument, Consultation, Notification, HealthBriefing,
  HealthTimelineEvent, Medication, MedicationReminder, FamilyMember, ActivityFeedItem,
  FollowUp, PostConsultationData, DocumentShare, WaitingRoomState, DataMode, AppLanguage,
  ConsultationNote, ReadinessCheck,
} from '../types';
import {
  mockAppointments, mockDocuments, mockConsultations, mockNotifications,
  mockTimelineEvents, mockMedications, mockMedicationReminders, mockFamilyMembers,
  mockActivityFeed, doctorNotifications,
} from '../data/mockData';
import { useAuth } from './AuthContext';

interface AppState {
  appointments: Appointment[];
  documents: MedicalDocument[];
  consultations: Consultation[];
  notifications: Notification[];
  timeline: HealthTimelineEvent[];
  medications: Medication[];
  medicationReminders: MedicationReminder[];
  familyMembers: FamilyMember[];
  activityFeed: ActivityFeedItem[];
  selectedFamilyMemberId: string | null;
  dataMode: DataMode;
  language: AppLanguage;

  // Appointment actions
  addAppointment: (apt: Appointment) => void;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, time: string) => void;
  markMissed: (id: string) => void;

  // Briefing
  updateBriefing: (appointmentId: string, briefing: HealthBriefing) => void;

  // Preparation
  updatePrepChecklist: (appointmentId: string, key: string, value: boolean) => void;

  // Waiting room
  updateWaitingRoom: (appointmentId: string, state: WaitingRoomState) => void;
  setDoctorRunningLate: (appointmentId: string, minutes: number, estimatedTime: string) => void;

  // Documents
  shareDocument: (docId: string, share: DocumentShare) => void;
  revokeDocumentShare: (docId: string, doctorId: string) => void;
  addDocumentAccess: (docId: string, access: { doctorId: string; doctorName: string; viewedDate: string; viewedTime: string }) => void;
  deleteDocument: (id: string) => void;

  // Consultation
  addConsultation: (con: Consultation) => void;
  saveConsultationNotes: (consultationId: string, notes: ConsultationNote) => void;

  // Follow-up
  scheduleFollowUp: (appointmentId: string, followUp: FollowUp) => void;

  // Medications
  updateMedicationReminder: (reminderId: string, status: 'taken' | 'skipped' | 'snoozed') => void;

  // Timeline
  addTimelineEvent: (event: HealthTimelineEvent) => void;

  // Family
  selectFamilyMember: (id: string | null) => void;
  addFamilyMember: (member: FamilyMember) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Settings
  setDataMode: (mode: DataMode) => void;
  setLanguage: (lang: AppLanguage) => void;

  // Post-consultation
  updatePostConsultation: (appointmentId: string, data: PostConsultationData) => void;

  // Activity feed
  addActivityFeedItem: (item: ActivityFeedItem) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const isDoctor = user?.role === 'doctor';

  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [documents, setDocuments] = useState<MedicalDocument[]>(mockDocuments);
  const [consultations, setConsultations] = useState<Consultation[]>(mockConsultations);
  const [notifications, setNotifications] = useState<Notification[]>(
    isDoctor ? doctorNotifications : mockNotifications
  );
  const [timeline, setTimeline] = useState<HealthTimelineEvent[]>(mockTimelineEvents);
  const [medications] = useState<Medication[]>(mockMedications);
  const [medicationReminders, setMedicationReminders] = useState<MedicationReminder[]>(mockMedicationReminders);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(mockFamilyMembers);
  const [activityFeed, setActivityFeed] = useState<ActivityFeedItem[]>(mockActivityFeed);
  const [selectedFamilyMemberId, setSelectedFamilyMemberId] = useState<string | null>(null);
  const [dataMode, setDataModeState] = useState<DataMode>(
    (localStorage.getItem('yc-data-mode') as DataMode) || 'standard'
  );
  const [language, setLanguageState] = useState<AppLanguage>(
    (localStorage.getItem('yc-language') as AppLanguage) || 'en'
  );

  const addAppointment = useCallback((apt: Appointment) => {
    // Validate date before allowing creation
    const validation = validateAppointmentSlot(apt.date, apt.time);
    if (!validation.valid) {
      console.warn('Appointment rejected:', validation.error);
      return;
    }
    setAppointments(prev => [apt, ...prev]);
    addTimelineEvent({
      id: `tl-${Date.now()}`, type: 'appointment_booked',
      title: `Appointment booked with ${apt.doctorName}`,
      subtitle: `${apt.doctorSpecialty} - ${apt.type}`, date: apt.date, time: apt.time,
      relatedId: apt.id, color: 'teal',
    });
  }, []);

  const cancelAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' as const } : a));
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      addTimelineEvent({
        id: `tl-${Date.now()}`, type: 'appointment_cancelled',
        title: `Appointment cancelled with ${apt.doctorName}`,
        subtitle: `${apt.date} at ${apt.time}`, date: new Date().toISOString().split('T')[0], color: 'red',
      });
    }
  }, [appointments]);

  const rescheduleAppointment = useCallback((id: string, date: string, time: string) => {
    const validation = validateReschedule(date, time);
    if (!validation.valid) {
      console.warn('Reschedule rejected:', validation.error);
      return;
    }
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, date, time, status: 'upcoming' as const, rescheduledFrom: `${a.date} ${a.time}` } : a));
    addTimelineEvent({
      id: `tl-${Date.now()}`, type: 'appointment_booked',
      title: `Appointment rescheduled`,
      subtitle: `New date: ${date} at ${time}`, date: new Date().toISOString().split('T')[0], time,
      relatedId: id, color: 'teal',
    });
  }, []);

  const markMissed = useCallback((id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'missed' as const } : a));
  }, []);

  const updateBriefing = useCallback((appointmentId: string, briefing: HealthBriefing) => {
    setAppointments(prev => prev.map(a =>
      a.id === appointmentId
        ? { ...a, healthBriefing: briefing, briefingStatus: 'completed' as const }
        : a
    ));
  }, []);

  const updatePrepChecklist = useCallback((appointmentId: string, key: string, value: boolean) => {
    setAppointments(prev => prev.map(a =>
      a.id === appointmentId && a.preparationChecklist
        ? { ...a, preparationChecklist: { ...a.preparationChecklist, [key]: value } }
        : a
    ));
  }, []);

  const updateWaitingRoom = useCallback((appointmentId: string, state: WaitingRoomState) => {
    setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, waitingRoom: state } : a));
  }, []);

  const setDoctorRunningLate = useCallback((appointmentId: string, minutes: number, estimatedTime: string) => {
    setAppointments(prev => prev.map(a =>
      a.id === appointmentId ? { ...a, doctorRunningLate: { minutes, estimatedTime } } : a
    ));
    addNotification({
      id: `n-${Date.now()}`, text: `Your doctor is running approximately ${minutes} minutes late. Updated start: ${estimatedTime}`,
      time: 'Just now', read: false, type: 'appointment',
    });
  }, []);

  const shareDocument = useCallback((docId: string, share: DocumentShare) => {
    setDocuments(prev => prev.map(d =>
      d.id === docId ? { ...d, sharedWith: [...(d.sharedWith || []), share] } : d
    ));
  }, []);

  const revokeDocumentShare = useCallback((docId: string, doctorId: string) => {
    setDocuments(prev => prev.map(d =>
      d.id === docId
        ? { ...d, sharedWith: (d.sharedWith || []).map(s => s.doctorId === doctorId ? { ...s, revoked: true } : s) }
        : d
    ));
  }, []);

  const addDocumentAccess = useCallback((docId: string, access: { doctorId: string; doctorName: string; viewedDate: string; viewedTime: string }) => {
    setDocuments(prev => prev.map(d =>
      d.id === docId ? { ...d, accessHistory: [...(d.accessHistory || []), access] } : d
    ));
  }, []);

  const deleteDocument = useCallback((id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  }, []);

  const addConsultation = useCallback((con: Consultation) => {
    setConsultations(prev => [con, ...prev]);
  }, []);

  const saveConsultationNotes = useCallback((consultationId: string, notes: ConsultationNote) => {
    setConsultations(prev => prev.map(c => c.id === consultationId ? { ...c, notes: notes.observations + ' ' + notes.recommendations } : c));
  }, []);

  const scheduleFollowUp = useCallback((appointmentId: string, followUp: FollowUp) => {
    // Validate follow-up date is not in the past
    if (followUp.date) {
      const validation = validateAppointmentSlot(followUp.date, followUp.time || '09:00 AM');
      if (!validation.valid) {
        console.warn('Follow-up rejected:', validation.error);
        return;
      }
    }
    setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, followUp } : a));
    if (followUp.date) {
      addTimelineEvent({
        id: `tl-${Date.now()}`, type: 'follow_up',
        title: `Follow-up scheduled`, subtitle: `${followUp.date} at ${followUp.time || 'TBD'}`,
        date: new Date().toISOString().split('T')[0], color: 'amber',
      });
    }
  }, []);

  const updateMedicationReminder = useCallback((reminderId: string, status: 'taken' | 'skipped' | 'snoozed') => {
    setMedicationReminders(prev => prev.map(r => r.id === reminderId ? { ...r, status } : r));
  }, []);

  const addTimelineEvent = useCallback((event: HealthTimelineEvent) => {
    setTimeline(prev => [event, ...prev]);
  }, []);

  const selectFamilyMember = useCallback((id: string | null) => {
    setSelectedFamilyMemberId(id);
  }, []);

  const addFamilyMember = useCallback((member: FamilyMember) => {
    setFamilyMembers(prev => [...prev, member]);
  }, []);

  const addNotification = useCallback((n: Notification) => {
    setNotifications(prev => [n, ...prev]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const setDataMode = useCallback((mode: DataMode) => {
    setDataModeState(mode);
    localStorage.setItem('yc-data-mode', mode);
  }, []);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
    localStorage.setItem('yc-language', lang);
  }, []);

  const updatePostConsultation = useCallback((appointmentId: string, data: PostConsultationData) => {
    setAppointments(prev => prev.map(a =>
      a.id === appointmentId ? { ...a, postConsultation: data, status: 'completed' as const } : a
    ));
  }, []);

  const addActivityFeedItem = useCallback((item: ActivityFeedItem) => {
    setActivityFeed(prev => [item, ...prev]);
  }, []);

  return (
    <AppContext.Provider value={{
      appointments, documents, consultations, notifications, timeline,
      medications, medicationReminders, familyMembers, activityFeed,
      selectedFamilyMemberId, dataMode, language,
      addAppointment, cancelAppointment, rescheduleAppointment, markMissed,
      updateBriefing, updatePrepChecklist, updateWaitingRoom, setDoctorRunningLate,
      shareDocument, revokeDocumentShare, addDocumentAccess, deleteDocument,
      addConsultation, saveConsultationNotes, scheduleFollowUp,
      updateMedicationReminder, addTimelineEvent,
      selectFamilyMember, addFamilyMember,
      markNotificationRead, markAllNotificationsRead,
      setDataMode, setLanguage, updatePostConsultation, addActivityFeedItem,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
