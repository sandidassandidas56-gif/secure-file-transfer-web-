import React from 'react';

const ActivityLogTable = ({ logs }) => (
  <div className="glass rounded-2xl p-6">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-xl text-white">Activity Logs</h3>
      <span className="text-xs uppercase tracking-widest text-slate-400">Last 30 days</span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="text-xs uppercase tracking-widest text-slate-400">
          <tr>
            <th className="py-2">File</th>
            <th>Downloaded By</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => {
            const date = new Date(log.timestamp);
            return (
              <tr key={log._id} className="border-t border-white/5">
                <td className="py-3">{log.filename}</td>
                <td>{log.downloaderName || 'Unknown'}</td>
                <td>{date.toLocaleDateString()}</td>
                <td>{date.toLocaleTimeString()}</td>
                <td className="text-neon-200">Destroyed</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default ActivityLogTable;
