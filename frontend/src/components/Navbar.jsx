import React from 'react';
import ProfileAvatar from './ProfileAvatar';

const Navbar = ({ onToggleSidebar, user }) => (
  <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-cyber-900/80 px-6 py-4 backdrop-blur-xl">
    <div className="flex items-center gap-3">
      <button
        className="btn-secondary px-4 py-2 text-xs uppercase tracking-[0.2em]"
        onClick={onToggleSidebar}
        type="button"
      >
        Toggle Menu
      </button>
      <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 md:flex">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-electric-400" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          className="w-64 bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
          placeholder="Search files, users, logs"
        />
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="text-right">
        <div className="text-xs uppercase tracking-widest text-slate-400">Secure Session</div>
        <div className="text-sm text-white">{user?.fullName || user?.username || 'Operator'}</div>
      </div>
      <ProfileAvatar src={user?.profilePicture} size={40} />
      <div className="h-2 w-2 rounded-full bg-electric-500 shadow-glow" />
    </div>
  </div>
);

export default Navbar;
