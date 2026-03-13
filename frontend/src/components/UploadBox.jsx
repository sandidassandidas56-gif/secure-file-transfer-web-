import React, { useState } from 'react';
import axios from 'axios';

const UploadBox = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleUpload = async () => {
    if (!file) return;
    setStatus('');
    setError('');
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('/api/file/upload', formData, {
        headers: { Authorization: `Bearer ${token}` },
        onUploadProgress: (evt) => {
          const total = evt.total || 1;
          setProgress(Math.round((evt.loaded * 100) / total));
        }
      });
      setStatus('Upload complete.');
      onUploadSuccess(res.data);
      setFile(null);
      setProgress(0);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="glass scan-grid rounded-3xl border border-neon-500/30 p-6">
      <div className="mb-3 text-xs uppercase tracking-[0.3em] text-slate-400">Secure Upload</div>
      <h3 className="text-2xl font-semibold text-white">Drop a file to encrypt and scan</h3>
      <p className="mt-2 text-sm text-slate-400">Files are scanned by ClamAV and encrypted with AES-256.</p>
      <div className="mt-6 flex flex-col gap-4">
        <input type="file" className="input-field" onChange={(e) => setFile(e.target.files[0])} />
        <button
          className="btn-primary w-full px-6 py-3 text-sm uppercase tracking-widest disabled:opacity-50"
          onClick={handleUpload}
          disabled={!file}
        >
          Upload Securely
        </button>
      </div>
      {progress > 0 && (
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-gradient-to-r from-electric-400 via-halo-400 to-neon-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-2 text-xs uppercase tracking-widest text-slate-400">{progress}%</div>
        </div>
      )}
      {status && <p className="mt-3 text-sm text-electric-200">{status}</p>}
      {error && <p className="mt-3 text-sm text-neon-200">{error}</p>}
    </div>
  );
};

export default UploadBox;
