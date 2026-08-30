import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { mockDoctors } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Modal } from '../../components/ui/Modal';
import {
  Calendar, Clock, Video, MapPin, ArrowLeft, FileText, MessageSquare,
  CheckCircle, AlertCircle, Pill, FlaskConical, ClipboardList, ChevronRight,
  Stethoscope, ShieldCheck
} from 'lucide-react';
import { useState } from 'react';

export function ConsultationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appointments, documents } = useApp();
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);

  const apt = appointments.find(a => a.id === id);
  if (!apt) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)]">Consultation not found</h2>
      <button onClick={() => navigate('/patient/consultations')} className="mt-4 text-blue-600 font-semibold hover:underline">
        Back to Consultations
      </button>
    </div>
  );

  const doctor = mockDoctors.find(d => d.id === apt.doctorId);
  const isCompleted = apt.status === 'completed';
  const isToday = apt.status === 'today';
  const isUpcoming = apt.status === 'upcoming';

  // Find related documents
  const relatedDocs = apt.documents
    ? documents.filter(d => apt.documents.includes(d.name))
    : [];

  // Timeline events
  const timelineEvents = [
    { label: 'Appointment booked', done: true, time: apt.date },
    { label: 'Health briefing completed', done: apt.briefingStatus === 'completed', time: apt.healthBriefing?.completedAt },
    { label: 'Documents shared', done: relatedDocs.length > 0, time: relatedDocs[0]?.date },
    { label: 'Consultation completed', done: isCompleted, time: isCompleted ? apt.date : undefined },
    { label: 'Follow-up scheduled', done: !!apt.followUp?.required, time: apt.followUp?.date },
  ];

  const badgeColor = (s: string) => {
    const m: Record<string, string> = { upcoming: 'blue', today: 'purple', completed: 'success', cancelled: 'error', missed: 'warning' };
    return m[s] || 'neutral';
  };

  return (
    <div className="animate-fade-in max-w-5xl">
      <button onClick={() => navigate('/patient/consultations')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-5 font-medium">
        <ArrowLeft size={16} /> Back to Consultations
      </button>

      {/* Doctor Header */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm overflow-hidden mb-5">
        <div className="h-24 bg-gradient-to-r from-blue-600 to-purple-700 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
        </div>
        <div className="px-6 pb-5 -mt-10 relative">
          <div className="flex items-end gap-4 flex-wrap">
            <DoctorImage src={doctor?.profileImage} initials={apt.doctorInitials} name={apt.doctorName} size="xl" className="border-4 border-white dark:border-[var(--bg-secondary)] shadow-lg" />
            <div className="pb-1 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)]">{apt.doctorName}</h1>
                {doctor?.verified && <span className="text-[0.65rem] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1"><ShieldCheck size={12} /> Verified</span>}
              </div>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">{apt.doctorSpecialty}</p>
              <div className="flex items-center gap-4 mt-1 text-xs text-slate-500 dark:text-[var(--text-muted)]">
                {doctor && <span>{doctor.experience} years experience</span>}
                {doctor && <span>{doctor.qualification}</span>}
              </div>
            </div>
            <Badge variant={badgeColor(apt.status) as any}>{apt.status}</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Appointment Details */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" /> Appointment Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center"><Calendar size={18} className="text-blue-600" /></div>
                <div><div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">Date</div><div className="font-semibold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.date}</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center"><Clock size={18} className="text-purple-600" /></div>
                <div><div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">Time</div><div className="font-semibold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.time}</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                  {apt.type === 'Video' ? <Video size={18} className="text-emerald-600" /> : <MapPin size={18} className="text-emerald-600" />}
                </div>
                <div><div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">Type</div><div className="font-semibold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.type} Consultation</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center"><span className="text-amber-600 font-bold text-sm">₹</span></div>
                <div><div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">Fee</div><div className="font-semibold text-sm text-slate-900 dark:text-[var(--text-primary)]">₹{apt.fee}</div></div>
              </div>
            </div>
          </div>

          {/* Health Briefing */}
          {apt.healthBriefing && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
                <Stethoscope size={16} className="text-blue-600" /> Health Briefing
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Reason</div>
                  <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.reason}</div>
                </div>
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Duration</div>
                  <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.duration}</div>
                </div>
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Severity</div>
                  <div className="font-medium text-slate-800 dark:text-[var(--text-primary)] capitalize">{apt.healthBriefing.severity || 'Not specified'}</div>
                </div>
                <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Previous</div>
                  <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.hasHappenedBefore ? 'Yes' : 'No'}</div>
                </div>
                {apt.healthBriefing.currentMedicines && (
                  <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3 col-span-2">
                    <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Current Medications</div>
                    <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.currentMedicines}</div>
                  </div>
                )}
                {apt.healthBriefing.allergies && (
                  <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3 col-span-2">
                    <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Allergies</div>
                    <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.allergies}</div>
                  </div>
                )}
                {apt.healthBriefing.additionalNotes && (
                  <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3 col-span-2">
                    <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Additional Notes</div>
                    <div className="font-medium text-slate-800 dark:text-[var(--text-primary)]">{apt.healthBriefing.additionalNotes}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Medical Documents */}
          {relatedDocs.length > 0 && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
                <FileText size={16} className="text-blue-600" /> Medical Documents
              </h3>
              <div className="space-y-2">
                {relatedDocs.map(doc => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-[var(--border-color)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors group"
                    onClick={() => setPreviewDoc(doc.name)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                      <FileText size={16} className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-slate-700 dark:text-[var(--text-primary)]">{doc.name}</div>
                      <div className="text-xs text-slate-400 dark:text-[var(--text-muted)]">{doc.category} · {doc.size}</div>
                    </div>
                    <button className="px-3 py-1 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">View</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Consultation Notes / Post-Consultation */}
          {isCompleted && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
                <ClipboardList size={16} className="text-blue-600" /> Post-Consultation Summary
              </h3>
              {apt.notes && (
                <div className="mb-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Doctor's Notes</div>
                  <p className="text-sm text-slate-700 dark:text-[var(--text-secondary)] leading-relaxed bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-xl p-4">{apt.notes}</p>
                </div>
              )}
              {apt.postConsultation?.prescription && apt.postConsultation.prescription.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-2">Prescription</div>
                  <div className="space-y-1">
                    {apt.postConsultation.prescription.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-[var(--text-secondary)]">
                        <Pill size={14} className="text-emerald-500 flex-shrink-0" /> {p}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {apt.postConsultation?.testsRequested && apt.postConsultation.testsRequested.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-2">Tests Requested</div>
                  <div className="space-y-1">
                    {apt.postConsultation.testsRequested.map((t, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-[var(--text-secondary)]">
                        <FlaskConical size={14} className="text-blue-500 flex-shrink-0" /> {t}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Follow-up */}
          {apt.followUp?.required && apt.followUp.date && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
                <Calendar size={16} className="text-amber-500" /> Follow-up
              </h3>
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-amber-600" />
                  <div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.followUp.date}</div>
                    {apt.followUp.time && <div className="text-xs text-slate-500 dark:text-[var(--text-muted)]">{apt.followUp.time}</div>}
                    {apt.followUp.instructions && <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-1">{apt.followUp.instructions}</div>}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Consultation Timeline */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-4">Timeline</h3>
            <div className="space-y-0">
              {timelineEvents.map((evt, i) => (
                <div key={i} className="flex gap-3 pb-4 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      evt.done ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-slate-100 dark:bg-[var(--bg-tertiary)]'
                    }`}>
                      {evt.done ? <CheckCircle size={14} className="text-emerald-500" /> : <AlertCircle size={14} className="text-slate-400" />}
                    </div>
                    {i < timelineEvents.length - 1 && (
                      <div className={`w-0.5 flex-1 mt-1 ${evt.done ? 'bg-emerald-200 dark:bg-emerald-800' : 'bg-slate-200 dark:bg-slate-700'}`} />
                    )}
                  </div>
                  <div className="pb-1">
                    <div className={`text-sm font-medium ${evt.done ? 'text-slate-800 dark:text-[var(--text-primary)]' : 'text-slate-400 dark:text-[var(--text-muted)]'}`}>
                      {evt.label}
                    </div>
                    {evt.time && <div className="text-xs text-slate-400 dark:text-[var(--text-muted)]">{evt.time}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)]">Actions</h3>
            <button
              onClick={() => navigate(`/patient/appointments/${apt.id}`)}
              className="w-full py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors flex items-center justify-center gap-2"
            >
              <Calendar size={16} /> View Appointment
            </button>
            {doctor && (
              <button
                onClick={() => navigate(`/patient/doctors/${doctor.id}`)}
                className="w-full py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors flex items-center justify-center gap-2"
              >
                <Stethoscope size={16} /> View Doctor Profile
              </button>
            )}
            {isToday && apt.type === 'Video' && (
              <button
                onClick={() => navigate(`/patient/waiting/${apt.id}`)}
                className="w-full py-3 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Video size={16} /> Join Consultation
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      <Modal open={!!previewDoc} onClose={() => setPreviewDoc(null)} title="Document Preview" maxWidth="max-w-2xl">
        {previewDoc && (
          <div className="text-center py-10">
            <FileText size={48} className="text-blue-400 mx-auto mb-4" />
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-2">{previewDoc}</h3>
            <p className="text-sm text-slate-500 dark:text-[var(--text-muted)]">Document preview is available in the full application.</p>
            <div className="flex gap-3 justify-center mt-5">
              <button onClick={() => setPreviewDoc(null)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">Close</button>
              <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5">
                <FileText size={14} /> Download
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
