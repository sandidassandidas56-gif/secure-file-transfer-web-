import React from 'react';

const TransferProgress = ({ transfer }) => (
  <div className="glass rounded-3xl p-6">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-xl text-white">Transfer Progress</h3>
      <span className="text-xs uppercase tracking-widest text-slate-400">{transfer.state}</span>
    </div>
    <div className="space-y-2 text-sm text-slate-300">
      <div>File: {transfer.fileName || '—'}</div>
      <div>Speed: {transfer.speed || '0 KB/s'}</div>
    </div>
    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
      <div className="h-full bg-gradient-to-r from-electric-400 via-halo-400 to-neon-500" style={{ width: `${transfer.progress || 0}%` }} />
    </div>
    <div className="mt-2 text-xs uppercase tracking-widest text-slate-400">{transfer.progress || 0}%</div>
  </div>
);

export default TransferProgress;
