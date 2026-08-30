import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Calendar, Clock, Video, FileText, ChevronRight, ArrowRight, Stethoscope } from 'lucide-react';

const TABS = ['Today', 'Upcoming', 'Completed', 'Cancelled'] as const;

// Mock doctor-specific appointments (since we don't have a real backend)
const DOCTOR_APPOINTMENTS = [
  { id: 'doc-apt1', patientName: 'Sarah Johnson', initials: 'SJ', condition: 'Hypertension - Follow-up', date: 'Today', time: '10:00 AM', type: 'In-Person', status: 'completed', fee: 400, notes: 'BP at 130/85, slightly improved. Continue current medication.', followUp: '2 weeks', documents: ['Blood Test Report.pdf', 'ECG Report.pdf'], healthBriefing: { reason: 'Follow-up for blood pressure', duration: '2 weeks', severity: 'mild', currentMedicines: 'Amlodipine 5mg', allergies: 'Penicillin' } },
  { id: 'doc-apt2', patientName: 'Rahul Verma', initials: 'RV', condition: 'Chest Pain', date: 'Today', time: '11:00 AM', type: 'Video', status: 'upcoming', fee: 400, healthBriefing: { reason: 'Chest pain for 3 days', duration: '3 days', severity: 'moderate', currentMedicines: 'Atorvastatin 20mg', allergies: 'Aspirin' } },
  { id: 'doc-apt3', patientName: 'Priya Gupta', initials: 'PG', condition: 'Diabetes Type 2', date: 'Today', time: '02:00 PM', type: 'In-Person', status: 'upcoming', fee: 400, healthBriefing: { reason: 'Diabetes management review', duration: '3 months', severity: 'mild', currentMedicines: 'Metformin 1000mg', allergies: 'None' } },
  { id: 'doc-apt4', patientName: 'Amit Sharma', initials: 'AS', condition: 'Annual Checkup', date: 'Tomorrow', time: '09:30 AM', type: 'Video', status: 'upcoming', fee: 300 },
  { id: 'doc-apt5', patientName: 'Neha Kapoor', initials: 'NK', condition: 'Chronic Headache', date: 'Tomorrow', time: '11:00 AM', type: 'In-Person', status: 'upcoming', fee: 450 },
  { id: 'doc-apt6', patientName: 'Sarah Johnson', initials: 'SJ', condition: 'Hypertension - Initial', date: 'Aug 23, 2026', time: '03:00 PM', type: 'In-Person', status: 'completed', fee: 400, notes: 'Initial consultation for hypertension. BP 140/92. Started Amlodipine 5mg.', followUp: '2 weeks' },
  { id: 'doc-apt7', patientName: 'Rahul Verma', initials: 'RV', condition: 'Chest Pain - Follow-up', date: 'Aug 20, 2026', time: '11:00 AM', type: 'Video', status: 'completed', fee: 400, notes: 'ECG normal. Recommended stress test.', followUp: '1 month' },
];

