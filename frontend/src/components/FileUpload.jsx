import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/file/upload', formData, {
        headers: { Authorization: `Bearer ${token}` },
        onUploadProgress: (e) => setProgress(Math.round((e.loaded * 100) / e.total)),
      });
      onUploadSuccess(res.data);
      setFile(null);
      setProgress(0);
      setMessage('Upload complete. Your file is encrypted and ready to share.');
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="upload-drop">
      <div className="subtle">Select a file to encrypt and scan before upload.</div>
      {file && (
        <div className="chip-row">
          <div className="chip">Selected</div>
          <div className="chip">{file.name}</div>
          <div className="chip">{Math.round(file.size / 1024)} KB</div>
        </div>
      )}
      <input type="file" onChange={handleChange} />
      <div className="top-actions">
        <button className="button" onClick={handleUpload} disabled={!file}>Upload Securely</button>
        <button className="button button-secondary" onClick={() => { setFile(null); setProgress(0); }}>Clear</button>
      </div>
      {progress > 0 && (
        <div>
          <div className="progress-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="subtle">{progress}%</div>
        </div>
      )}
      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}
    </div>
  );
};

export default FileUpload;
