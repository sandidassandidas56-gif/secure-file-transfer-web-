import React from 'react';

const ConnectionStatus = ({ status, pendingRequest, onAccept, onDecline }) => (
  <div className="glass rounded-3xl p-6">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-xl text-white">Connection Status</h3>
      <span className="text-xs uppercase tracking-widest text-slate-400">{status}</span>
    </div>
    {pendingRequest ? (
      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
        <div className="text-sm text-white">Incoming request from {pendingRequest.fromName}</div>
        <div className="mt-3 flex gap-3">
          <button className="btn-primary px-4 py-2 text-xs uppercase tracking-widest" onClick={onAccept}>
            Accept
          </button>
          <button className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest" onClick={onDecline}>
            Decline
          </button>
        </div>
      </div>
    ) : (
      <div className="text-sm text-slate-400">No pending requests.</div>
    )}
  </div>
);

export default ConnectionStatus;
