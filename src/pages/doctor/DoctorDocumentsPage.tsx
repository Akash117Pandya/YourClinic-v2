import { useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Avatar } from '../../components/ui/Avatar';
import { Search, FileText, Eye, Download } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';

const DOCS = [
  { id: '1', name: 'Blood Test Report', patient: 'Sarah Johnson', patientInit: 'SJ', category: 'Lab Reports', date: 'Aug 28, 2026', fileType: 'PDF' },
  { id: '2', name: 'ECG Report', patient: 'Rahul Verma', patientInit: 'RV', category: 'Lab Reports', date: 'Aug 25, 2026', fileType: 'PDF' },
  { id: '3', name: 'MRI Scan', patient: 'Priya Gupta', patientInit: 'PG', category: 'MRI / CT', date: 'Aug 20, 2026', fileType: 'PDF' },
  { id: '4', name: 'X-Ray Left Knee', patient: 'Amit Sharma', patientInit: 'AS', category: 'X-Rays', date: 'Aug 15, 2026', fileType: 'PDF' },
];

export function DoctorDocumentsPage() {
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState<typeof DOCS[0] | null>(null);
  const { addToast } = useToast();

  const filtered = DOCS.filter(d => !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.patient.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <PageHeader title="Patient Documents" subtitle={`${DOCS.length} documents from patients`} />

      <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border-[1.5px] border-slate-200 bg-white mb-5 focus-within:border-blue-400 transition-all">
        <Search size={18} className="text-slate-400" />
        <input type="text" placeholder="Search documents or patients..." className="bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400 w-full" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Document</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Patient</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Date</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(doc => (
              <tr key={doc.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center"><FileText size={16} className="text-blue-600" /></div>
                    <div><div className="font-semibold text-sm text-slate-800">{doc.name}</div><div className="text-xs text-slate-400">{doc.fileType}</div></div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2"><Avatar initials={doc.patientInit} size="xs" color="teal" /><span className="text-sm text-slate-700">{doc.patient}</span></div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{doc.category}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{doc.date}</td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-1">
                    <button onClick={() => setPreview(doc)} className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Eye size={16} /></button>
                    <button onClick={() => addToast('Download started')} className="p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"><Download size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.name || ''}>
        {preview && (
          <div>
            <div className="bg-slate-50 rounded-xl p-8 text-center mb-4">
              <FileText size={48} className="text-blue-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">Document preview</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div><span className="text-slate-500">Patient:</span> <span className="font-medium">{preview.patient}</span></div>
              <div><span className="text-slate-500">Category:</span> <span className="font-medium">{preview.category}</span></div>
              <div><span className="text-slate-500">Date:</span> <span className="font-medium">{preview.date}</span></div>
              <div><span className="text-slate-500">Type:</span> <span className="font-medium">{preview.fileType}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { addToast('Download started'); setPreview(null); }} className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">Download</button>
              <button onClick={() => setPreview(null)} className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Close</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
