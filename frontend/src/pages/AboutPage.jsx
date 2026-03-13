import React from 'react';

const AboutPage = () => (
  <div className="space-y-6">
    <div className="glass rounded-3xl p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">About</div>
      <h2 className="mt-2 text-3xl font-semibold text-white">Hawkins Secure File Exchange</h2>
      <p className="mt-2 text-sm text-slate-400">
        Hawkins Secure File Exchange is a secure file sharing platform designed to protect sensitive files using encryption,
        virus scanning, and self-destructing downloads.
      </p>
    </div>
    <div className="glass rounded-3xl p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Features</div>
      <ul className="mt-4 space-y-2 text-sm text-slate-300">
        <li>Encrypted file transfer</li>
        <li>Self-destructing files</li>
        <li>QR code sharing</li>
        <li>Virus scanning before upload</li>
        <li>Activity tracking</li>
      </ul>
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Team</div>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li>Sandip Das</li>
          <li>Anwesha Dwivedy</li>
          <li>Shirshananda Biswal</li>
        </ul>
      </div>
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">College</div>
        <p className="mt-4 text-sm text-slate-300">Trident Academy of Technology</p>
      </div>
    </div>
    <div className="flex flex-wrap gap-3">
      {['AES-256', 'ClamAV', 'JWT', 'Self-destruct'].map((chip) => (
        <span key={chip} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-300">
          {chip}
        </span>
      ))}
    </div>
  </div>
);

export default AboutPage;
