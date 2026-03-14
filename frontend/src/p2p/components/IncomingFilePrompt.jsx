import React from 'react';

const IncomingFilePrompt = ({ file, onAccept, onReject }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
    <div className="glass w-full max-w-md rounded-3xl border border-white/10 p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Incoming File</div>
      <h3 className="mt-2 text-2xl font-semibold text-white">{file?.fileName}</h3>
      <p className="mt-2 text-sm text-slate-400">Size: {Math.round((file?.size || 0) / 1024)} KB</p>
      <div className="mt-6 flex gap-3">
        <button className="btn-primary px-4 py-2 text-xs uppercase tracking-widest" onClick={onAccept}>
          Accept
        </button>
        <button className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest" onClick={onReject}>
          Reject
        </button>
      </div>
    </div>
  </div>
);

export default IncomingFilePrompt;
