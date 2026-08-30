import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockDoctors } from '../../data/mockData';
import { useApp } from '../../contexts/AppContext';
import { useToast } from '../../contexts/ToastContext';
import { PageHeader, Steps } from '../../components/ui/PageHeader';
import { VerifiedBadge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { ArrowLeft, ArrowRight, CheckCircle, Calendar, Clock, Video, MapPin, AlertTriangle } from 'lucide-react';
import type { Appointment } from '../../types';
import { isPastDate, isToday, isPastTime, validateAppointmentSlot, filterAvailableSlots, getTodayString } from '../../utils/dateUtils';

const TIME_SLOTS = ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM'];
const UNAVAILABLE_SLOTS = ['10:00 AM', '02:30 PM', '04:00 PM'];

const STEPS = [
  { label: 'Doctor' },
  { label: 'Date' },
  { label: 'Time' },
  { label: 'Type' },
  { label: 'Review' },
];

function generateCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const days: (number | null)[] = Array(startPad).fill(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(d);
  return days;
}

export function BookAppointmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addAppointment } = useApp();
  const { addToast } = useToast();
  const doctor = mockDoctors.find(d => d.id === id);

  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultType, setConsultType] = useState<'Video' | 'In-Person'>('Video');
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const today = new Date();
  const todayStr = getTodayString();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  const calDays = useMemo(() => generateCalendarDays(calYear, calMonth), [calYear, calMonth]);
  const monthName = new Date(calYear, calMonth).toLocaleString('en-IN', { month: 'long', year: 'numeric' });

  // Compute available slots for the selected date
  const availableSlots = useMemo(() => {
    if (!selectedDate) return TIME_SLOTS;
    return filterAvailableSlots(TIME_SLOTS, selectedDate, UNAVAILABLE_SLOTS);
  }, [selectedDate]);

  // If selected time becomes unavailable (e.g. user picks today then time passes), clear it
  const effectiveSelectedTime = useMemo(() => {
    if (!selectedDate || !selectedTime) return selectedTime;
    if (!availableSlots.includes(selectedTime)) return '';
    return selectedTime;
  }, [selectedDate, selectedTime, availableSlots]);

  // Auto-clear selected time when it becomes invalid
  if (selectedTime && !effectiveSelectedTime) {
    setSelectedTime('');
  }

  if (!doctor) return <div className="text-center py-20"><h2>Doctor not found</h2></div>;
  if (confirmed) return (
    <div className="animate-fade-in flex items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-2xl border border-slate-100 dark:border-[var(--border-color)] shadow-xl p-10 text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Appointment Confirmed!</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Your appointment has been successfully booked.</p>
        <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-xl p-4 mb-6 text-left space-y-2">
          <div className="flex justify-between text-sm"><span className="text-slate-500 dark:text-slate-400">Doctor</span><span className="font-semibold text-slate-900 dark:text-white">{doctor.name}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-500 dark:text-slate-400">Date</span><span className="font-semibold text-slate-900 dark:text-white">{selectedDate}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-500 dark:text-slate-400">Time</span><span className="font-semibold text-slate-900 dark:text-white">{selectedTime}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-500 dark:text-slate-400">Type</span><span className="font-semibold text-slate-900 dark:text-white">{consultType}</span></div>
          <div className="flex justify-between text-sm border-t border-slate-200 dark:border-[var(--border-color)] pt-2"><span className="text-slate-500 dark:text-slate-400">Fee</span><span className="font-bold text-slate-900 dark:text-white">₹{doctor.fee}</span></div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/patient/appointments')} className="flex-1 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors">View Appointments</button>
          <button onClick={() => navigate('/patient/dashboard')} className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">Dashboard</button>
        </div>
      </div>
    </div>
  );

  const handleConfirm = () => {
    // Final validation before booking — cannot be bypassed
    const validation = validateAppointmentSlot(selectedDate, selectedTime);
    if (!validation.valid) {
      setBookingError(validation.error!);
      addToast(validation.error!, 'error');
      return;
    }

    // Also verify the slot is still available
    if (!availableSlots.includes(selectedTime)) {
      setBookingError('This time slot is no longer available. Please select another.');
      addToast('Time slot no longer available.', 'error');
      return;
    }

    setBookingError('');
    setLoading(true);
    setTimeout(() => {
      const apt: Appointment = {
        id: `apt-${Date.now()}`,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialization,
        doctorInitials: doctor.initials,
        doctorColor: doctor.color,
        patientName: 'Sarah Johnson',
        date: selectedDate,
        time: selectedTime,
        type: consultType,
        status: 'upcoming',
        fee: doctor.fee,
      };
      addAppointment(apt);
      setLoading(false);
      setConfirmed(true);
      addToast('Appointment booked successfully!');
    }, 800);
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <button onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-4 font-medium">
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Book Appointment</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">with {doctor.name}</p>

      <Steps steps={STEPS} current={step} />

      <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-6">
        {/* Step 0: Doctor */}
        {step === 0 && (
          <div>
            <div className="flex items-center gap-4 mb-6">
              <DoctorImage src={doctor.profileImage} initials={doctor.initials} name={doctor.name} size="lg" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">{doctor.name}</h3>
                  {doctor.verified && <VerifiedBadge />}
                </div>
                <div className="text-sm text-purple-600 font-medium">{doctor.specialization}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{doctor.experience} years experience · ₹{doctor.fee}</div>
              </div>
            </div>
            <button onClick={() => setStep(1)} className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2">
              Select Date <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Step 1: Date */}
        {step === 1 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); } else setCalMonth(calMonth - 1); }} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors text-slate-500"><ArrowLeft size={16} /></button>
              <span className="font-bold text-slate-900 dark:text-white">{monthName}</span>
              <button onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); } else setCalMonth(calMonth + 1); }} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors text-slate-500"><ArrowRight size={16} /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                <div key={d} className="p-2 text-center text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">{d}</div>
              ))}
              {calDays.map((day, i) => {
                if (day === null) return <div key={`pad-${i}`} />;
                const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const dateIsToday = dateStr === todayStr;
                const past = isPastDate(dateStr);
                const isSelected = selectedDate === dateStr;
                return (
                  <button
                    key={i}
                    onClick={() => !past && setSelectedDate(dateStr)}
                    disabled={past}
                    className={`p-2 rounded-lg text-sm font-medium text-center transition-all aspect-square flex flex-col items-center justify-center ${
                      past ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-40' :
                      isSelected ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-2 border-blue-400 dark:border-blue-500 font-bold' :
                      dateIsToday ? 'bg-blue-600 text-white font-bold shadow-sm shadow-blue-500/30' :
                      'text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    {day}
                    {dateIsToday && <span className="text-[0.5rem] mt-0.5 opacity-80">Today</span>}
                  </button>
                );
              })}
            </div>

            {/* Warning if today selected and many slots are past */}
            {selectedDate && isToday(selectedDate) && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 mb-4">
                <AlertTriangle size={16} className="text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300">Some time slots for today have already passed.</p>
                  <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">Only future time slots will be available for selection.</p>
                </div>
              </div>
            )}

            {selectedDate && (
              <button onClick={() => { setStep(2); setSelectedTime(''); setBookingError(''); }} className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2">
                Select Time <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}

        {/* Step 2: Time */}
        {step === 2 && (
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Available Time Slots</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              {selectedDate}
              {isToday(selectedDate) && ' (Today)'}
              {availableSlots.length === 0 && ' — No available slots for this date'}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-4">
              {TIME_SLOTS.map(slot => {
                const unavailable = UNAVAILABLE_SLOTS.includes(slot);
                const pastSlot = isToday(selectedDate) && isPastTime(slot);
                const disabled = unavailable || pastSlot;
                const selected = effectiveSelectedTime === slot;
                return (
                  <button
                    key={slot}
                    onClick={() => !disabled && setSelectedTime(slot)}
                    disabled={disabled}
                    className={`py-2.5 rounded-lg border-[1.5px] text-sm font-medium text-center transition-all ${
                      disabled ? 'border-slate-200 dark:border-[var(--border-color)] bg-slate-50 dark:bg-[var(--bg-tertiary)] text-slate-300 dark:text-slate-600 cursor-not-allowed line-through' :
                      selected ? 'border-blue-500 bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm shadow-blue-500/30 font-semibold' :
                      'border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    {slot}
                    {pastSlot && <span className="block text-[0.55rem] line-through mt-0.5 opacity-60">Passed</span>}
                    {unavailable && <span className="block text-[0.55rem] mt-0.5 opacity-60">Booked</span>}
                  </button>
                );
              })}
            </div>

            {availableSlots.length === 0 && (
              <div className="text-center py-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">No available time slots for {isToday(selectedDate) ? 'the rest of today' : 'this date'}.</p>
                <button onClick={() => setStep(1)} className="text-sm text-blue-600 hover:text-blue-700 font-medium">Choose a different date</button>
              </div>
            )}

            {effectiveSelectedTime && (
              <button onClick={() => setStep(3)} className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2">
                Select Type <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}

        {/* Step 3: Consultation Type */}
        {step === 3 && (
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Select Consultation Type</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[
                { type: 'Video' as const, icon: <Video size={28} />, label: 'Video Consultation', desc: 'Consult from anywhere via video call' },
                { type: 'In-Person' as const, icon: <MapPin size={28} />, label: 'In-Person Visit', desc: 'Visit the doctor at their clinic' },
              ].map(opt => (
                <button
                  key={opt.type}
                  onClick={() => setConsultType(opt.type)}
                  className={`p-5 rounded-xl border-2 text-center transition-all duration-200 ${
                    consultType === opt.type
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md shadow-blue-500/10'
                      : 'border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] hover:border-blue-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                    consultType === opt.type ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-[var(--bg-tertiary)] text-slate-500'
                  }`}>{opt.icon}</div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{opt.label}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</div>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(4)} className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2">
              Review <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Review Your Appointment</h3>

            {bookingError && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 mb-4">
                <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">{bookingError}</p>
              </div>
            )}

            <div className="bg-slate-50 dark:bg-[var(--bg-tertiary)] rounded-xl p-5 mb-4 space-y-3">
              <div className="flex items-center gap-3">
                <DoctorImage src={doctor.profileImage} initials={doctor.initials} name={doctor.name} size="md" />
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{doctor.name}</div>
                  <div className="text-xs text-purple-600">{doctor.specialization}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2"><Calendar size={14} className="text-slate-400" /><span className="text-slate-600 dark:text-slate-300">{selectedDate}</span></div>
                <div className="flex items-center gap-2"><Clock size={14} className="text-slate-400" /><span className="text-slate-600 dark:text-slate-300">{selectedTime}</span></div>
                <div className="flex items-center gap-2">{consultType === 'Video' ? <Video size={14} className="text-slate-400" /> : <MapPin size={14} className="text-slate-400" />}<span className="text-slate-600 dark:text-slate-300">{consultType} Consultation</span></div>
              </div>
              <div className="border-t border-slate-200 dark:border-[var(--border-color)] pt-3 flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Consultation Fee</span>
                <span className="font-bold text-lg text-slate-900 dark:text-white">₹{doctor.fee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Platform Fee</span>
                <span className="text-sm text-slate-600 dark:text-slate-300">₹10</span>
              </div>
              <div className="border-t border-slate-200 dark:border-[var(--border-color)] pt-2 flex justify-between">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Total</span>
                <span className="text-lg font-extrabold text-blue-600">₹{doctor.fee + 10}</span>
              </div>
            </div>
            <button
              onClick={handleConfirm}
              disabled={loading}
              className={`w-full py-3 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Confirming...' : 'Confirm Appointment'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
