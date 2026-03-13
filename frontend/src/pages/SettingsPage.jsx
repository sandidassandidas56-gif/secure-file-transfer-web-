import React from 'react';

const SettingsPage = () => (
  <div className="space-y-6">
    <div className="glass rounded-3xl p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Settings</div>
      <h2 className="mt-2 text-3xl font-semibold text-white">Security Preferences</h2>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest text-slate-400">Account Settings</div>
        {['Change username', 'Change email', 'Change password'].map((label) => (
          <div key={label} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
            <div className="text-sm text-slate-200">{label}</div>
            <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-slate-200">Edit</button>
          </div>
        ))}
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest text-slate-400">Security Settings</div>
        {['Two-factor authentication', 'Enable self-destruct files', 'Download limit per file'].map((label) => (
          <div key={label} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
            <div className="text-sm text-slate-200">{label}</div>
            <div className="h-6 w-12 rounded-full bg-neon-500/20 border border-neon-500/40 relative">
              <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-neon-500 shadow-glow" />
            </div>
          </div>
        ))}
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest text-slate-400">Privacy Settings</div>
        {['Enable activity logging', 'Hide email in shared files'].map((label) => (
          <div key={label} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
            <div className="text-sm text-slate-200">{label}</div>
            <div className="h-6 w-12 rounded-full bg-neon-500/20 border border-neon-500/40 relative">
              <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-neon-500 shadow-glow" />
            </div>
          </div>
        ))}
      </div>
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="text-xs uppercase tracking-widest text-slate-400">File Preferences</div>
        {['Default encryption level', 'Auto delete after download toggle'].map((label) => (
          <div key={label} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
            <div className="text-sm text-slate-200">{label}</div>
            <div className="h-6 w-12 rounded-full bg-neon-500/20 border border-neon-500/40 relative">
              <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-neon-500 shadow-glow" />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="glass rounded-2xl border border-red-500/30 p-6">
      <div className="text-xs uppercase tracking-widest text-red-300">Danger Zone</div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-200">Delete account</div>
          <div className="text-xs text-slate-400">This action is irreversible.</div>
        </div>
        <button className="rounded-xl bg-red-500/20 px-4 py-2 text-xs uppercase tracking-widest text-red-300">Delete</button>
      </div>
    </div>
  </div>
);

export default SettingsPage;
