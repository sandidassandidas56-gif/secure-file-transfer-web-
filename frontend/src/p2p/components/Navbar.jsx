import React from 'react';

const Navbar = ({ deviceName, onDeviceNameChange, status, onToggleMenu }) => (
  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-cyber-900/80 px-6 py-4 backdrop-blur-xl">
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onToggleMenu}
        className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-widest text-slate-200 md:hidden"
      >
        Menu
      </button>
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Hawkins Link</div>
        <h1 className="text-2xl font-semibold text-white">Local P2P File Exchange</h1>
      </div>
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-300">
        Status: {status}
      </div>
      <input
        className="input-field w-48"
        value={deviceName}
        onChange={(e) => onDeviceNameChange(e.target.value)}
        placeholder="Device name"
      />
    </div>
  </div>
);

export default Navbar;
