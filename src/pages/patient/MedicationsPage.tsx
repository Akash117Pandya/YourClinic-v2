import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import { Pill, Clock, CheckCircle, XCircle, Timer, AlertCircle, Calendar, User } from 'lucide-react';

export function MedicationsPage() {
  const { medications, medicationReminders, updateMedicationReminder } = useApp();
  const { addToast } = useToast();
  const [selectedMed, setSelectedMed] = useState<typeof medications[0] | null>(null);
  const today = new Date().toISOString().split('T')[0];

  const todayReminders = medicationReminders.filter(r => r.date === today);
  const taken = todayReminders.filter(r => r.status === 'taken').length;
  const total = todayReminders.length;
  const takenCount = todayReminders.filter(r => r.status === 'taken').length;
  const skippedCount = todayReminders.filter(r => r.status === 'skipped').length;

  const handleReminderAction = (id: string, status: 'taken' | 'skipped' | 'snoozed') => {
    updateMedicationReminder(id, status);
    if (status === 'taken') addToast('Medication marked as taken ✓');
    else if (status === 'skipped') addToast('Medication skipped');
    else addToast('Reminder snoozed for 15 minutes');
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Medications" subtitle={`${medications.filter(m => m.active).length} active medications`} />

      {/* Today's Progress */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900">Today's Schedule</h3>
          <span className="text-sm text-slate-500">{taken}/{total} taken</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full mb-4">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-500" style={{ width: total > 0 ? `${(taken / total) * 100}%` : '0%' }} />
        </div>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1 text-emerald-600"><CheckCircle size={14} /> {takenCount} Taken</span>
          <span className="flex items-center gap-1 text-red-500"><XCircle size={14} /> {skippedCount} Skipped</span>
          <span className="flex items-center gap-1 text-slate-400"><Clock size={14} /> {total - takenCount - skippedCount} Pending</span>
        </div>
      </div>

      {/* Reminder Timeline */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-5">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Medication Timeline</h3>
        </div>
        <div className="p-3 space-y-2">
          {todayReminders.map(reminder => (
            <div key={reminder.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
              reminder.status === 'taken' ? 'border-emerald-200 bg-emerald-50' :
              reminder.status === 'skipped' ? 'border-red-200 bg-red-50' :
              'border-slate-200 bg-white hover:border-blue-300'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                reminder.status === 'taken' ? 'bg-emerald-500 text-white' :
                reminder.status === 'skipped' ? 'bg-red-500 text-white' :
                'bg-slate-100 text-slate-400'
              }`}>
                {reminder.status === 'taken' ? <CheckCircle size={16} /> :
                 reminder.status === 'skipped' ? <XCircle size={16} /> :
                 <Pill size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-slate-900">{reminder.medicationName} {reminder.dosage}</div>
                <div className="text-xs text-slate-500">{reminder.time}</div>
              </div>
              {reminder.status === 'pending' && (
                <div className="flex gap-1.5 flex-shrink-0">
                  <button onClick={() => handleReminderAction(reminder.id, 'taken')} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-white hover:bg-emerald-600 transition-colors">Taken</button>
                  <button onClick={() => handleReminderAction(reminder.id, 'skipped')} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors">Skip</button>
                  <button onClick={() => handleReminderAction(reminder.id, 'snoozed')} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 border border-slate-200 hover:bg-slate-50 transition-colors">Snooze</button>
                </div>
              )}
              {reminder.status !== 'pending' && (
                <Badge variant={reminder.status === 'taken' ? 'success' : 'error'}>{reminder.status}</Badge>
              )}
            </div>
          ))}
          {todayReminders.length === 0 && (
            <div className="text-center py-8">
              <Pill size={32} className="text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-500">No medication reminders for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Active Medications */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Active Medications</h3>
        </div>
        <div className="p-3 space-y-2">
          {medications.filter(m => m.active).map(med => (
            <div key={med.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => setSelectedMed(med)}>
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0"><Pill size={18} className="text-purple-500" /></div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-slate-900">{med.name} <span className="text-slate-400 font-normal">{med.dosage}</span></div>
                <div className="text-xs text-slate-500">{med.frequency} · {med.timing}</div>
              </div>
              <Badge variant="purple">Active</Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Medication Detail Modal */}
      <Modal open={!!selectedMed} onClose={() => setSelectedMed(null)} title="Medication Details">
        {selectedMed && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center"><Pill size={24} className="text-purple-500" /></div>
              <div>
                <div className="font-bold text-lg text-slate-900">{selectedMed.name}</div>
                <div className="text-sm text-slate-500">{selectedMed.dosage}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-50 rounded-xl p-4 text-sm">
              <div><span className="text-slate-500 block text-xs">Frequency</span><span className="font-medium">{selectedMed.frequency}</span></div>
              <div><span className="text-slate-500 block text-xs">Timing</span><span className="font-medium">{selectedMed.timing}</span></div>
              <div><span className="text-slate-500 block text-xs">Start Date</span><span className="font-medium">{selectedMed.startDate}</span></div>
              {selectedMed.endDate && <div><span className="text-slate-500 block text-xs">End Date</span><span className="font-medium">{selectedMed.endDate}</span></div>}
              {selectedMed.prescribedBy && <div className="col-span-2"><span className="text-slate-500 block text-xs">Prescribed by</span><span className="font-medium">{selectedMed.prescribedBy}</span></div>}
            </div>
            {selectedMed.instructions && (
              <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-700">
                <strong>Instructions:</strong> {selectedMed.instructions}
              </div>
            )}
            <button onClick={() => setSelectedMed(null)} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">Close</button>
          </div>
        )}
      </Modal>
    </div>
  );
}
