import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockPatients } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { Avatar, Badge, VerifiedBadge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Search, ChevronRight, FileText, Calendar, Clock, Phone, Mail, Heart, AlertTriangle, BookOpen } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export function DoctorPatientsPage() {
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [consultNotes, setConsultNotes] = useState('');

  const filtered = mockPatients.filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.conditions.some(c => c.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Patients" subtitle={`${mockPatients.length} patients under your care`} />

      <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border-[1.5px] border-slate-200 bg-white mb-5 focus-within:border-blue-400 transition-all">
        <Search size={18} className="text-slate-400" />
        <input type="text" placeholder="Search patients..." className="bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400 w-full" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Patient</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Age</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Condition</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Last Visit</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => setSelectedPatient(p)}>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar initials={p.initials} size="sm" color="teal" />
                    <span className="font-semibold text-sm text-slate-800">{p.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{p.age}</td>
                <td className="px-5 py-3.5"><Badge variant="blue">{p.conditions[0]}</Badge></td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{p.lastVisit}</td>
                <td className="px-5 py-3.5">
                  <button className="text-blue-600 text-xs font-semibold hover:underline flex items-center gap-1">View Profile <ChevronRight size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Patient Profile Modal */}
      <Modal open={!!selectedPatient} onClose={() => setSelectedPatient(null)} title="Patient Profile" maxWidth="max-w-3xl">
        {selectedPatient && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-4">
              <Avatar initials={selectedPatient.initials} size="lg" color="teal" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedPatient.name}</h3>
                <p className="text-sm text-slate-500">{selectedPatient.age} years · {selectedPatient.gender} · {selectedPatient.bloodType}</p>
                <div className="flex gap-1.5 mt-1">
                  {selectedPatient.conditions.map(c => <Badge key={c} variant="warning">{c}</Badge>)}
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-lg font-extrabold text-blue-600">{selectedPatient.vitals.bp}</div>
                <div className="text-[0.65rem] text-slate-500">Blood Pressure</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-lg font-extrabold text-red-500">{selectedPatient.vitals.hr} bpm</div>
                <div className="text-[0.65rem] text-slate-500">Heart Rate</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-lg font-extrabold text-amber-500">{selectedPatient.vitals.temp}</div>
                <div className="text-[0.65rem] text-slate-500">Temperature</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 text-center">
                <div className="text-lg font-extrabold text-emerald-600">{selectedPatient.vitals.weight}</div>
                <div className="text-[0.65rem] text-slate-500">Weight</div>
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> <span className="text-slate-600">{selectedPatient.phone}</span></div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-slate-400" /> <span className="text-slate-600">{selectedPatient.email}</span></div>
            </div>

            {/* Medical */}
            <div>
              <h4 className="font-bold text-sm text-slate-900 mb-2">Medical Information</h4>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-slate-500">Conditions:</span>
                  <div className="flex gap-1.5 mt-1">{selectedPatient.conditions.map(c => <Badge key={c} variant="warning">{c}</Badge>)}</div>
                </div>
                {selectedPatient.allergies.length > 0 && (
                  <div>
                    <span className="text-xs text-slate-500">Allergies:</span>
                    <div className="flex gap-1.5 mt-1">{selectedPatient.allergies.map(a => <Badge key={a} variant="error">{a}</Badge>)}</div>
                  </div>
                )}
                {selectedPatient.medications.length > 0 && (
                  <div>
                    <span className="text-xs text-slate-500">Medications:</span>
                    <div className="mt-1 space-y-1">{selectedPatient.medications.map(m => <div key={m} className="text-xs text-slate-700">• {m}</div>)}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Documents */}
            <div>
              <h4 className="font-bold text-sm text-slate-900 mb-2">Medical Documents</h4>
              <div className="space-y-2">
                {['Blood Test Report.pdf', 'ECG Report.pdf', 'Prescription.jpg'].map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                    <FileText size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Consultation Notes */}
            <div>
              <h4 className="font-bold text-sm text-slate-900 mb-2">Consultation Notes</h4>
              <textarea value={consultNotes} onChange={e => setConsultNotes(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:border-blue-400 transition-all" rows={3} placeholder="Write consultation notes..." />
              <div className="flex gap-2 mt-2">
                <button onClick={() => { addToast('Notes saved!'); setConsultNotes(''); }} className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">Save Notes</button>
                <button onClick={() => { addToast('Starting consultation...'); setSelectedPatient(null); navigate('/doctor/consultation/da1'); }} className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-600 transition-colors flex items-center gap-1"><BookOpen size={14} /> Start Consultation</button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
