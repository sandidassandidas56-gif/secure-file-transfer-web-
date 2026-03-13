import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 12l9-9 9 9" />
        <path d="M9 21V9h6v12" />
      </svg>
    )
  },
  {
    to: '/upload',
    label: 'Upload',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 16V4" />
        <path d="M7 9l5-5 5 5" />
        <path d="M5 20h14" />
      </svg>
    )
  },
  {
    to: '/dashboard',
    label: 'Share',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="6" cy="12" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M8 11l8-4" />
        <path d="M8 13l8 4" />
      </svg>
    )
  },
  {
    to: '/logs',
    label: 'Activity Logs',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h10" />
      </svg>
    )
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c1.5-3.5 12.5-3.5 14 0" />
      </svg>
    )
  },
  {
    to: '/about',
    label: 'About',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 10v6" />
        <path d="M12 7h.01" />
      </svg>
    )
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M10.5 2h3l.6 2.3a7.8 7.8 0 0 1 2 .9l2.2-1.2 2.1 2.1-1.2 2.2c.4.6.7 1.3.9 2l2.3.6v3l-2.3.6a7.8 7.8 0 0 1-.9 2l1.2 2.2-2.1 2.1-2.2-1.2a7.8 7.8 0 0 1-2 .9L13.5 22h-3l-.6-2.3a7.8 7.8 0 0 1-2-.9l-2.2 1.2-2.1-2.1 1.2-2.2a7.8 7.8 0 0 1-.9-2L2 13.5v-3l2.3-.6a7.8 7.8 0 0 1 .9-2L4 5.7 6.1 3.6l2.2 1.2a7.8 7.8 0 0 1 2-.9L10.5 2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }
];

const Sidebar = ({ open }) => (
  <aside
    className={`$${'{'}open ? 'translate-x-0' : '-translate-x-full'${'}'} fixed left-0 top-0 z-30 h-full w-64 border-r border-white/10 bg-cyber-900/95 p-6 transition-transform duration-300 md:relative md:translate-x-0`}
  >
    <div className="mb-10 flex items-center gap-3">
      <div className="h-10 w-10 overflow-hidden rounded-2xl border border-neon-500/40 bg-white/5 shadow-glow">
        <img
          src="https://imagedelivery.net/c2SKP8Bk0ZKw6UDgeeIlbw/45d44a8d-cdb2-4988-886b-5e93fe854b00/public"
          alt="Stranger Things"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div>
        <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Hawkins</div>
        <div className="text-xs text-slate-500">Secure File Exchange</div>
      </div>
    </div>
    <nav className="space-y-2 text-xs uppercase tracking-[0.2em]">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 transition ${
              isActive
                ? 'border-neon-500/50 bg-white/10 text-neon-400'
                : 'text-slate-300 hover:border-electric-500/40 hover:bg-white/5'
            }`
          }
        >
          <span className="text-electric-400">{link.icon}</span>
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
