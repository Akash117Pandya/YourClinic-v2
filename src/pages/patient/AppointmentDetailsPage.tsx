import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { useToast } from '../../contexts/ToastContext';
import { Modal } from '../../components/ui/Modal';
import { VerifiedBadge, Badge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Calendar, Clock, Video, MapPin, ArrowLeft, FileText, MessageSquare, AlertTriangle, X } from 'lucide-react';
import { isPastDate, isToday, isPastTime, filterAvailableSlots, getTodayString } from '../../utils/dateUtils';

const TIME_SLOTS = ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM'];
const UNAVAILABLE_SLOTS = ['10:00 AM', '02:30 PM', '04:00 PM'];

function generateCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const days: (number | null)[] = Array(startPad).fill(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(d);
  return days;
}

export function AppointmentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appointments, rescheduleAppointment, cancelAppointment } = useApp();
  const { addToast } = useToast();
  const apt = appointments.find(a => a.id === id);

  const [showReschedule, setShowReschedule] = useState(false);
  const [showCancel, setShowCancel] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [rescheduleError, setRescheduleError] = useState('');
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());

  if (!apt) return <div className="text-center py-20"><h2>Appointment not found</h2></div>;

  const statusColor = apt.status === 'completed' ? 'success' : apt.status === 'cancelled' ? 'error' : 'blue';
  const canManage = apt.status === 'upcoming';
  const todayStr = getTodayString();
  const calDays = generateCalendarDays(calYear, calMonth);
  const monthName = new Date(calYear, calMonth).toLocaleString('en-IN', { month: 'long', year: 'numeric' });

  const availableRescheduleSlots = rescheduleDate
    ? filterAvailableSlots(TIME_SLOTS, rescheduleDate, UNAVAILABLE_SLOTS)
    : TIME_SLOTS;

  const handleReschedule = () => {
    if (!rescheduleDate || !rescheduleTime) {
      setRescheduleError('Please select both a date and time.');
      return;
    }
    if (isPastDate(rescheduleDate)) {
      setRescheduleError('Appointments cannot be rescheduled to a past date.');
      return;
    }
    if (isToday(rescheduleDate) && isPastTime(rescheduleTime)) {
      setRescheduleError('The selected time has already passed. Please choose a future time.');
      return;
    }
    rescheduleAppointment(apt.id, rescheduleDate, rescheduleTime);
    setShowReschedule(false);
    setRescheduleDate('');
    setRescheduleTime('');
    addToast('Appointment rescheduled successfully!');
  };

  const handleCancel = () => {
    cancelAppointment(apt.id);
    setShowCancel(false);
    addToast('Appointment cancelled.');
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-5 font-medium">
        <ArrowLeft size={16} /> Back to Appointments
      </button>

      {/* Doctor Header */}
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm overflow-hidden mb-5">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-purple-700" />
        <div className="px-6 pb-5 -mt-10 relative">
          <div className="flex items-end gap-4">
            <DoctorImage initials={apt.doctorInitials} name={apt.doctorName} size="xl" className="border-4 border-white dark:border-[var(--bg-secondary)] shadow-lg" />
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{apt.doctorName}</h1>
                <VerifiedBadge />
              </div>
              <p className="text-sm text-purple-600 font-medium">{apt.doctorSpecialty}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Appointment Info */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Appointment Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center"><Calendar size={18} className="text-blue-600" /></div>
                <div><div className="text-xs text-slate-500 dark:text-slate-400">Date</div><div className="font-semibold text-sm text-slate-900 dark:text-white">{apt.date}</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center"><Clock size={18} className="text-purple-600" /></div>
                <div><div className="text-xs text-slate-500 dark:text-slate-400">Time</div><div className="font-semibold text-sm text-slate-900 dark:text-white">{apt.time}</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">{apt.type === 'Video' ? <Video size={18} className="text-emerald-600" /> : <MapPin size={18} className="text-emerald-600" />}</div>
                <div><div className="text-xs text-slate-500 dark:text-slate-400">Type</div><div className="font-semibold text-sm text-slate-900 dark:text-white">{apt.type} Consultation</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center"><span className="text-amber-600 font-bold text-sm">₹</span></div>
                <div><div className="text-xs text-slate-500 dark:text-slate-400">Fee</div><div className="font-semibold text-sm text-slate-900 dark:text-white">₹{apt.fee}</div></div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-[var(--border-color)]">
              <div className="flex items-center gap-2"><span className="text-xs text-slate-500 dark:text-slate-400">Status:</span><Badge variant={statusColor}>{apt.status}</Badge></div>
            </div>
          </div>

          {/* Medical Documents */}
          {apt.documents && apt.documents.length > 0 && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Medical Documents</h3>
              <div className="space-y-2">
                {apt.documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-[var(--border-color)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] cursor-pointer transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center"><FileText size={16} className="text-blue-600" /></div>
                    <div className="flex-1"><div className="font-semibold text-sm text-slate-700 dark:text-slate-200">{doc}</div></div>
                    <button className="px-3 py-1 rounded-lg text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">View</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {apt.notes && (
            <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Consultation Notes</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{apt.notes}</p>
              {apt.followUp && <div className="mt-3"><Badge variant="warning">Follow-up: {apt.followUp}</Badge></div>}
            </div>
          )}
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-4">
          {(apt.status === 'today' || apt.status === 'upcoming') && apt.type === 'Video' && (
            <button
              onClick={() => navigate(`/patient/consultation/${apt.id}`)}
              className="w-full py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Video size={18} /> Join Consultation
            </button>
          )}
          {canManage && (
            <>
              <button
                onClick={() => { setShowReschedule(true); setRescheduleDate(''); setRescheduleTime(''); setRescheduleError(''); }}
                className="w-full py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors flex items-center justify-center gap-2"
              >
                <Calendar size={16} /> Reschedule
              </button>
              <button
                onClick={() => setShowCancel(true)}
                className="w-full py-2.5 rounded-lg text-sm font-semibold text-red-500 border border-red-200 dark:border-red-800/40 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center justify-center gap-2"
              >
                <AlertTriangle size={16} /> Cancel Appointment
              </button>
            </>
          )}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-3">Need Help?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Contact support if you have issues with your appointment.</p>
            <button className="w-full py-2 rounded-lg text-xs font-semibold text-blue-600 border border-blue-200 dark:border-blue-800/40 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center gap-1">
              <MessageSquare size={14} /> Contact Support
            </button>
          </div>
        </div>
      </div>

      {/* Reschedule Modal */}
      <Modal isOpen={showReschedule} onClose={() => setShowReschedule(false)} title="Reschedule Appointment">
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Select a new date and time for your appointment with {apt.doctorName}.</p>

          {rescheduleError && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40">
              <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
              <p className="text-sm text-red-700 dark:text-red-300">{rescheduleError}</p>
            </div>
          )}

          {/* Calendar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <button onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); } else setCalMonth(calMonth - 1); }} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors text-slate-500"><span className="text-sm">←</span></button>
              <span className="font-bold text-sm text-slate-900 dark:text-white">{monthName}</span>
              <button onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); } else setCalMonth(calMonth + 1); }} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors text-slate-500"><span className="text-sm">→</span></button>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <div key={i} className="p-1.5 text-center text-[0.6rem] font-bold text-slate-400 uppercase">{d}</div>
              ))}
              {calDays.map((day, i) => {
                if (day === null) return <div key={`pad-${i}`} />;
                const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const past = isPastDate(dateStr);
                const isTodayDate = dateStr === todayStr;
                const isSelected = rescheduleDate === dateStr;
                return (
                  <button
                    key={i}
                    onClick={() => { if (!past) { setRescheduleDate(dateStr); setRescheduleError(''); } }}
                    disabled={past}
                    className={`p-1.5 rounded-lg text-xs font-medium text-center transition-all aspect-square flex flex-col items-center justify-center ${
                      past ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-40' :
                      isSelected ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-2 border-blue-400 dark:border-blue-500 font-bold' :
                      isTodayDate ? 'bg-blue-600 text-white font-bold' :
                      'text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          {rescheduleDate && (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">{rescheduleDate} {isToday(rescheduleDate) && '(Today)'}</p>
              <div className="grid grid-cols-3 gap-1.5 max-h-40 overflow-y-auto">
                {TIME_SLOTS.map(slot => {
                  const unavailable = UNAVAILABLE_SLOTS.includes(slot);
                  const pastSlot = isToday(rescheduleDate) && isPastTime(slot);
                  const disabled = unavailable || pastSlot;
                  const selected = rescheduleTime === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => { if (!disabled) { setRescheduleTime(slot); setRescheduleError(''); } }}
                      disabled={disabled}
                      className={`py-2 rounded-lg border text-xs font-medium text-center transition-all ${
                        disabled ? 'border-slate-200 dark:border-[var(--border-color)] bg-slate-50 dark:bg-[var(--bg-tertiary)] text-slate-300 dark:text-slate-600 cursor-not-allowed line-through' :
                        selected ? 'border-blue-500 bg-blue-500 text-white' :
                        'border-slate-200 dark:border-[var(--border-color)] text-slate-600 dark:text-slate-300 hover:border-blue-400'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowReschedule(false)} className="flex-1 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors">
              Cancel
            </button>
            <button
              onClick={handleReschedule}
              disabled={!rescheduleDate || !rescheduleTime}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white transition-colors ${!rescheduleDate || !rescheduleTime ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
            >
              Confirm Reschedule
            </button>
          </div>
        </div>
      </Modal>

      {/* Cancel Confirmation Modal */}
      <Modal isOpen={showCancel} onClose={() => setShowCancel(false)} title="Cancel Appointment">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">Are you sure you want to cancel this appointment?</p>
          <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-lg p-3 text-sm space-y-1">
            <p className="text-slate-900 dark:text-white font-semibold">{apt.doctorName}</p>
            <p className="text-slate-500 dark:text-slate-400">{apt.doctorSpecialty}</p>
            <p className="text-slate-500 dark:text-slate-400">{apt.date} at {apt.time}</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowCancel(false)} className="flex-1 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors">
              Keep Appointment
            </button>
            <button onClick={handleCancel} className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">
              Cancel Appointment
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
