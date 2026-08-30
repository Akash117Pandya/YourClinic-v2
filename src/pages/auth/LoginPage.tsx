import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Eye, EyeOff, ArrowRight, Stethoscope, Shield, Clock, Users, Heart } from 'lucide-react';

export function LoginPage() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!userId.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login(userId, password);
      setLoading(false);
      if (result.success) {
        addToast('Welcome back!');
        const stored = localStorage.getItem('yc-auth');
        if (stored) {
          const user = JSON.parse(stored);
          navigate(user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
        }
      } else {
        setError(result.error || 'Login failed.');
      }
    }, 600);
  };

  return (
    <div className="auth-screen">
      {/* Full-screen gradient background */}
      <div className="auth-bg" />
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />
      <div className="auth-orb auth-orb-4" />

      {/* Left panel - branding */}
      <div className="auth-scene">
        <div className="auth-doctor-scene">
          <div className="auth-doctor-glow" />
          <svg className="auth-doctor-svg" viewBox="0 0 320 360" fill="none">
            {/* Doctor figure */}
            <circle cx="160" cy="80" r="32" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
            <path d="M128 112 Q160 128 192 112 L196 240 Q160 256 124 240 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
            <rect x="148" y="120" width="24" height="40" rx="4" fill="rgba(255,255,255,0.2)"/>
            <circle cx="160" cy="76" r="26" fill="rgba(200,200,220,0.3)"/>
            {/* Stethoscope */}
            <path d="M145 130 Q130 160 140 190" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <circle cx="140" cy="194" r="6" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"/>
            {/* Tablet */}
            <rect x="175" y="150" width="40" height="56" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
            <path d="M183 170 L207 170 M183 180 L200 180 M183 190 L204 190" stroke="rgba(100,200,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            {/* Pulse line on tablet */}
            <path d="M185 200 L190 195 L195 205 L200 198 L205 202" stroke="rgba(100,255,200,0.6)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            {/* Legs */}
            <line x1="148" y1="240" x2="140" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
            <line x1="172" y1="240" x2="180" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
          </svg>
        </div>
        <div className="auth-scene-brand">
          <h1 className="auth-scene-title">Healthcare, <span>connected.</span></h1>
          <p className="auth-scene-subtitle">Find trusted doctors, manage appointments, and keep your medical information in one place.</p>
        </div>
        <div className="auth-scene-stats">
          <div className="auth-scene-stat">
            <div className="auth-scene-stat-num">500+</div>
            <div className="auth-scene-stat-label">Doctors</div>
          </div>
          <div className="auth-scene-stat">
            <div className="auth-scene-stat-num">10K+</div>
            <div className="auth-scene-stat-label">Patients</div>
          </div>
          <div className="auth-scene-stat">
            <div className="auth-scene-stat-num">50K+</div>
            <div className="auth-scene-stat-label">Consultations</div>
          </div>
        </div>
      </div>

      {/* Right panel - glass login form */}
      <div className="auth-glass">
        <div className="auth-glass-panel">
          <div className="auth-glass-logo">
            <div className="auth-glass-logo-icon"><Stethoscope size={24} /></div>
            <div className="auth-glass-logo-text">Your Clinic</div>
          </div>

          <div className="auth-glass-heading">
            <h2>Welcome back</h2>
            <p>Sign in to continue your healthcare journey.</p>
          </div>

          <div className={`auth-glass-error ${error ? 'show' : ''}`}>{error}</div>

          <form onSubmit={handleSubmit} className="auth-glass-form">
            <div className="form-group">
              <label className="auth-glass-form form-label">User ID / Email</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your User ID"
                value={userId}
                onChange={e => { setUserId(e.target.value); setError(''); }}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="auth-pw-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                />
                <button type="button" className="auth-pw-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="auth-form-row">
              <label className="auth-remember">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                Remember me
              </label>
              <Link to="/forgot-password" className="auth-forgot">Forgot password?</Link>
            </div>

            <button type="submit" className={`auth-glass-btn ${loading ? 'loading' : ''}`} disabled={loading}>
              <span className="btn-text">Sign In <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} /></span>
              <div className="btn-spinner" />
            </button>
          </form>

          <div className="auth-glass-divider">or</div>

          <div className="auth-glass-toggle">
            Don't have an account?{' '}
            <Link to="/register">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