export function DoctorConsultationsPage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Today');
  const [selected, setSelected] = useState<typeof DOCTOR_APPOINTMENTS[0] | null>(null);
  const navigate = useNavigate();

  const filterMap: Record<string, string[]> = {
    Today: ['today', 'completed'],
    Upcoming: ['upcoming'],
    Completed: ['completed'],
    Cancelled: ['cancelled'],
  };

  // For "Today" show today's completed + upcoming; for others filter by status
  const filtered = DOCTOR_APPOINTMENTS.filter(a => {
    if (activeTab === 'Today') return a.date === 'Today' || a.date.includes('Today');
    return filterMap[activeTab]?.includes(a.status);
  });

  const badgeColor = (s: string) => {
    const m: Record<string, string> = { upcoming: 'blue', today: 'purple', completed: 'success', cancelled: 'error' };
    return m[s] || 'neutral';
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Consultations"
        subtitle={`${DOCTOR_APPOINTMENTS.length} total consultations`}
      />

      {/* Tabs */}
      <div className="flex gap-1 border-b-2 border-slate-100 dark:border-[var(--border-color)] mb-6 overflow-x-auto">
        {TABS.map(tab => {
          const count = DOCTOR_APPOINTMENTS.filter(a => {
            if (tab === 'Today') return a.date === 'Today';
            return filterMap[tab]?.includes(a.status);
          }).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium border-b-2 -mb-[2px] transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'text-blue-600 border-blue-500 font-semibold'
                  : 'text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Consultation Cards */}
      <div className="flex flex-col gap-3">
        {filtered.map(apt => (
          <div
            key={apt.id}
            className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-200 cursor-pointer group"
            onClick={() => setSelected(apt)}
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                {apt.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.patientName}</span>
                  <Badge variant={badgeColor(apt.status) as any}>{apt.status}</Badge>
                  {apt.type === 'Video' && <Badge variant="purple">Video</Badge>}
                </div>
                <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] font-medium mb-2">{apt.condition}</div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[var(--text-muted)] flex-wrap">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {apt.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {apt.time}</span>
                  <span className="font-bold text-slate-900 dark:text-[var(--text-primary)]">₹{apt.fee}</span>
                </div>
                {apt.healthBriefing && (
                  <div className="mt-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg px-3 py-2 text-xs text-blue-700 dark:text-blue-400">
                    <strong>Briefing:</strong> {apt.healthBriefing.reason}
                  </div>
                )}
                {apt.notes && <p className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-2 line-clamp-2">{apt.notes}</p>}
                {apt.followUp && (
                  <div className="mt-2">
                    <Badge variant="warning">Follow-up: {apt.followUp}</Badge>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {apt.status === 'upcoming' && apt.date === 'Today' && apt.type === 'Video' && (
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/doctor/consultation/${apt.id}`); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                  >
                    Start
                  </button>
                )}
                <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-400 transition-colors" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">💬</div>
          <h3 className="text-base font-semibold text-slate-700 dark:text-[var(--text-primary)] mb-1">No {activeTab.toLowerCase()} consultations</h3>
          <p className="text-sm text-slate-500 dark:text-[var(--text-muted)]">
            {activeTab === 'Today' ? 'No consultations scheduled for today.' : `No ${activeTab.toLowerCase()} consultations.`}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Consultation Details" maxWidth="max-w-2xl">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-sm">
                {selected.initials}
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">{selected.patientName}</div>
                <div className="text-sm text-slate-500 dark:text-[var(--text-muted)]">{selected.condition}</div>
              </div>
              <Badge variant={badgeColor(selected.status) as any} className="ml-auto">{selected.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-xl p-4 text-sm">
              <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Date:</span> <span className="font-medium text-slate-900 dark:text-[var(--text-primary)]">{selected.date}</span></div>
              <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Time:</span> <span className="font-medium text-slate-900 dark:text-[var(--text-primary)]">{selected.time}</span></div>
              <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Type:</span> <span className="font-medium text-slate-900 dark:text-[var(--text-primary)]">{selected.type}</span></div>
              <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Fee:</span> <span className="font-medium text-slate-900 dark:text-[var(--text-primary)]">₹{selected.fee}</span></div>
            </div>

            {/* Health Briefing */}
            {selected.healthBriefing && (
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)] mb-2 flex items-center gap-2">
                  <Stethoscope size={14} className="text-blue-600" /> Health Briefing
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Reason:</span> <span className="font-medium">{selected.healthBriefing.reason}</span></div>
                  <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Duration:</span> <span className="font-medium">{selected.healthBriefing.duration}</span></div>
                  <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Severity:</span> <span className="font-medium capitalize">{selected.healthBriefing.severity}</span></div>
                  <div><span className="text-slate-500 dark:text-[var(--text-muted)]">Medications:</span> <span className="font-medium">{selected.healthBriefing.currentMedicines}</span></div>
                </div>
              </div>
            )}

            {/* Documents */}
            {selected.documents && selected.documents.length > 0 && (
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)] mb-2">Documents</h4>
                <div className="space-y-2">
                  {selected.documents.map((doc, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-[var(--border-color)]">
                      <FileText size={16} className="text-blue-500" />
                      <span className="text-sm font-medium text-slate-700 dark:text-[var(--text-secondary)]">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {selected.notes && (
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)] mb-2">Consultation Notes</h4>
                <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-xl p-4">{selected.notes}</p>
              </div>
            )}

            {/* Follow-up */}
            {selected.followUp && (
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)] mb-2">Follow-up</h4>
                <Badge variant="warning">Follow-up in {selected.followUp}</Badge>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              {selected.status === 'upcoming' && selected.date === 'Today' && (
                <button
                  onClick={() => { setSelected(null); navigate(`/doctor/consultation/${selected.id}`); }}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  Start Consultation <ArrowRight size={16} />
                </button>
              )}
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
