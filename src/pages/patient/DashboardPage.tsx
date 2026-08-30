import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { DaySelector } from '../../components/ui/PageHeader';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Modal } from '../../components/ui/Modal';
import { mockDoctors } from '../../data/mockData';
import {
  Calendar, Search, FileText, Clock, ChevronRight, Video, MapPin, Activity, Pill, Heart,
  BookOpen, AlertTriangle,
} from 'lucide-react';

const HOURS = ['07:00 AM','08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM'];
const DAY_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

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

export function PatientDashboard() {
  const { user } = useAuth();
  const { appointments, notifications, medications, markNotificationRead } = useApp();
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
      const hasApts = appointments.some(a => a.date === dateStr && a.status !== 'cancelled');
      return { label: DAY_LABELS[d.getDay()], num: d.getDate(), date: d, hasAppointments: hasApts, dateStr };
    });
  }, [appointments]);

  const [selectedDayIdx, setSelectedDayIdx] = React.useState(dayOfWeek);
  const selectedDay = weekDays[selectedDayIdx];
  const selectedDateStr = selectedDay.dateStr;
  const todayApts = appointments.filter(a => a.date === selectedDateStr && a.status !== 'cancelled' && a.status !== 'missed');
  const upcomingApts = appointments.filter(a => a.status === 'upcoming' || a.status === 'today').sort((a, b) => a.date.localeCompare(b.date));
  const nextApt = upcomingApts[0];
  const pendingMeds = medications.filter(m => m.active).length;

  const quickActions = [
    { icon: <Search size={22} />, label: 'Find Doctor', path: '/patient/doctors', color: 'bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400' },
    { icon: <Calendar size={22} />, label: 'Book Appointment', path: '/patient/doctors', color: 'bg-purple-50 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400' },
    { icon: <Activity size={22} />, label: 'Health Timeline', path: '/patient/timeline', color: 'bg-cyan-50 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400' },
    { icon: <Pill size={22} />, label: 'My Medications', path: '/patient/medications', color: 'bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400' },
    { icon: <Heart size={22} />, label: 'My Family', path: '/patient/family', color: 'bg-pink-50 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400' },
    { icon: <FileText size={22} />, label: 'Documents', path: '/patient/documents', color: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;
  const nextDoctor = nextApt ? mockDoctors.find(d => d.id === nextApt.doctorId) : null;

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-[var(--text-primary)] tracking-tight">{getGreeting()}, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-sm text-slate-500 dark:text-[var(--text-muted)] mt-1">Here's your healthcare overview for today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Today\'s Appointments', value: todayApts.length, icon: <Calendar size={20} />, color: 'bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400' },
          { label: 'Upcoming', value: upcomingApts.length, icon: <Clock size={20} />, color: 'bg-purple-50 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400' },
          { label: 'Active Medications', value: pendingMeds, icon: <Pill size={20} />, color: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
          { label: 'Unread Notifications', value: unreadCount, icon: <BookOpen size={20} />, color: 'bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-4 flex items-start gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center flex-shrink-0`}>{stat.icon}</div>
            <div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-[var(--text-primary)] tracking-tight">{stat.value}</div>
              <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] font-medium mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Today's Date */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 mb-4 transition-colors duration-200">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-slate-500 dark:text-[var(--text-muted)] uppercase tracking-wider">Today</h2>
          <span className="text-lg font-extrabold text-slate-900 dark:text-[var(--text-primary)]">{formatDate(today)}</span>
        </div>
      </div>

      <DaySelector days={weekDays} selectedIdx={selectedDayIdx} onSelect={setSelectedDayIdx} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Schedule Timeline */}
        <div className="lg:col-span-2 bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm transition-colors duration-200">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-[var(--border-color)]">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)]">Schedule</h3>
            <p className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-0.5">{selectedDay.label}, {formatDate(selectedDay.date)}</p>
          </div>
          <div className="p-4">
            {HOURS.map(hour => {
              const apt = todayApts.find(a => a.time === hour);
              return (
                <div key={hour} className="flex gap-4 min-h-[68px] border-b border-slate-50 dark:border-[var(--border-subtle)] last:border-b-0">
                  <div className="w-[72px] flex-shrink-0 pt-3 text-right">
                    <span className="text-xs font-semibold text-slate-400 dark:text-[var(--text-muted)]">{hour}</span>
                  </div>
                  <div className="flex-1 py-2">
                    {apt && (
                      <div
                        className={`p-3 rounded-lg border-l-[3px] cursor-pointer transition-all duration-200 hover:shadow-md hover:translate-x-1 ${
                          apt.type === 'Video' ? 'border-purple-500 bg-gradient-to-r from-purple-50 dark:from-purple-500/10 to-transparent' : 'border-blue-500 bg-gradient-to-r from-blue-50 dark:from-blue-500/10 to-transparent'
                        }`}
                        onClick={() => navigate(`/patient/appointments/${apt.id}`)}
                      >
                        <div className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.doctorName}</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">{apt.doctorSpecialty}</div>
                        <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500 dark:text-[var(--text-muted)]">
                          {apt.type === 'Video' ? <Video size={13} /> : <MapPin size={13} />}
                          {apt.type} Consultation
                          <span className="font-bold text-slate-700 dark:text-[var(--text-primary)]">₹{apt.fee}</span>
                        </div>
                        {apt.doctorRunningLate && (
                          <div className="flex items-center gap-1 mt-1 text-xs text-amber-600 dark:text-amber-400 font-medium">
                            <AlertTriangle size={12} /> Running ~{apt.doctorRunningLate.minutes} min late
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          {/* Next Appointment */}
          {nextApt && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 transition-colors duration-200">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3">Next Appointment</h3>
              <div className="flex items-center gap-3 mb-3">
                <DoctorImage src={nextDoctor?.profileImage} initials={nextApt.doctorInitials} name={nextApt.doctorName} size="md" />
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">{nextApt.doctorName}</div>
                  <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">{nextApt.doctorSpecialty}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-[var(--text-muted)] mb-3">
                <span className="flex items-center gap-1"><Calendar size={13} /> {nextApt.date}</span>
                <span className="flex items-center gap-1"><Clock size={13} /> {nextApt.time}</span>
              </div>
              <button onClick={() => navigate(`/patient/appointments/${nextApt.id}`)} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors flex items-center justify-center gap-1">
                View Appointment <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 transition-colors duration-200">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3">Quick Actions</h3>
            <div className="grid grid-cols-3 gap-2">
              {quickActions.map((action, i) => (
                <button key={i} onClick={() => navigate(action.path)} className="p-3 rounded-lg border border-slate-200 dark:border-[var(--border-color)] text-center hover:border-blue-300 dark:hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className={`${action.color} w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-1.5`}>{action.icon}</div>
                  <div className="text-[0.65rem] font-semibold text-slate-700 dark:text-[var(--text-secondary)] leading-tight">{action.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm transition-colors duration-200">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)]">Notifications</h3>
              {unreadCount > 0 && <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 rounded-full">{unreadCount} new</span>}
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {notifications.slice(0, 4).map(n => (
                <div key={n.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors" onClick={() => { markNotificationRead(n.id); if (n.link) navigate(n.link); }}>
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n.read ? 'bg-slate-300 dark:bg-[var(--text-muted)]' : 'bg-blue-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 dark:text-[var(--text-secondary)] leading-relaxed">{n.text}</p>
                    <p className="text-[0.65rem] text-slate-400 dark:text-[var(--text-muted)] mt-0.5">{n.time}</p>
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
