import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import { Calendar, Clock, Video, MapPin, ChevronRight } from 'lucide-react';

const MOCK_APPTS = [
  { id: 'da1', patientName: 'Sarah Johnson', initials: 'SJ', condition: 'Hypertension', date: 'Today', time: '10:00 AM', type: 'In-Person', status: 'upcoming', fee: 400 },
  { id: 'da2', patientName: 'Rahul Verma', initials: 'RV', condition: 'Chest Pain', date: 'Today', time: '11:00 AM', type: 'Video', status: 'upcoming', fee: 400 },
  { id: 'da3', patientName: 'Priya Gupta', initials: 'PG', condition: 'Diabetes Type 2', date: 'Today', time: '02:00 PM', type: 'In-Person', status: 'upcoming', fee: 400 },
  { id: 'da4', patientName: 'Amit Sharma', initials: 'AS', condition: 'Annual Checkup', date: 'Tomorrow', time: '09:30 AM', type: 'Video', status: 'today', fee: 400 },
  { id: 'da5', patientName: 'Neha Kapoor', initials: 'NK', condition: 'Chronic Headache', date: 'Yesterday', time: '03:00 PM', type: 'In-Person', status: 'completed', fee: 400 },
];

const TABS = ['All', 'Upcoming', 'Completed'];

export function DoctorAppointmentsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [cancelId, setCancelId] = useState<string | null>(null);

  const filtered = MOCK_APPTS.filter(a => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Upcoming') return a.status === 'upcoming' || a.status === 'today';
    return a.status === 'completed';
  });

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Appointments" subtitle={`${MOCK_APPTS.length} total appointments`} />

      <div className="flex gap-1 border-b-2 border-slate-100 mb-6">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-3 text-sm font-medium border-b-2 -mb-[2px] transition-all ${activeTab === tab ? 'text-blue-600 border-blue-500 font-semibold' : 'text-slate-500 border-transparent hover:text-slate-700'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        {filtered.map(apt => (
          <div key={apt.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all duration-200 cursor-pointer" onClick={() => navigate('/doctor/patients')}>
            <Avatar initials={apt.initials} size="md" color="teal" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-slate-900">{apt.patientName}</div>
              <div className="text-xs text-purple-600 font-medium">{apt.condition}</div>
              <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Calendar size={12} /> {apt.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {apt.time}</span>
                {apt.type === 'Video' ? <Video size={12} /> : <MapPin size={12} />}
                <span>{apt.type}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-bold text-sm text-slate-900">₹{apt.fee}</div>
              <Badge variant={apt.status === 'completed' ? 'success' : 'blue'}>{apt.status}</Badge>
            </div>
            <ChevronRight size={16} className="text-slate-300" />
          </div>
        ))}
      </div>
    </div>
  );
}
