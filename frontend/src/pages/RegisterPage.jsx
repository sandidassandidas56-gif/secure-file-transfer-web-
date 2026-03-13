import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', { username, password, fullName, email });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="relative min-h-screen bg-cyber-900 text-slate-100">
      <div className="absolute inset-0 scan-grid opacity-30" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12 lg:flex-row lg:items-center">
        <div className="glass w-full rounded-3xl p-10 lg:w-1/2">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Encrypted sharing</div>
          <h2 className="mt-4 text-4xl font-semibold text-white">Create your secure workspace.</h2>
          <p className="mt-4 text-sm text-slate-400">Register to upload, scan, and share files with one-time access links.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {['JWT', 'Bcrypt', 'Audit Logs'].map((chip) => (
              <span key={chip} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-300">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="glass w-full rounded-3xl p-10 lg:w-1/2">
          <h3 className="text-2xl font-semibold text-white">Register</h3>
          <p className="mt-2 text-sm text-slate-400">Use a strong password for access control.</p>
          <form className="mt-6 space-y-4" onSubmit={handleRegister}>
            <input className="input-field" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <input className="input-field" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input-field" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input
              className="input-field"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="btn-primary w-full px-6 py-3 text-sm uppercase tracking-widest" type="submit">
              Create Account
            </button>
          </form>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
          <button
            className="btn-secondary mt-6 w-full px-6 py-3 text-xs uppercase tracking-widest"
            onClick={() => navigate('/login')}
            type="button"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
