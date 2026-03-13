import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import QRCodeDisplay from '../components/QRCodeDisplay';
import SelfDestructAnimation from '../components/SelfDestructAnimation';

const SharePage = () => {
  const { id } = useParams();
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('Active');
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const fetchShare = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`/api/file/share/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setLink(res.data.link);
    };
    fetchShare();
  }, [id]);

  const handleCopy = async () => {
    if (!link) return;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!link) return;
    window.open(link, '_blank', 'noopener,noreferrer');
    setStatus('Downloaded');
    setAnimate(true);
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">File Sharing</div>
        <h2 className="mt-2 text-3xl font-semibold text-white">Secure Share Link</h2>
        <p className="mt-2 text-sm text-slate-400">This link will self-destruct after download.</p>
        <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200">
          Status: {status}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Secure link</div>
          <p className="mt-3 break-all text-sm text-slate-200">{link || 'Generating link...'}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-xl border border-neon-500/50 bg-neon-500/20 px-4 py-2 text-xs uppercase tracking-widest text-neon-300" onClick={handleCopy}>
              Copy Link
            </button>
            <button className="rounded-xl bg-neon-600 px-4 py-2 text-xs uppercase tracking-widest text-white shadow-glow" onClick={handleDownload} disabled={status !== 'Active'}>
              Download
            </button>
            {copied && <span className="text-xs uppercase tracking-widest text-emerald-300">Copied</span>}
            {status !== 'Active' && <span className="text-xs uppercase tracking-widest text-red-300">Link expired</span>}
          </div>
        </div>
        <QRCodeDisplay value={link || 'loading'} />
      </div>
      <SelfDestructAnimation
        active={animate}
        onComplete={() => setStatus('Destroyed')}
      />
    </div>
  );
};

export default SharePage;
