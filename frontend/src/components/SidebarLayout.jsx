import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import axios from 'axios';

const SidebarLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('/api/user/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(res.data.user);
    };
    fetchUser();
  }, []);

  return (
    <div className="flex min-h-screen bg-cyber-900 text-slate-100">
      <Sidebar open={sidebarOpen} />
      <div className="flex flex-1 flex-col">
        <Navbar user={user} onToggleSidebar={() => setSidebarOpen((open) => !open)} />
        <div className="flex items-center justify-between px-6 py-4">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-500">Secure Operations</div>
          <div className="flex gap-3">
            <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200" onClick={() => navigate('/upload')}>
              Upload
            </button>
            <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200" onClick={() => navigate('/login')}>
              Sign Out
            </button>
          </div>
        </div>
        <div className="px-6 pb-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SidebarLayout;
