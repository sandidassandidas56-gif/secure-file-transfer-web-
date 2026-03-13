import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ActivityLogTable from '../components/ActivityLogTable';

const ActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLogs(res.data);
    };
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Activity Center</div>
        <h2 className="mt-2 text-3xl font-semibold text-white">Download Intelligence</h2>
        <p className="mt-2 text-sm text-slate-400">Track every secure delivery and verify destruction status.</p>
      </div>
      <ActivityLogTable logs={logs} />
    </div>
  );
};

export default ActivityLogsPage;
