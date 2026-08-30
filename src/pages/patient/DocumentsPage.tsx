import { useState } from 'react';
import { mockDocuments } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import { Search, Upload, FileText, Eye, Trash2, Filter, X } from 'lucide-react';

const CATEGORIES = ['All', 'Lab Reports', 'Prescriptions', 'X-Rays', 'MRI / CT', 'Medical History', 'Other'];

export function DocumentsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewDoc, setPreviewDoc] = useState<typeof mockDocuments[0] | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const { addToast } = useToast();

  const filtered = mockDocuments.filter(d => {
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || d.category === activeCategory;
    return matchSearch && matchCat;
  });

  const handleUpload = () => {
    addToast('Document uploaded successfully!');
    setShowUpload(false);
  };

  const handleDelete = (id: string) => {
    addToast('Document deleted');
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Medical Documents" subtitle={`${mockDocuments.length} documents`}>
        <button onClick={() => setShowUpload(true)} className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm shadow-blue-600/25">
          <Upload size={16} /> Upload
        </button>
      </PageHeader>

      {/* Search */}
      <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border-[1.5px] border-slate-200 bg-white mb-4 focus-within:border-blue-400 transition-all">
        <Search size={18} className="text-slate-400" />
        <input type="text" placeholder="Search documents..." className="bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400 w-full" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setActiveCategory(c)} className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-xs font-medium transition-all whitespace-nowrap ${activeCategory === c ? 'border-blue-500 bg-blue-50 text-blue-700 font-semibold' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Document</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Date</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Size</th>
              <th className="px-5 py-3 text-left text-[0.65rem] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(doc => (
              <tr key={doc.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center"><FileText size={16} className="text-blue-600" /></div>
                    <div>
                      <div className="font-semibold text-sm text-slate-800">{doc.name}</div>
                      <div className="text-xs text-slate-400">{doc.fileType}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{doc.category}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{doc.date}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{doc.size}</td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-1">
                    <button onClick={() => setPreviewDoc(doc)} className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Eye size={16} /></button>
                    <button onClick={() => handleDelete(doc.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3 opacity-30">📄</div>
            <h3 className="font-semibold text-slate-700">No documents found</h3>
            <p className="text-sm text-slate-500 mt-1">Upload your first document to get started.</p>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <Modal open={!!previewDoc} onClose={() => setPreviewDoc(null)} title={previewDoc?.name || ''}>
        {previewDoc && (
          <div>
            <div className="bg-slate-50 rounded-xl p-8 text-center mb-4">
              <FileText size={48} className="text-blue-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">Document preview would appear here</p>
              <p className="text-xs text-slate-400 mt-1">{previewDoc.fileType} · {previewDoc.size}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div><span className="text-slate-500">Category:</span> <span className="font-medium">{previewDoc.category}</span></div>
              <div><span className="text-slate-500">Date:</span> <span className="font-medium">{previewDoc.date}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { addToast('Download started'); setPreviewDoc(null); }} className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">Download</button>
              <button onClick={() => setPreviewDoc(null)} className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Close</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Upload Modal */}
      <Modal open={showUpload} onClose={() => setShowUpload(false)} title="Upload Document">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer">
            <Upload size={32} className="text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-sm text-slate-700">Click to upload</p>
            <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG up to 10MB</p>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Category</label>
            <select className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400">
              {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button onClick={handleUpload} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">Upload Document</button>
        </div>
      </Modal>
    </div>
  );
}
