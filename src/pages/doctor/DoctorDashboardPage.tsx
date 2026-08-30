import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { DaySelector } from '../../components/ui/PageHeader';
import { Avatar, Badge } from '../../components/ui/Avatar';
import { Calendar, Clock, Users, FileText, BookOpen, Video, MapPin, ChevronRight } from 'lucide-react';

const HOURS = ['07:00 AM','08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM'];
const DAY_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const PATIENTS = [
  { name: 'Sarah Johnson', initials: 'SJ', condition: 'Hypertension', time: '10:00 AM', type: 'In-Person', fee: 400 },
  { name: 'Rahul Verma', initials: 'RV', condition: 'Chest Pain', time: '11:00 AM', type: 'Video', fee: 400 },
  { name: 'Priya Gupta', initials: 'PG', condition: 'Diabetes Type 2', time: '02:00 PM', type: 'In-Person', fee: 400 },
  { name: 'Amit Sharma', initials: 'AS', condition: 'Annual Checkup', time: '03:00 PM', type: 'Video', fee: 400 },
  { name: 'Neha Kapoor', initials: 'NK', condition: 'Chronic Headache', time: '04:00 PM', type: 'In-Person', fee: 400 },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(d: Date) {
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function getDateStr(d: Date) {
  return d.toISOString().split('T')[0];
}

export function DoctorDashboard() {
  const { user } = useAuth();
  const { appointments, notifications } = useApp();
  const navigate = useNavigate();
  const today = new Date();
  const dayOfWeek = today.getDay();

  const weekDays = useMemo(() => {
    const start = new Date(today);
    start.setDate(today.getDate() - dayOfWeek);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const dateStr = getDateStr(d);
      const hasApts = appointments.some(a => a.date === dateStr && a.status !== 'cancelled') || (d.getDay() > 0 && d.getDay() < 6);
      return { label: DAY_LABELS[d.getDay()], num: d.getDate(), date: d, hasAppointments: hasApts, dateStr };
    });
  }, [appointments]);

  const [selectedDayIdx, setSelectedDayIdx] = useState(dayOfWeek);
  const selectedDay = weekDays[selectedDayIdx];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{getGreeting()}, {user?.name?.replace('Dr. ', '')} 👋</h1>
        <p className="text-sm text-slate-500 mt-1">Doctor Dashboard · {formatDate(today)}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Today\'s Patients', value: 5, icon: <Users size={20} />, color: 'bg-blue-50 text-blue-600' },
          { label: 'Appointments', value: appointments.length, icon: <Calendar size={20} />, color: 'bg-purple-50 text-purple-600' },
          { label: 'Documents', value: 3, icon: <FileText size={20} />, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Consultations', value: 2, icon: <BookOpen size={20} />, color: 'bg-amber-50 text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-start gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center flex-shrink-0`}>{stat.icon}</div>
            <div>
              <div className="text-xl font-extrabold text-slate-900 tracking-tight">{stat.value}</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <DaySelector days={weekDays} selectedIdx={selectedDayIdx} onSelect={setSelectedDayIdx} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Schedule */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-900">Today's Schedule</h3>
            <p className="text-xs text-slate-500 mt-0.5">{selectedDay.label}, {formatDate(selectedDay.date)}</p>
          </div>
          <div className="p-4">
            {HOURS.map(hour => {
              const apt = PATIENTS.find(p => p.time === hour);
              return (
                <div key={hour} className="flex gap-4 min-h-[68px] border-b border-slate-50 last:border-b-0">
                  <div className="w-[72px] flex-shrink-0 pt-3 text-right">
                    <span className="text-xs font-semibold text-slate-400">{hour}</span>
                  </div>
                  <div className="flex-1 py-2">
                    {apt && (
                      <div
                        className={`p-3 rounded-lg border-l-[3px] cursor-pointer transition-all duration-200 hover:shadow-md hover:translate-x-1 ${
                          apt.type === 'Video' ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-white' : 'border-blue-500 bg-gradient-to-r from-blue-50 to-white'
                        }`}
                        onClick={() => navigate('/doctor/patients')}
                      >
                        <div className="font-bold text-sm text-slate-900">{apt.name}</div>
                        <div className="text-xs text-blue-600 font-medium">{apt.condition}</div>
                        <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
                          {apt.type === 'Video' ? <Video size={13} /> : <MapPin size={13} />}
                          {apt.type} Consultation
                          <span className="font-bold text-slate-700">₹{apt.fee}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-5">
          {/* Recent Patients */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Recent Patients</h3>
            </div>
            <div className="p-3 space-y-1">
              {PATIENTS.slice(0, 4).map((p, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => navigate('/doctor/patients')}>
                  <Avatar initials={p.initials} size="sm" color="teal" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-xs text-slate-900 truncate">{p.name}</div>
                    <div className="text-[0.65rem] text-slate-500">{p.condition}</div>
                  </div>
                  <span className="text-[0.65rem] text-slate-400">{p.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Notifications</h3>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {notifications.slice(0, 4).map(n => (
                <div key={n.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n.read ? 'bg-slate-300' : 'bg-blue-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 leading-relaxed">{n.text}</p>
                    <p className="text-[0.65rem] text-slate-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
