import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockPatients } from '../../data/mockData';
import { Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import { getTodayString } from '../../utils/dateUtils';
import {
  Video, VideoOff, Mic, MicOff, Phone, MessageSquare, FileText,
  ChevronLeft, Send, X, BookOpen, User, Activity, Pill, AlertTriangle, CheckCircle
} from 'lucide-react';

// Mock appointment lookup for doctor consultation
const DOCTOR_CONSULTATIONS: Record<string, {
  patientName: string; initials: string; age: number; condition: string;
  time: string; type: string; documents: string[];
  healthBriefing?: { reason: string; duration: string; severity: string; medications: string; allergies: string };
}> = {
  'doc-apt1': { patientName: 'Sarah Johnson', initials: 'SJ', age: 34, condition: 'Hypertension', time: '10:00 AM', type: 'In-Person', documents: ['Blood Test Report.pdf', 'ECG Report.pdf'], healthBriefing: { reason: 'Follow-up for blood pressure', duration: '2 weeks', severity: 'mild', medications: 'Amlodipine 5mg, Metformin 500mg', allergies: 'Penicillin, Shellfish' } },
  'doc-apt2': { patientName: 'Rahul Verma', initials: 'RV', age: 45, condition: 'Chest Pain', time: '11:00 AM', type: 'Video', documents: ['ECG Report.pdf'], healthBriefing: { reason: 'Chest pain for 3 days', duration: '3 days', severity: 'moderate', medications: 'Atorvastatin 20mg', allergies: 'Aspirin' } },
  'doc-apt3': { patientName: 'Priya Gupta', initials: 'PG', age: 52, condition: 'Diabetes Type 2', time: '02:00 PM', type: 'In-Person', documents: [], healthBriefing: { reason: 'Diabetes management review', duration: '3 months', severity: 'mild', medications: 'Metformin 1000mg', allergies: 'None' } },
};

export function DoctorConsultationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const consultation = id ? DOCTOR_CONSULTATIONS[id] : null;

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [patientInfoOpen, setPatientInfoOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ from: string; text: string }>>([
    { from: 'doctor', text: 'Hello! How are you feeling today?' },
    { from: 'patient', text: "I'm doing better, thank you doctor." },
  ]);
  const [endConfirm, setEndConfirm] = useState(false);
  const [completeConfirm, setCompleteConfirm] = useState(false);

  // Consultation notes state
  const [notes, setNotes] = useState({
    reason: consultation?.healthBriefing?.reason || '',
    observations: '',
    assessment: '',
    recommendations: '',
    followUpRequired: false,
    followUpDate: '',
    followUpInstructions: '',
    additionalNotes: '',
  });

  const patient = consultation ? mockPatients.find(p => p.initials === consultation.initials) : null;
  const patientName = consultation?.patientName || 'Patient';
  const patientInitials = consultation?.initials || 'P';

  const sendMessage = () => {
    if (!chatMsg.trim()) return;
    setChatMessages(prev => [...prev, { from: 'doctor', text: chatMsg }]);
    setChatMsg('');
  };

  const handleEnd = () => {
    addToast('Consultation ended');
    setEndConfirm(false);
    navigate('/doctor/dashboard');
  };

  const handleComplete = () => {
    // Validate follow-up date if required
    if (notes.followUpRequired && notes.followUpDate) {
      if (notes.followUpDate < getTodayString()) {
        addToast('Follow-up date cannot be in the past.', 'error');
        return;
      }
    }
    addToast('Consultation completed and notes saved');
    setCompleteConfirm(false);
    navigate('/doctor/consultations');
  };

  const handleSaveNotes = () => {
    addToast('Notes saved successfully');
  };

  if (!consultation) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)]">Consultation not found</h2>
      <p className="text-sm text-slate-500 mt-2">This consultation may not be active yet.</p>
      <button onClick={() => navigate('/doctor/consultations')} className="mt-4 text-blue-600 font-semibold hover:underline">Back to Consultations</button>
    </div>
  );

  return (
    <div className="animate-fade-in">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-3">
          <Badge variant="success">● Live</Badge>
          <span className="text-sm font-semibold text-slate-700 dark:text-[var(--text-primary)]">Consultation with {patientName}</span>
          <span className="text-xs text-slate-400">{consultation.time}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ height: 'calc(100vh - 160px)' }}>
        {/* Main video area */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="flex-1 bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center min-h-[300px]">
            <div className="text-center text-white/50">
              <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl font-bold text-blue-400">{patientInitials}</span>
              </div>
              <p className="text-sm">{patientName}</p>
              <p className="text-xs text-slate-400">{consultation.condition}</p>
            </div>
            <div className="absolute bottom-4 right-4 w-40 h-28 bg-slate-800 rounded-xl border-2 border-white/20 flex items-center justify-center">
              {camOn ? <span className="text-white/40 text-xs">Your Camera</span> : <VideoOff size={20} className="text-white/30" />}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 py-4 flex-wrap">
            <button onClick={() => setMicOn(!micOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${micOn ? 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600' : 'bg-red-500 text-white'}`}>
              {micOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <button onClick={() => setCamOn(!camOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${camOn ? 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600' : 'bg-red-500 text-white'}`}>
              {camOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>
            <button onClick={() => { setChatOpen(!chatOpen); setDocsOpen(false); setNotesOpen(false); setPatientInfoOpen(false); }} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${chatOpen ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              <MessageSquare size={20} />
            </button>
            <button onClick={() => { setDocsOpen(!docsOpen); setChatOpen(false); setNotesOpen(false); setPatientInfoOpen(false); }} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${docsOpen ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              <FileText size={20} />
            </button>
            <button onClick={() => { setPatientInfoOpen(!patientInfoOpen); setChatOpen(false); setDocsOpen(false); setNotesOpen(false); }} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${patientInfoOpen ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              <User size={20} />
            </button>
            <button onClick={() => { setNotesOpen(!notesOpen); setChatOpen(false); setDocsOpen(false); setPatientInfoOpen(false); }} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${notesOpen ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
              <BookOpen size={20} />
            </button>
            <button onClick={() => setEndConfirm(true)} className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-all shadow-lg shadow-red-500/25">
              <Phone size={20} className="rotate-[135deg]" />
            </button>
          </div>
        </div>

        {/* Side panels */}
        <div className="flex flex-col gap-4 overflow-hidden">
          {/* Patient Snapshot */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-xs">
                {patientInitials}
              </div>
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">{patientName}</div>
                <div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">Patient · {consultation.age} yrs · {consultation.condition}</div>
              </div>
            </div>
            {patient && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-2">
                  <div className="text-slate-500 dark:text-[var(--text-muted)]">Consultations</div>
                  <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">{patient.totalVisits}</div>
                </div>
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-2">
                  <div className="text-slate-500 dark:text-[var(--text-muted)]">Allergies</div>
                  <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">{patient.allergies.length > 0 ? patient.allergies.length : 'None'}</div>
                </div>
              </div>
            )}
          </div>

          {/* Patient Info Panel */}
          {patientInfoOpen && patient && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm overflow-hidden flex-1">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Patient Snapshot</span>
                <button onClick={() => setPatientInfoOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="p-4 space-y-3 overflow-y-auto">
                <div className="text-sm">
                  <div className="font-medium text-slate-700 dark:text-[var(--text-secondary)]">Conditions</div>
                  <div className="text-slate-500 dark:text-[var(--text-muted)]">{patient.conditions.join(', ')}</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-slate-700 dark:text-[var(--text-secondary)]">Allergies</div>
                  <div className="text-slate-500 dark:text-[var(--text-muted)]">{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None reported'}</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-slate-700 dark:text-[var(--text-secondary)]">Active Medications</div>
                  <div className="text-slate-500 dark:text-[var(--text-muted)]">
                    {patient.medications.filter(m => m.active).map(m => `${m.name} ${m.dosage}`).join(', ') || 'None'}
                  </div>
                </div>
                {consultation.healthBriefing && (
                  <>
                    <div className="border-t border-slate-100 dark:border-[var(--border-color)] pt-3">
                      <div className="text-xs font-bold text-slate-700 dark:text-[var(--text-secondary)] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Activity size={12} /> Health Briefing
                      </div>
                      <div className="text-sm space-y-1">
                        <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Reason:</span> {consultation.healthBriefing.reason}</div>
                        <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Duration:</span> {consultation.healthBriefing.duration}</div>
                        <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Severity:</span> <span className="capitalize">{consultation.healthBriefing.severity}</span></div>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-700 dark:text-[var(--text-secondary)] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Pill size={12} /> Medications
                      </div>
                      <div className="text-sm text-slate-500 dark:text-[var(--text-muted)]">{consultation.healthBriefing.medications}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-700 dark:text-[var(--text-secondary)] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <AlertTriangle size={12} /> Allergies
                      </div>
                      <div className="text-sm text-slate-500 dark:text-[var(--text-muted)]">{consultation.healthBriefing.allergies}</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Chat */}
          {chatOpen && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Chat</span>
                <button onClick={() => setChatOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`max-w-[80%] ${msg.from === 'doctor' ? 'ml-auto' : ''}`}>
                    <div className={`px-3 py-2 rounded-xl text-sm ${
                      msg.from === 'doctor' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-sm'
                    }`}>{msg.text}</div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-slate-100 dark:border-[var(--border-color)] flex gap-2">
                <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400" placeholder="Type a message..." />
                <button onClick={sendMessage} className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"><Send size={16} /></button>
              </div>
            </div>
          )}

          {/* Documents Panel */}
          {docsOpen && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Patient Documents</span>
                <button onClick={() => setDocsOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="p-3 space-y-2">
                {consultation.documents.length > 0 ? consultation.documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 dark:border-[var(--border-color)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors">
                    <FileText size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700 dark:text-[var(--text-secondary)]">{doc}</span>
                  </div>
                )) : <p className="text-xs text-slate-400 text-center py-4">No documents shared</p>}
              </div>
            </div>
          )}

          {/* Consultation Notes */}
          {notesOpen && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Consultation Notes</span>
                <button onClick={() => setNotesOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase tracking-wider">Reason</label>
                  <input value={notes.reason} onChange={e => setNotes({ ...notes, reason: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase tracking-wider">Observations</label>
                  <textarea value={notes.observations} onChange={e => setNotes({ ...notes, observations: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400 resize-none h-16" placeholder="Clinical observations..." />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase tracking-wider">Assessment</label>
                  <textarea value={notes.assessment} onChange={e => setNotes({ ...notes, assessment: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400 resize-none h-16" placeholder="Diagnosis / assessment..." />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase tracking-wider">Recommendations</label>
                  <textarea value={notes.recommendations} onChange={e => setNotes({ ...notes, recommendations: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400 resize-none h-16" placeholder="Treatment plan..." />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={notes.followUpRequired} onChange={e => setNotes({ ...notes, followUpRequired: e.target.checked })} className="rounded" />
                  <label className="text-sm text-slate-700 dark:text-[var(--text-secondary)]">Schedule follow-up</label>
                </div>
                {notes.followUpRequired && (
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" value={notes.followUpDate} min={getTodayString()} onChange={e => setNotes({ ...notes, followUpDate: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400" />
                    <input value={notes.followUpInstructions} onChange={e => setNotes({ ...notes, followUpInstructions: e.target.value })} className="px-3 py-2 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400" placeholder="Instructions..." />
                  </div>
                )}
              </div>
              <div className="p-3 border-t border-slate-100 dark:border-[var(--border-color)] flex gap-2">
                <button onClick={handleSaveNotes} className="flex-1 py-2 rounded-lg text-sm font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">Save Notes</button>
                <button onClick={() => setCompleteConfirm(true)} className="flex-1 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5">
                  <CheckCircle size={14} /> Complete
                </button>
              </div>
            </div>
          )}

          {/* Default state - show compact info */}
          {!chatOpen && !docsOpen && !notesOpen && !patientInfoOpen && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-4">
              <p className="text-xs text-slate-400 dark:text-[var(--text-muted)] text-center">Use the buttons below to access chat, documents, patient info, or notes.</p>
            </div>
          )}
        </div>
      </div>

      {/* End confirmation */}
      <Modal open={endConfirm} onClose={() => setEndConfirm(false)} title="End Consultation">
        <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] mb-5">Are you sure you want to end this consultation?</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setEndConfirm(false)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">Continue</button>
          <button onClick={handleEnd} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">End Consultation</button>
        </div>
      </Modal>

      {/* Complete confirmation */}
      <Modal open={completeConfirm} onClose={() => setCompleteConfirm(false)} title="Complete Consultation">
        <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] mb-5">Save notes and mark this consultation as completed?</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setCompleteConfirm(false)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={handleComplete} className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center gap-1.5">
            <CheckCircle size={14} /> Complete Consultation
          </button>
        </div>
      </Modal>
    </div>
  );
}
