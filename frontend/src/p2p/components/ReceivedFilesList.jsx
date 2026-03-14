import React from 'react';

const ReceivedFilesList = ({ files }) => (
  <div className="glass rounded-3xl p-6">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-xl text-white">Received Files</h3>
      <span className="text-xs uppercase tracking-widest text-slate-400">Local downloads</span>
    </div>
    {files.length === 0 ? (
      <div className="text-sm text-slate-400">No files received yet.</div>
    ) : (
      <div className="space-y-3">
        {files.map((file) => (
          <div key={file.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <div className="text-sm text-white">{file.name}</div>
              <div className="text-xs uppercase tracking-widest text-slate-500">{Math.round(file.size / 1024)} KB</div>
            </div>
            <a className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest" href={file.url} download={file.name}>
              Download
            </a>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default ReceivedFilesList;
