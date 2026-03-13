import React from 'react';

const FileCard = ({ file, onShare, onCopy, onDownload }) => (
  <div className="glass rounded-2xl p-5">
    <div className="flex items-start justify-between">
      <div>
        <h4 className="text-lg text-slate-100">{file.originalname}</h4>
        <p className="text-xs uppercase tracking-widest text-slate-400">{Math.round(file.size / 1024)} KB</p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs uppercase tracking-widest ${
          file.downloaded ? 'bg-neon-500/20 text-neon-200' : 'bg-electric-500/20 text-electric-200'
        }`}
      >
        {file.downloaded ? 'Destroyed' : 'Active'}
      </span>
    </div>
    <div className="mt-4 flex flex-wrap gap-3">
      <button className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest" onClick={onShare}>
        Share
      </button>
      <button className="btn-accent px-4 py-2 text-xs uppercase tracking-widest" onClick={onCopy}>
        Copy Link
      </button>
      <button
        className="btn-primary px-4 py-2 text-xs uppercase tracking-widest disabled:opacity-40"
        onClick={onDownload}
        disabled={file.downloaded}
      >
        Download
      </button>
    </div>
  </div>
);

export default FileCard;
