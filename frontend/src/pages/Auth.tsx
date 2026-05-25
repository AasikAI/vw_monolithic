import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';
import { toast } from 'react-toastify';

const Auth = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload = mode === 'login' ? { email, password } : { name, email, password };
      const response = await api.post(endpoint, payload);
      setUser(response.data.data.user, response.data.data.token);
      toast.success(`${mode === 'login' ? 'Logged in' : 'Registered'} successfully`);
      navigate('/dashboard');
    } catch (error) {
      toast.error('Authentication failed');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glass">
      <div className="mb-8 flex items-center justify-between gap-4">
        {['login', 'register'].map((tab) => (
          <button key={tab} type="button" onClick={() => setMode(tab as 'login' | 'register')} className={`rounded-full px-6 py-3 text-sm font-semibold transition ${mode === tab ? 'bg-accent text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
            {tab}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === 'register' && (
          <label className="block text-sm text-slate-300">
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-accent" />
          </label>
        )}
        <label className="block text-sm text-slate-300">
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-accent" />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-accent" />
        </label>
        <button type="submit" disabled={loading} className="btn-glass w-full text-center">
          {loading ? 'Processing…' : mode === 'login' ? 'Log in' : 'Create account'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        By continuing you agree to the AutoHaus Showcase terms and privacy policy.
      </p>
    </div>
  );
};

export default Auth;
