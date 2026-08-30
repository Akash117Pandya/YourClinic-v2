import { useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../contexts/ToastContext';
import { Clock, Plus, Trash2 } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface DaySchedule {
  enabled: boolean;
  slots: Array<{ start: string; end: string }>;
}

const defaultSchedule: Record<string, DaySchedule> = {
  Monday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }, { start: '02:00 PM', end: '05:00 PM' }] },
  Tuesday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }, { start: '02:00 PM', end: '05:00 PM' }] },
  Wednesday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }, { start: '02:00 PM', end: '05:00 PM' }] },
  Thursday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }, { start: '02:00 PM', end: '05:00 PM' }] },
  Friday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }, { start: '02:00 PM', end: '05:00 PM' }] },
  Saturday: { enabled: true, slots: [{ start: '09:00 AM', end: '01:00 PM' }] },
  Sunday: { enabled: false, slots: [] },
};

export function DoctorAvailabilityPage() {
  const [schedule, setSchedule] = useState(defaultSchedule);
  const [duration, setDuration] = useState('30');
  const [breakTime, setBreakTime] = useState('30');
  const { addToast } = useToast();

  const toggleDay = (day: string) => {
    setSchedule(prev => ({
      ...prev,
      [day]: { ...prev[day], enabled: !prev[day].enabled, slots: prev[day].enabled ? [] : [{ start: '09:00 AM', end: '01:00 PM' }] },
    }));
  };

  const addSlot = (day: string) => {
    setSchedule(prev => ({
      ...prev,
      [day]: { ...prev[day], slots: [...prev[day].slots, { start: '02:00 PM', end: '05:00 PM' }] },
    }));
  };

  const removeSlot = (day: string, idx: number) => {
    setSchedule(prev => ({
      ...prev,
      [day]: { ...prev[day], slots: prev[day].slots.filter((_, i) => i !== idx) },
    }));
  };

  const handleSave = () => {
    addToast('Availability updated successfully!');
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      <PageHeader title="Manage Availability" subtitle="Set your working hours and appointment settings">
        <button onClick={handleSave} className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-sm shadow-blue-600/25">Save Schedule</button>
      </PageHeader>

      {/* Settings */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
          <label className="text-xs font-semibold text-slate-500 block mb-1.5">Appointment Duration</label>
          <select value={duration} onChange={e => setDuration(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 transition-all">
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
          </select>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
          <label className="text-xs font-semibold text-slate-500 block mb-1.5">Break Between Slots</label>
          <select value={breakTime} onChange={e => setBreakTime(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 transition-all">
            <option value="0">No break</option>
            <option value="10">10 minutes</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
          </select>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Weekly Schedule</h3>
        </div>
        <div className="p-4 space-y-3">
          {DAYS.map(day => (
            <div key={day} className="flex items-center gap-4 p-3.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
              <div className="w-[100px] flex-shrink-0">
                <div className="font-semibold text-sm text-slate-700">{day}</div>
              </div>
              <div className="flex-1">
                {schedule[day].enabled ? (
                  <div className="flex flex-wrap gap-2">
                    {schedule[day].slots.map((slot, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100">
                          {slot.start} — {slot.end}
                        </span>
                        <button onClick={() => removeSlot(day, i)} className="p-1 rounded text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    ))}
                    <button onClick={() => addSlot(day)} className="px-2 py-1 rounded-lg text-xs text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-1"><Plus size={12} /> Add</button>
                  </div>
                ) : (
                  <span className="text-sm text-slate-400">Day off</span>
                )}
              </div>
              <button onClick={() => toggleDay(day)} className={`relative w-11 h-6 rounded-full transition-colors ${schedule[day].enabled ? 'bg-blue-500' : 'bg-slate-300'}`}>
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${schedule[day].enabled ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
