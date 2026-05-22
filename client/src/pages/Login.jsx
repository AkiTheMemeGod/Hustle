import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { inputClass, btnPrimary, cardClass } from '../utils/ui';

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@freelanceos.com');
  const [password, setPassword] = useState('admin123');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      sessionStorage.setItem('splash', '1');
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-canvas p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(ellipse 75% 55% at 15% 15%, color-mix(in srgb, var(--accent-soft) 70%, transparent), transparent 50%),
            radial-gradient(ellipse 55% 45% at 85% 85%, color-mix(in srgb, var(--accent) 40%, transparent), transparent 45%)`,
        }}
      />
      <div className={`relative w-full max-w-md ${cardClass} p-8 shadow-brand-lg`}>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">Studio CRM</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-accent">FreelanceOS</h1>
        <p className="mb-8 mt-2 text-sm text-ink-muted">Sign in to your personal business dashboard</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-muted">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-muted">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
            />
          </div>
          <button type="submit" disabled={submitting} className={`w-full ${btnPrimary}`}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
