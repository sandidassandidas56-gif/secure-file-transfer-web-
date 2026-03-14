import React from 'react';

const DeviceList = ({ devices, onRequestConnect, status, connectingDeviceId, connectedDeviceId }) => (
  <div className="glass rounded-3xl p-6">
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-xl text-white">Nearby Devices</h2>
      <span className="text-xs uppercase tracking-widest text-slate-400">Local network</span>
    </div>
    {devices.length === 0 ? (
      <div className="text-sm text-slate-400">No devices discovered yet.</div>
    ) : (
      <div className="space-y-3">
        {devices.map((device) => (
          <div key={device.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <div className="text-sm text-white">{device.name}</div>
              <div className="text-xs uppercase tracking-widest text-slate-500">{device.status || 'available'}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500">ID: {device.id}</div>
            </div>
            {connectedDeviceId === device.id ? (
              <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-widest text-emerald-200">
                Connected successfully
              </span>
            ) : connectingDeviceId === device.id ? (
              <span className="rounded-full border border-electric-400/40 bg-electric-400/10 px-3 py-1 text-[10px] uppercase tracking-widest text-electric-200">
                Connecting...
              </span>
            ) : status === 'connected' ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-widest text-slate-400">
                Busy
              </span>
            ) : status === 'pairing' || status === 'transferring' ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-widest text-slate-400">
                Wait
              </span>
            ) : (
              <button className="btn-primary px-4 py-2 text-xs uppercase tracking-widest" onClick={() => onRequestConnect(device.id)}>
                Connect
              </button>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
);

export default DeviceList;
