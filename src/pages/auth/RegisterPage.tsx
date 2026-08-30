import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Eye, EyeOff, ArrowRight, ArrowLeft, User, Stethoscope, Upload, Check } from 'lucide-react';

type Step = 'credentials' | 'role' | 'patient-form' | 'doctor-form';

export function RegisterPage() {
  const [step, setStep] = useState<Step>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'patient' | 'doctor' | ''>('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Patient fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');

  // Doctor fields
  const [specialization, setSpecialization] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [clinic, setClinic] = useState('');
  const [certFile, setCertFile] = useState('');

  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleCredentials = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Email is required.'); return; }
    if (!email.includes('@')) { setError('Enter a valid email address.'); return; }
    if (password.length < 3) { setError('Password must be at least 3 characters.'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setStep('role');
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) { setError('Full name is required.'); return; }
    if (!phone.trim()) { setError('Phone number is required.'); return; }
    if (role === 'doctor' && !specialization) { setError('Specialization is required.'); return; }

    setLoading(true);
    setTimeout(() => {
      const data = role === 'doctor'
        ? { name, email, phone, password, specialization, qualification, experience: Number(experience), clinic }
        : { name, email, phone, dob, password, gender: 'Female' };

      const result = register(data, role as 'patient' | 'doctor');
      setLoading(false);

      if (result.success) {
        addToast(role === 'doctor' ? 'Doctor account created! Pending verification.' : 'Account created successfully!');
        navigate(role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
      } else {
        setError(result.error || 'Registration failed.');
      }
    }, 800);
  };

  const renderCredentials = () => (
    <form onSubmit={handleCredentials} className="auth-glass-form">
      <div className="form-group" style={{animationDelay: '.2s'}}>
        <label className="form-label">Email</label>
        <input type="email" className="form-input" placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} autoFocus />
      </div>
      <div className="form-group" style={{animationDelay: '.26s'}}>
        <label className="form-label">Create Password</label>
        <div className="auth-pw-wrap">
          <input type={showPassword ? 'text' : 'password'} className="form-input" placeholder="Create a password" value={password} onChange={e => { setPassword(e.target.value); setError(''); }} />
          <button type="button" className="auth-pw-toggle" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>
      <div className="form-group" style={{animationDelay: '.32s'}}>
        <label className="form-label">Confirm Password</label>
        <div className="auth-pw-wrap">
          <input type={showPassword ? 'text' : 'password'} className="form-input" placeholder="Confirm your password" value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError(''); }} />
        </div>
      </div>
      <button type="submit" className="auth-glass-btn" style={{animationDelay: '.4s'}}>
        Continue <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} />
      </button>
    </form>
  );

  const renderRoleSelection = () => (
    <div>
      <p className="text-white/60 text-sm mb-4">What type of account are you creating?</p>
      <div className="auth-role-selector">
        <div className={`auth-role-card ${role === 'patient' ? 'active' : ''}`} onClick={() => setRole('patient')}>
          <div className="auth-role-icon">🏥</div>
          <div className="auth-role-title">Patient</div>
          <div className="auth-role-desc">Find doctors, manage appointments, and keep your medical records.</div>
        </div>
        <div className={`auth-role-card ${role === 'doctor' ? 'active' : ''}`} onClick={() => setRole('doctor')}>
          <div className="auth-role-icon">👨‍⚕️</div>
          <div className="auth-role-title">Doctor</div>
          <div className="auth-role-desc">Manage patients, appointments, consultations, and your profile.</div>
        </div>
      </div>
      {role && (
        <button className="auth-glass-btn" onClick={() => setStep(role === 'patient' ? 'patient-form' : 'doctor-form')}>
          Continue as {role === 'patient' ? 'Patient' : 'Doctor'} <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} />
        </button>
      )}
    </div>
  );

  const renderPatientForm = () => (
    <form onSubmit={handleRegister} className="auth-glass-form">
      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input type="text" className="form-input" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} autoFocus />
      </div>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input type="email" className="form-input" value={email} disabled />
      </div>
      <div className="form-group">
        <label className="form-label">Phone Number</label>
        <input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Date of Birth</label>
        <input type="date" className="form-input" value={dob} onChange={e => setDob(e.target.value)} />
      </div>
      <div className="flex gap-3">
        <button type="button" className="auth-glass-btn" style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',boxShadow:'none'}} onClick={() => setStep('role')}>
          <ArrowLeft size={18} /> Back
        </button>
        <button type="submit" className="auth-glass-btn flex-1" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'} <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} />
        </button>
      </div>
    </form>
  );

  const renderDoctorForm = () => (
    <form onSubmit={handleRegister} className="auth-glass-form" style={{gap: '14px'}}>
      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input type="text" className="form-input" placeholder="Dr. Your Name" value={name} onChange={e => setName(e.target.value)} autoFocus />
      </div>
      <div className="form-group">
        <label className="form-label">Phone Number</label>
        <input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Specialization</label>
        <select className="form-select" value={specialization} onChange={e => setSpecialization(e.target.value)}>
          <option value="">Select specialization</option>
          <option>Cardiology</option><option>Orthopedics</option><option>Dermatology</option>
          <option>General Medicine</option><option>Neurology</option><option>Pediatrics</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Qualification</label>
        <input type="text" className="form-input" placeholder="e.g. MD, MBBS" value={qualification} onChange={e => setQualification(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Years of Experience</label>
        <input type="number" className="form-input" placeholder="e.g. 10" value={experience} onChange={e => setExperience(e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Clinic / Hospital</label>
        <input type="text" className="form-input" placeholder="Hospital name" value={clinic} onChange={e => setClinic(e.target.value)} />
      </div>
      <div>
        <label className="form-label">Medical Credentials</label>
        <div className="auth-glass-upload" onClick={() => setCertFile('certificate.pdf')}>
          <div className="auth-glass-upload-icon"><Upload size={24} /></div>
          <div className="auth-glass-upload-title">{certFile ? certFile : 'Upload Certificate'}</div>
          <div className="auth-glass-upload-desc">Medical degree, registration certificate</div>
        </div>
      </div>
      {role === 'doctor' && (
        <div className="auth-verify-badge"><Clock size={14} /> Verification Pending</div>
      )}
      <div className="flex gap-3">
        <button type="button" className="auth-glass-btn" style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.15)',boxShadow:'none'}} onClick={() => setStep('role')}>
          <ArrowLeft size={18} /> Back
        </button>
        <button type="submit" className="auth-glass-btn flex-1" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit for Verification'} <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} />
        </button>
      </div>
    </form>
  );

  return (
    <div className="auth-screen">
      <div className="auth-bg" />
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />
      <div className="auth-orb auth-orb-4" />

      <div className="auth-scene">
        <div className="auth-doctor-scene">
          <div className="auth-doctor-glow" />
          <svg className="auth-doctor-svg" viewBox="0 0 320 360" fill="none">
            <circle cx="160" cy="80" r="32" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
            <path d="M128 112 Q160 128 192 112 L196 240 Q160 256 124 240 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
            <rect x="148" y="120" width="24" height="40" rx="4" fill="rgba(255,255,255,0.2)"/>
            <circle cx="160" cy="76" r="26" fill="rgba(200,200,220,0.3)"/>
            <path d="M145 130 Q130 160 140 190" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <circle cx="140" cy="194" r="6" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
            <rect x="175" y="150" width="40" height="56" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
            <path d="M183 170 L207 170 M183 180 L200 180 M183 190 L204 190" stroke="rgba(100,200,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="148" y1="240" x2="140" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
            <line x1="172" y1="240" x2="180" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
          </svg>
        </div>
        <div className="auth-scene-brand">
          <h1 className="auth-scene-title">Start Your <span>Healthcare Journey</span></h1>
          <p className="auth-scene-subtitle">Create your account and connect with India's best healthcare professionals.</p>
        </div>
        <div className="auth-scene-stats">
          <div className="auth-scene-stat"><div className="auth-scene-stat-num">100%</div><div className="auth-scene-stat-label">Verified</div></div>
          <div className="auth-scene-stat"><div className="auth-scene-stat-num">256-bit</div><div className="auth-scene-stat-label">Encrypted</div></div>
          <div className="auth-scene-stat"><div className="auth-scene-stat-num">24/7</div><div className="auth-scene-stat-label">Support</div></div>
        </div>
      </div>

      <div className="auth-glass">
        <div className="auth-glass-panel">
          <div className="auth-glass-logo">
            <div className="auth-glass-logo-icon"><Stethoscope size={24} /></div>
            <div className="auth-glass-logo-text">Your Clinic</div>
          </div>

          <div className="auth-glass-heading">
            <h2>Create your account</h2>
            <p>Start managing your healthcare in one place.</p>
          </div>

          <div className={`auth-glass-error ${error ? 'show' : ''}`}>{error}</div>

          {step === 'credentials' && renderCredentials()}
          {step === 'role' && renderRoleSelection()}
          {step === 'patient-form' && renderPatientForm()}
          {step === 'doctor-form' && renderDoctorForm()}

          <div className="auth-glass-toggle mt-4">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}


