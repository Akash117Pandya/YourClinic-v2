import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ArrowRight, CheckCircle } from 'lucide-react';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };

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
            <circle cx="160" cy="76" r="26" fill="rgba(200,200,220,0.3)"/>
            <rect x="175" y="150" width="40" height="56" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
            <path d="M183 170 L207 170 M183 180 L200 180 M183 190 L204 190" stroke="rgba(100,200,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="148" y1="240" x2="140" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
            <line x1="172" y1="240" x2="180" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
          </svg>
        </div>
        <div className="auth-scene-brand">
          <h1 className="auth-scene-title">Reset Your <span>Password</span></h1>
          <p className="auth-scene-subtitle">Don't worry, we'll help you get back into your account.</p>
        </div>
      </div>

      <div className="auth-glass">
        <div className="auth-glass-panel">
          <div className="auth-glass-logo">
            <div className="auth-glass-logo-icon"><Stethoscope size={24} /></div>
            <div className="auth-glass-logo-text">Your Clinic</div>
          </div>

          {!sent ? (
            <>
              <div className="auth-glass-heading">
                <h2>Forgot password?</h2>
                <p>Enter your email or User ID and we'll send you recovery instructions.</p>
              </div>
              <form onSubmit={handleSubmit} className="auth-glass-form">
                <div className="form-group">
                  <label className="form-label">Email / User ID</label>
                  <input type="text" className="form-input" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} autoFocus />
                </div>
                <button type="submit" className={`auth-glass-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                  <span className="btn-text">Continue <ArrowRight size={18} style={{display:'inline',verticalAlign:'middle',marginLeft:4}} /></span>
                  <div className="btn-spinner" />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Check your email</h2>
              <p className="text-white/50 text-sm mb-6">If an account exists with <strong className="text-white/70">{email}</strong>, password recovery instructions will be sent.</p>
              <Link to="/login" className="auth-glass-btn inline-block text-center">
                Back to Sign In
              </Link>
            </div>
          )}

          <div className="auth-glass-toggle mt-4">
            Remember your password?{' '}
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
