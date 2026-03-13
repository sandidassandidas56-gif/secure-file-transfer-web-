import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="relative min-h-screen bg-cyber-900 text-slate-100">
      <div className="absolute inset-0 scan-grid opacity-30" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12 lg:flex-row lg:items-center">
        <div className="glass w-full rounded-3xl p-10 lg:w-1/2">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Zero-trust delivery</div>
          <h2 className="mt-4 text-4xl font-semibold text-white">Move sensitive files with confidence.</h2>
          <p className="mt-4 text-sm text-slate-400">
            AES encryption, malware scanning, and self-destructing downloads keep your team safe.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {['AES-256', 'ClamAV', 'One-time Access'].map((chip) => (
              <span key={chip} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-300">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="glass w-full rounded-3xl p-10 lg:w-1/2">
          <h3 className="text-2xl font-semibold text-white">Sign in</h3>
          <p className="mt-2 text-sm text-slate-400">Use your secure workspace credentials.</p>
          <form className="mt-6 space-y-4" onSubmit={handleLogin}>
            <input className="input-field" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input
              className="input-field"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="btn-primary w-full px-6 py-3 text-sm uppercase tracking-widest" type="submit">
              Login
            </button>
          </form>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
          <button
            className="btn-secondary mt-6 w-full px-6 py-3 text-xs uppercase tracking-widest"
            onClick={() => navigate('/register')}
            type="button"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
