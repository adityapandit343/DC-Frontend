import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';
import { mapLoginUser } from '../services/mappers';
import { Stethoscope, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ emailOrPhoneNumber: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setIsLoading(true);
    try {
      const data = new FormData(); data.append('emailOrPhoneNumber', formData.emailOrPhoneNumber); data.append('password', formData.password);
      const response = await authAPI.login(data);
      if (response.data.status && response.data.data) {
        const user = mapLoginUser(response.data.data); login(user, response.data.token || '');
        navigate(user.role.toLowerCase() === 'admin' ? '/admin/dashboard' : '/dashboard');
      } else setError(response.data.message || 'Login failed');
    } catch { setError('An error occurred during login'); } finally { setIsLoading(false); }
  };

  return <main className="login-page"><div className="login-showcase"><div className="showcase-inner"><div className="brand-lockup"><div className="brand-symbol"><Stethoscope size={22} /></div><span>MediDesk</span></div><div className="showcase-copy"><div className="eyebrow light"><span className="live-dot" /> Built for better care</div><h1>Make every patient moment <em>matter.</em></h1><p>One calm, connected workspace for modern practices to coordinate care, teams, and outcomes.</p></div><div className="showcase-footer"><ShieldCheck size={17} /><span>Trusted workspace for healthcare teams</span></div></div></div><section className="login-panel"><div className="login-form-wrap"><div className="mobile-brand"><div className="brand-symbol"><Stethoscope size={20} /></div><span>MediDesk</span></div><div className="form-heading"><span className="eyebrow">Welcome back</span><h2>Sign in to your workspace</h2><p>Access your practice dashboard and keep care moving.</p></div>{error && <div className="login-error"><AlertCircle size={18} /><span>{error}</span></div>}<form onSubmit={handleSubmit} className="login-form"><label>Email or phone number<div className="input-wrap"><Mail size={18} /><input value={formData.emailOrPhoneNumber} onChange={(e) => setFormData({ ...formData, emailOrPhoneNumber: e.target.value })} placeholder="you@practice.com" /></div></label><label>Password<div className="input-wrap"><Lock size={18} /><input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="Enter your password" /></div></label><div className="form-options"><label className="checkbox-label"><input type="checkbox" /> <span>Remember me</span></label><a href="#forgot">Forgot password?</a></div><button className="login-button" type="submit" disabled={isLoading}>{isLoading ? <div className="loading-ring small" /> : <>Continue to MediDesk <ArrowRight size={17} /></>}</button></form><p className="login-note">By continuing, you agree to MediDesk&apos;s Terms and Privacy Policy.</p></div></section></main>;
}
