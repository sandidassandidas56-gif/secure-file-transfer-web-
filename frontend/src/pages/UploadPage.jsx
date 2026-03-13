import React from 'react';
import UploadBox from '../components/UploadBox';

const UploadPage = () => (
  <div className="space-y-6">
    <div className="glass rounded-3xl p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Upload</div>
      <h2 className="mt-2 text-3xl font-semibold text-white">Secure File Upload</h2>
      <p className="mt-2 text-sm text-slate-400">Encrypt, scan, and store your file in seconds.</p>
    </div>
    <UploadBox onUploadSuccess={() => {}} />
  </div>
);

export default UploadPage;
