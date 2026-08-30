import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { Avatar, Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import {
  Video, VideoOff, Mic, MicOff, Phone, MessageSquare, FileText,
  ChevronLeft, Send, X
} from 'lucide-react';

export function ConsultationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appointments } = useApp();
  const { user } = useAuth();
  const { addToast } = useToast();
  const apt = appointments.find(a => a.id === id);

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{from:string;text:string}>>([
    { from: 'doctor', text: 'Hello! How are you feeling today?' },
    { from: 'patient', text: 'I\'m doing better, thank you doctor.' },
  ]);
  const [endConfirm, setEndConfirm] = useState(false);
  const [consultNotes, setConsultNotes] = useState('');

  const isDoctor = user?.role === 'doctor';

  if (!apt) return <div className="text-center py-20"><h2>Consultation not found</h2></div>;

  const handleEnd = () => {
    addToast('Consultation ended');
    setEndConfirm(false);
    navigate(isDoctor ? '/doctor/dashboard' : '/patient/dashboard');
  };

  const sendMessage = () => {
    if (!chatMsg.trim()) return;
    setChatMessages(prev => [...prev, { from: isDoctor ? 'doctor' : 'patient', text: chatMsg }]);
    setChatMsg('');
  };

  return (
    <div className="animate-fade-in">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-3">
          <Badge variant="success">● Live</Badge>
          <span className="text-sm font-semibold text-slate-700">{isDoctor ? `Consultation with ${apt.patientName}` : `Consultation with ${apt.doctorName}`}</span>
        </div>
        <span className="text-sm text-slate-500">{apt.time}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{height: 'calc(100vh - 160px)'}}>
        {/* Main video area */}
        <div className="lg:col-span-2 flex flex-col">
          {/* Main video */}
          <div className="flex-1 bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center min-h-[300px]">
            <div className="text-center text-white/50">
              {isDoctor ? (
                <div>
                  <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl font-bold text-blue-400">{apt.patientName?.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <p className="text-sm">{apt.patientName}</p>
                </div>
              ) : (
                <div>
                  <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl font-bold text-blue-400">{apt.doctorInitials}</span>
                  </div>
                  <p className="text-sm">{apt.doctorName}</p>
                  <p className="text-xs text-blue-400">{apt.doctorSpecialty}</p>
                </div>
              )}
            </div>

            {/* Self video (PiP) */}
            <div className="absolute bottom-4 right-4 w-40 h-28 bg-slate-800 rounded-xl border-2 border-white/20 flex items-center justify-center overflow-hidden">
              {camOn ? (
                <span className="text-white/40 text-xs">Your Camera</span>
              ) : (
                <VideoOff size={20} className="text-white/30" />
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 py-4">
            <button onClick={() => setMicOn(!micOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${micOn ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-red-500 text-white'}`}>
              {micOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <button onClick={() => setCamOn(!camOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${camOn ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-red-500 text-white'}`}>
              {camOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>
            <button onClick={() => setChatOpen(!chatOpen)} className="w-12 h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-slate-200 transition-all">
              <MessageSquare size={20} />
            </button>
            <button onClick={() => setDocsOpen(!docsOpen)} className="w-12 h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-slate-200 transition-all">
              <FileText size={20} />
            </button>
            <button onClick={() => setEndConfirm(true)} className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-all shadow-lg shadow-red-500/25">
              <Phone size={20} className="rotate-[135deg]" />
            </button>
          </div>
        </div>

        {/* Side panel */}
        <div className="flex flex-col gap-4 overflow-hidden">
          {/* Info */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <Avatar initials={isDoctor ? (apt.patientName?.split(' ').map(n=>n[0]).join('') || 'P') : apt.doctorInitials} size="md" color="blue" />
              <div>
                <div className="font-bold text-sm text-slate-900">{isDoctor ? apt.patientName : apt.doctorName}</div>
                <div className="text-xs text-slate-500">{isDoctor ? 'Patient' : apt.doctorSpecialty}</div>
              </div>
            </div>
          </div>

          {/* Chat */}
          {chatOpen && (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">Chat</span>
                <button onClick={() => setChatOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`max-w-[80%] ${msg.from === (isDoctor ? 'doctor' : 'patient') ? 'ml-auto' : ''}`}>
                    <div className={`px-3 py-2 rounded-xl text-sm ${
                      msg.from === (isDoctor ? 'doctor' : 'patient')
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-700 rounded-bl-sm'
                    }`}>{msg.text}</div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-slate-100 flex gap-2">
                <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400" placeholder="Type a message..." />
                <button onClick={sendMessage} className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"><Send size={16} /></button>
              </div>
            </div>
          )}

          {/* Documents Panel */}
          {docsOpen && (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">Documents</span>
                <button onClick={() => setDocsOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="p-3 space-y-2">
                {(apt.documents || []).map((doc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                    <FileText size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">{doc}</span>
                  </div>
                ))}
                {(!apt.documents || apt.documents.length === 0) && <p className="text-xs text-slate-400 text-center py-4">No documents</p>}
              </div>
            </div>
          )}

          {/* Doctor notes (visible to doctor) */}
          {isDoctor && !chatOpen && !docsOpen && (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100">
                <span className="font-bold text-sm text-slate-900">Consultation Notes</span>
              </div>
              <textarea
                value={consultNotes}
                onChange={e => setConsultNotes(e.target.value)}
                className="flex-1 p-4 text-sm text-slate-700 resize-none focus:outline-none"
                placeholder="Write consultation notes..."
              />
              <div className="p-3 border-t border-slate-100">
                <button onClick={() => addToast('Notes saved')} className="w-full py-2 rounded-lg text-sm font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">Save Notes</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* End confirmation */}
      <Modal open={endConfirm} onClose={() => setEndConfirm(false)} title="End Consultation">
        <p className="text-sm text-slate-600 mb-5">Are you sure you want to end this consultation?</p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setEndConfirm(false)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Continue</button>
          <button onClick={handleEnd} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">End Consultation</button>
        </div>
      </Modal>
    </div>
  );
}
