import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Modal } from '../../components/ui/Modal';
import { Calendar, Clock, Video, MapPin, ChevronRight } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const TABS = ['Upcoming', 'Today', 'Completed', 'Cancelled'];

export function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [cancelId, setCancelId] = useState<string | null>(null);
  const { appointments, cancelAppointment } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const filtered = appointments.filter(a => {
    if (activeTab === 'Upcoming') return a.status === 'upcoming';
    if (activeTab === 'Today') return a.status === 'today';
    if (activeTab === 'Completed') return a.status === 'completed';
    if (activeTab === 'Cancelled') return a.status === 'cancelled';
    return false;
  });

  const handleCancel = () => {
    if (cancelId) {
      cancelAppointment(cancelId);
      addToast('Appointment cancelled');
      setCancelId(null);
    }
  };

  const statusColor = (s: string) => {
    if (s === 'upcoming' || s === 'today') return 'blue' as const;
    if (s === 'completed') return 'success' as const;
    return 'error' as const;
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Appointments" subtitle={`${appointments.length} total appointments`} />

      {/* Tabs */}
      <div className="flex gap-1 border-b-2 border-slate-100 mb-6">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium border-b-2 -mb-[2px] transition-all ${
              activeTab === tab ? 'text-blue-600 border-blue-500 font-semibold' : 'text-slate-500 border-transparent hover:text-slate-700'
            }`}
          >
            {tab} ({appointments.filter(a => {
              if (tab === 'Upcoming') return a.status === 'upcoming';
              if (tab === 'Today') return a.status === 'today';
              if (tab === 'Completed') return a.status === 'completed';
              return a.status === 'cancelled';
            }).length})
          </button>
        ))}
      </div>

      {/* Appointment List */}
      <div className="flex flex-col gap-2.5">
        {filtered.map(apt => (
          <div
            key={apt.id}
            className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all duration-200 cursor-pointer"
            onClick={() => navigate(`/patient/appointments/${apt.id}`)}
          >
            <DoctorImage initials={apt.doctorInitials} name={apt.doctorName} size="md" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-slate-900">{apt.doctorName}</div>
              <div className="text-xs text-purple-600 font-medium">{apt.doctorSpecialty}</div>
              <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Calendar size={12} /> {apt.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {apt.time}</span>
                {apt.type === 'Video' ? <Video size={12} /> : <MapPin size={12} />}
                <span>{apt.type}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-bold text-sm text-slate-900">₹{apt.fee}</div>
              <Badge variant={statusColor(apt.status)}>{apt.status}</Badge>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              {apt.status === 'upcoming' || apt.status === 'today' ? (
                <button
                  onClick={(e) => { e.stopPropagation(); setCancelId(apt.id); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:bg-red-50 transition-colors"
                >
                  Cancel
                </button>
              ) : null}
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">📅</div>
          <h3 className="text-base font-semibold text-slate-700 mb-1">No {activeTab.toLowerCase()} appointments</h3>
          <p className="text-sm text-slate-500 mb-4">Your schedule is clear.</p>
          <button onClick={() => navigate('/patient/doctors')} className="px-5 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Book an Appointment
          </button>
        </div>
      )}

      {/* Cancel Modal */}
      <Modal open={!!cancelId} onClose={() => setCancelId(null)} title="Cancel Appointment">
        <p className="text-sm text-slate-600 mb-5">Are you sure you want to cancel this appointment? This action cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setCancelId(null)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Keep</button>
          <button onClick={handleCancel} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">Cancel Appointment</button>
        </div>
      </Modal>
    </div>
  );
}
