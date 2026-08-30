import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Calendar, FileText, Pill, Clock, Plus, Minus, AlertCircle, CheckCircle, UserPlus, Stethoscope, TestTube, Share2 } from 'lucide-react';

const typeConfig: Record<string, { icon: React.ReactNode; color: string; badge: string }> = {
  consultation: { icon: <Stethoscope size={16} />, color: 'bg-blue-500', badge: 'blue' },
  document: { icon: <FileText size={16} />, color: 'bg-emerald-500', badge: 'success' },
  prescription: { icon: <Pill size={16} />, color: 'bg-purple-500', badge: 'purple' },
  follow_up: { icon: <Clock size={16} />, color: 'bg-amber-500', badge: 'warning' },
  appointment_booked: { icon: <Calendar size={16} />, color: 'bg-teal-500', badge: 'info' },
  appointment_cancelled: { icon: <Minus size={16} />, color: 'bg-red-500', badge: 'error' },
  test_added: { icon: <TestTube size={16} />, color: 'bg-blue-400', badge: 'blue' },
  doctor_note: { icon: <FileText size={16} />, color: 'bg-slate-500', badge: 'neutral' },
  medication: { icon: <Pill size={16} />, color: 'bg-rose-500', badge: 'error' },
  shared: { icon: <Share2 size={16} />, color: 'bg-cyan-500', badge: 'info' },
  missed: { icon: <AlertCircle size={16} />, color: 'bg-red-400', badge: 'error' },
};

export function HealthTimelinePage() {
  const { timeline, appointments, documents, consultations } = useApp();
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState<typeof timeline[0] | null>(null);

  const handleEventClick = (event: typeof timeline[0]) => {
    setSelectedEvent(event);
  };

  const openRelated = (event: typeof timeline[0]) => {
    if (event.type === 'consultation' && event.relatedId) {
      navigate('/patient/consultations');
    } else if (event.type === 'document' && event.relatedId) {
      navigate('/patient/documents');
    } else if (event.type === 'appointment_booked' && event.relatedId) {
      navigate(`/patient/appointments/${event.relatedId}`);
    } else if (event.type === 'follow_up') {
      navigate('/patient/appointments');
    } else if (event.type === 'prescription' || event.type === 'medication') {
      navigate('/patient/medications');
    }
    setSelectedEvent(null);
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      <PageHeader title="Health Timeline" subtitle="Your complete health activity history" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200" />

        <div className="space-y-1">
          {timeline.map((event, i) => {
            const config = typeConfig[event.type] || typeConfig.consultation;
            return (
              <div key={event.id} className="relative flex gap-4 pl-0 cursor-pointer group" onClick={() => handleEventClick(event)}>
                {/* Dot */}
                <div className={`relative z-10 w-12 h-12 rounded-full ${config.color} flex items-center justify-center text-white flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                  {config.icon}
                </div>

                {/* Content */}
                <div className="flex-1 py-2 pb-4 group-hover:bg-slate-50 rounded-lg px-3 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-sm text-slate-900">{event.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{event.subtitle}</div>
                    </div>
                    <Badge variant={config.badge as any}>{event.type.replace('_', ' ')}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                    <span>{event.date}</span>
                    {event.time && <span>{event.time}</span>}
                  </div>
                  {event.details && <p className="text-xs text-slate-600 mt-2">{event.details}</p>}
                </div>
              </div>
            );
          })}
        </div>

        {timeline.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4 opacity-30">📅</div>
            <h3 className="text-base font-semibold text-slate-700 mb-1">No timeline activity</h3>
            <p className="text-sm text-slate-500">Your health timeline will appear here as you use the app.</p>
          </div>
        )}
      </div>

      <Modal open={!!selectedEvent} onClose={() => setSelectedEvent(null)} title="Timeline Event" maxWidth="max-w-lg">
        {selectedEvent && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${typeConfig[selectedEvent.type]?.color || 'bg-blue-500'} flex items-center justify-center text-white`}>
                {typeConfig[selectedEvent.type]?.icon || <Calendar size={16} />}
              </div>
              <div>
                <div className="font-bold text-slate-900">{selectedEvent.title}</div>
                <div className="text-sm text-slate-500">{selectedEvent.subtitle}</div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 text-sm space-y-1">
              <div><span className="text-slate-500">Date:</span> <span className="font-medium">{selectedEvent.date}</span></div>
              {selectedEvent.time && <div><span className="text-slate-500">Time:</span> <span className="font-medium">{selectedEvent.time}</span></div>}
              <div><span className="text-slate-500">Type:</span> <span className="font-medium capitalize">{selectedEvent.type.replace('_', ' ')}</span></div>
            </div>
            {selectedEvent.details && <p className="text-sm text-slate-600">{selectedEvent.details}</p>}
            <button onClick={() => openRelated(selectedEvent)} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              View Details
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
