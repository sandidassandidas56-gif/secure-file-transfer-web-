import React from 'react';

const FileUploadBox = ({ selectedFile, onFileSelect, onSend, canSend }) => (
  <div className="glass rounded-3xl border border-neon-500/30 p-6">
    <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Send a file</div>
    <h3 className="mt-2 text-2xl font-semibold text-white">Drop a file to share instantly</h3>
    <p className="mt-2 text-sm text-slate-400">Files move directly between devices. No cloud storage.</p>
    <div className="mt-6 flex flex-col gap-4">
      <input type="file" className="input-field" onChange={(e) => onFileSelect(e.target.files?.[0])} />
      {selectedFile && (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
          {selectedFile.name} ({Math.round(selectedFile.size / 1024)} KB)
        </div>
      )}
      <button className="btn-primary px-6 py-3 text-sm uppercase tracking-widest disabled:opacity-50" onClick={onSend} disabled={!canSend}>
        Send File
      </button>
    </div>
  </div>
);

export default FileUploadBox;
