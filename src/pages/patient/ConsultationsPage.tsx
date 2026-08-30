import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { mockDoctors } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Calendar, Clock, Video, MapPin, ChevronRight, FileText, MessageSquare, ArrowRight } from 'lucide-react';

const TABS = ['Upcoming', 'Today', 'Completed', 'Cancelled'] as const;

export function ConsultationsPage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Upcoming');
  const { appointments } = useApp();
  const navigate = useNavigate();

  const filterMap: Record<string, string[]> = {
    Upcoming: ['upcoming'],
    Today: ['today'],
    Completed: ['completed'],
    Cancelled: ['cancelled'],
  };

  const filtered = appointments.filter(a => filterMap[activeTab]?.includes(a.status));

  const nextUpcoming = appointments.find(a => a.status === 'upcoming' || a.status === 'today');

  const getDoctor = (doctorId: string) => mockDoctors.find(d => d.id === doctorId);

  const statusBadge = (s: string) => {
    const map: Record<string, { v: string; c: string }> = {
      upcoming: { v: 'blue', c: 'upcoming' },
      today: { v: 'purple', c: 'today' },
      completed: { v: 'success', c: 'completed' },
      cancelled: { v: 'error', c: 'cancelled' },
      missed: { v: 'warning', c: 'missed' },
    };
    return map[s] || { v: 'neutral', c: s };
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Consultations"
        subtitle="View your upcoming and previous consultations in one place."
      />

      {/* Next Consultation Highlight */}
      {nextUpcoming && (
        <div className="mb-6 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-5 text-white shadow-lg shadow-blue-600/20">
          <div className="flex items-center gap-2 text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">
            <Clock size={14} />
            Next Consultation
          </div>
          <div className="flex items-center gap-4">
            {(() => {
              const doc = getDoctor(nextUpcoming.doctorId);
              return <DoctorImage src={doc?.profileImage} initials={nextUpcoming.doctorInitials} name={nextUpcoming.doctorName} size="lg" />;
            })()}
            <div className="flex-1 min-w-0">
              <div className="font-bold text-lg">{nextUpcoming.doctorName}</div>
              <div className="text-white/70 text-sm">{nextUpcoming.doctorSpecialty}</div>
              <div className="flex items-center gap-3 mt-1 text-sm text-white/80">
                <span className="flex items-center gap-1"><Calendar size={13} /> {nextUpcoming.date}</span>
                <span className="flex items-center gap-1"><Clock size={13} /> {nextUpcoming.time}</span>
                {nextUpcoming.type === 'Video' ? <Video size={13} /> : <MapPin size={13} />}
                <span>{nextUpcoming.type}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => navigate(`/patient/consultations/${nextUpcoming.id}`)}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-white text-blue-700 hover:bg-white/90 transition-colors flex items-center gap-1.5"
              >
                View Details <ArrowRight size={14} />
              </button>
              {nextUpcoming.type === 'Video' && (
                <button
                  onClick={() => navigate(`/patient/waiting/${nextUpcoming.id}`)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-white/20 text-white hover:bg-white/30 transition-colors"
                >
                  Join Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b-2 border-slate-100 dark:border-slate-700 mb-6 overflow-x-auto">
        {TABS.map(tab => {
          const count = appointments.filter(a => filterMap[tab]?.includes(a.status)).length;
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
        {filtered.map(apt => {
          const doc = getDoctor(apt.doctorId);
          const badge = statusBadge(apt.status);
          return (
            <div
              key={apt.id}
              className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-200 cursor-pointer group"
              onClick={() => navigate(`/patient/consultations/${apt.id}`)}
            >
              <div className="flex items-start gap-4">
                <DoctorImage src={doc?.profileImage} initials={apt.doctorInitials} name={apt.doctorName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">{apt.doctorName}</span>
                    {doc?.verified && (
                      <span className="text-[0.6rem] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 px-1.5 py-0.5 rounded-full">✓ Verified</span>
                    )}
                    <Badge variant={badge.v as any}>{badge.c}</Badge>
                  </div>
                  <div className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-2">{apt.doctorSpecialty}</div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[var(--text-muted)] flex-wrap">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {apt.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {apt.time}</span>
                    {apt.type === 'Video' ? <Video size={12} /> : <MapPin size={12} />}
                    <span>{apt.type} Consultation</span>
                    <span className="font-bold text-slate-900 dark:text-[var(--text-primary)]">₹{apt.fee}</span>
                  </div>
                  {apt.notes && (
                    <p className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-2 line-clamp-2">{apt.notes}</p>
                  )}
                  {apt.followUp?.required && (
                    <div className="mt-2">
                      <Badge variant="warning">Follow-up: {apt.followUp.date}</Badge>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {apt.status === 'today' && apt.type === 'Video' && (
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/patient/waiting/${apt.id}`); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    >
                      Join
                    </button>
                  )}
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-400 transition-colors" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">💬</div>
          <h3 className="text-base font-semibold text-slate-700 dark:text-[var(--text-primary)] mb-1">
            No {activeTab.toLowerCase()} consultations
          </h3>
          <p className="text-sm text-slate-500 dark:text-[var(--text-muted)] mb-4">
            {activeTab === 'Upcoming' || activeTab === 'Today'
              ? 'Your completed and upcoming consultations will appear here.'
              : `No ${activeTab.toLowerCase()} consultations to display.`}
          </p>
          {(activeTab === 'Upcoming' || activeTab === 'Today') && (
            <button
              onClick={() => navigate('/patient/doctors')}
              className="px-5 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Find a Doctor
            </button>
          )}
        </div>
      )}
    </div>
  );
}
