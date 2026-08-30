import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { mockDoctors } from '../../data/mockData';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { useToast } from '../../contexts/ToastContext';
import {
  Video, Mic, Wifi, Monitor, CheckCircle, Clock, ArrowLeft,
  AlertTriangle, ShieldCheck, FileText
} from 'lucide-react';

export function WaitingRoomPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appointments } = useApp();
  const { addToast } = useToast();

  const apt = appointments.find(a => a.id === id);
  const doctor = apt ? mockDoctors.find(d => d.id === apt.doctorId) : null;

  const [checks, setChecks] = useState({
    camera: 'checking' as 'checking' | 'ready' | 'problem',
    microphone: 'checking' as 'checking' | 'ready' | 'problem',
    speaker: 'checking' as 'checking' | 'ready' | 'problem',
    internet: 'checking' as 'checking' | 'ready' | 'problem',
  });
  const [doctorReady, setDoctorReady] = useState(false);
  const [allReady, setAllReady] = useState(false);

  // Simulate readiness checks
  useEffect(() => {
    const items: Array<'camera' | 'microphone' | 'speaker' | 'internet'> = ['internet', 'camera', 'microphone', 'speaker'];
    items.forEach((item, i) => {
      setTimeout(() => {
        setChecks(prev => ({ ...prev, [item]: 'ready' }));
      }, 800 + i * 600);
    });
    setTimeout(() => setAllReady(true), 3500);
    // Simulate doctor joining
    setTimeout(() => setDoctorReady(true), 5000);
  }, []);

  if (!apt || !doctor) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)]">Appointment not found</h2>
      <button onClick={() => navigate('/patient/consultations')} className="mt-4 text-blue-600 font-semibold hover:underline">Back</button>
    </div>
  );

  const handleJoin = () => {
    navigate(`/patient/consultation/${apt.id}`);
  };

  const handleLeave = () => {
    addToast('Left waiting room');
    navigate('/patient/consultations');
  };

  const checkItems = [
    { key: 'internet', label: 'Internet Connection', icon: <Wifi size={16} /> },
    { key: 'camera', label: 'Camera', icon: <Video size={16} /> },
    { key: 'microphone', label: 'Microphone', icon: <Mic size={16} /> },
    { key: 'speaker', label: 'Speaker', icon: <Monitor size={16} /> },
  ];

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <button onClick={handleLeave} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-6 font-medium">
        <ArrowLeft size={16} /> Leave Waiting Room
      </button>

      {/* Doctor Info */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-6 text-center mb-5">
        <DoctorImage src={doctor.profileImage} initials={apt.doctorInitials} name={apt.doctorName} size="xl" className="mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)] mb-1">{apt.doctorName}</h2>
        <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-1">{apt.doctorSpecialty}</p>
        {doctor.verified && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-1 rounded-full mt-1">
            <ShieldCheck size={12} /> Verified Doctor
          </span>
        )}

        <div className="flex items-center justify-center gap-6 mt-5 text-sm">
          <div className="text-center">
            <div className="text-slate-500 dark:text-[var(--text-muted)]">Appointment</div>
            <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">{apt.time}</div>
          </div>
          <div className="text-center">
            <div className="text-slate-500 dark:text-[var(--text-muted)]">Type</div>
            <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">{apt.type}</div>
          </div>
          <div className="text-center">
            <div className="text-slate-500 dark:text-[var(--text-muted)]">Fee</div>
            <div className="font-bold text-slate-900 dark:text-[var(--text-primary)]">₹{apt.fee}</div>
          </div>
        </div>
      </div>

      {/* Doctor Status */}
      <div className={`rounded-2xl border p-5 text-center mb-5 transition-all duration-500 ${
        doctorReady
          ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
          : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
      }`}>
        {doctorReady ? (
          <div>
            <CheckCircle size={40} className="text-emerald-500 mx-auto mb-2" />
            <h3 className="font-bold text-emerald-800 dark:text-emerald-300 text-lg">Dr. Sharma has joined</h3>
            <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">You can now join the consultation.</p>
            <button
              onClick={handleJoin}
              className="mt-4 px-8 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              Join Consultation
            </button>
          </div>
        ) : (
          <div>
            <Clock size={40} className="text-amber-500 mx-auto mb-2 animate-pulse" />
            <h3 className="font-bold text-amber-800 dark:text-amber-300 text-lg">Waiting for doctor</h3>
            <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">Dr. Sharma is preparing for your consultation.</p>
            <div className="mt-3 text-xs text-amber-600/70 dark:text-amber-400/70">Estimated wait: 2-3 minutes</div>
          </div>
        )}
      </div>

      {/* Readiness Checks */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 mb-5">
        <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-4">Readiness Check</h3>
        <div className="space-y-3">
          {checkItems.map(item => {
            const status = checks[item.key as keyof typeof checks];
            return (
              <div key={item.key} className="flex items-center gap-3">
                <div className="text-slate-500 dark:text-[var(--text-muted)]">{item.icon}</div>
                <div className="flex-1 text-sm font-medium text-slate-700 dark:text-[var(--text-secondary)]">{item.label}</div>
                <div>
                  {status === 'checking' && <span className="text-xs text-amber-500 animate-pulse">Checking...</span>}
                  {status === 'ready' && <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1"><CheckCircle size={14} /> Ready</span>}
                  {status === 'problem' && <span className="text-xs text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> Problem</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Documents */}
      {apt.documents && apt.documents.length > 0 && (
        <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 mb-5">
          <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3">Shared Documents</h3>
          <div className="space-y-2">
            {apt.documents.map((doc, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-[var(--bg-tertiary)] text-sm text-slate-700 dark:text-[var(--text-secondary)]">
                <FileText size={14} className="text-blue-500" />
                <span className="font-medium">{doc}</span>
                <CheckCircle size={12} className="text-emerald-500 ml-auto" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leave */}
      {!doctorReady && (
        <button
          onClick={handleLeave}
          className="w-full py-2.5 rounded-lg text-sm font-semibold border border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          Leave Waiting Room
        </button>
      )}
    </div>
  );
}
