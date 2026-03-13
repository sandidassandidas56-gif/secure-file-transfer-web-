import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import UploadBox from '../components/UploadBox';
import FileCard from '../components/FileCard';
import ProfileAvatar from '../components/ProfileAvatar';

const DashboardPage = () => {
  const [logs, setLogs] = useState([]);
  const [files, setFiles] = useState([]);
  const [uploadInfo, setUploadInfo] = useState(null);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState('');
  const [vanishIds, setVanishIds] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      const [logsRes, filesRes, userRes] = await Promise.all([
        axios.get('/api/logs', { headers }),
        axios.get('/api/file/mine', { headers }),
        axios.get('/api/user/me', { headers })
      ]);
      setLogs(logsRes.data);
      setFiles(filesRes.data);
      setUser(userRes.data.user);
    };
    fetchData();
  }, [uploadInfo]);

  const handleUploadSuccess = (info) => {
    setUploadInfo(info);
  };

  const totalDownloads = logs.filter((log) => log.action === 'download').length;
  const uniqueFiles = new Set(logs.map((log) => log.filename)).size;

  const buildShareLink = (shareId) => `${window.location.origin}/api/file/download/share/${shareId}`;
  const handleCopyLink = async (fileId) => {
    const link = buildShareLink(fileId);
    await navigator.clipboard.writeText(link);
    setToast('Secure link copied.');
    setTimeout(() => setToast(''), 2000);
  };

  const handleDownload = (shareId) => {
    const link = buildShareLink(shareId);
    window.open(link, '_blank', 'noopener,noreferrer');
    setVanishIds((prev) => new Set(prev).add(shareId));
    setTimeout(() => {
      setFiles((prev) => prev.filter((file) => file.shareId !== shareId));
      setVanishIds((prev) => {
        const next = new Set(prev);
        next.delete(shareId);
        return next;
      });
    }, 650);
    setToast('File delivered. It will burn after download.');
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <div className="space-y-8">
      <div className="glass rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Operator</div>
            <h2 className="mt-2 text-3xl font-semibold text-white">{user?.fullName || user?.username || 'Operator'}</h2>
            <p className="mt-2 text-sm text-slate-400">Secure file sharing dashboard.</p>
          </div>
          <ProfileAvatar src={user?.profilePicture} size={88} />
        </div>
      </div>
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Command Center</div>
        <h2 className="mt-2 text-3xl font-semibold text-white">Secure Operations Overview</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl text-electric-400">{totalDownloads}</div>
            <div className="text-xs uppercase tracking-widest text-slate-400">Downloads</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl text-electric-400">{uniqueFiles}</div>
            <div className="text-xs uppercase tracking-widest text-slate-400">Unique Files</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl text-electric-400">{logs.length}</div>
            <div className="text-xs uppercase tracking-widest text-slate-400">Events</div>
          </div>
        </div>
      </div>

      <UploadBox onUploadSuccess={handleUploadSuccess} />

      {uploadInfo && (
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl text-white">File Ready</h3>
          <p className="mt-2 text-sm text-slate-400">Share the secure link or QR code.</p>
          <button
            className="btn-primary mt-4 px-6 py-3 text-xs uppercase tracking-widest"
            onClick={() => navigate(`/share/${uploadInfo.fileId}`)}
          >
            Open Share Panel
          </button>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {files.map((file) => (
          <div key={file._id} className={vanishIds.has(file.shareId) ? 'opacity-30' : ''}>
            <FileCard
              file={file}
              onShare={() => navigate(`/share/${file._id}`)}
              onCopy={() => handleCopyLink(file.shareId)}
              onDownload={() => handleDownload(file.shareId)}
            />
          </div>
        ))}
      </div>
      {toast && (
        <div className="fixed bottom-6 right-6 rounded-2xl border border-neon-500/40 bg-cyber-800/90 px-4 py-3 text-xs uppercase tracking-widest text-slate-100 shadow-glow">
          {toast}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
