import React, { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { BrowserQRCodeReader } from '@zxing/browser';

const QRCodeConnection = ({
  code,
  joinCode,
  onCreateCode,
  onJoinCode,
  onJoinCodeChange,
  onScanCode,
  shareUrl,
  error,
  info,
  canPair
}) => {
  const videoRef = useRef(null);
  const readerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState('');

  useEffect(() => {
    if (!scanning) return undefined;
    setScanError('');
    const reader = new BrowserQRCodeReader();
    readerRef.current = reader;
    reader
      .decodeFromVideoDevice(undefined, videoRef.current, (result, error) => {
        if (result) {
          const text = result.getText();
          let codeParam = '';
          try {
            const url = new URL(text);
            codeParam = url.searchParams.get('code') || '';
          } catch (err) {
            codeParam = text.trim();
          }
          if (codeParam) {
            onScanCode?.(codeParam);
            setScanning(false);
            reader.reset();
          } else {
            setScanError('QR did not include a code.');
          }
        }
        if (error && error.name !== 'NotFoundException') {
          setScanError('Camera error.');
        }
      })
      .catch(() => setScanError('Unable to access camera.'));
    return () => {
      reader.reset();
    };
  }, [scanning, onScanCode]);

  return (
    <div className="glass rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl text-white">Pairing</h3>
        <span className="text-xs uppercase tracking-widest text-slate-400">QR + Code</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <button className="btn-primary px-4 py-2 text-xs uppercase tracking-widest" onClick={onCreateCode} disabled={!canPair}>
            Generate Pairing Code
          </button>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
            Share link: {shareUrl || '—'}
          </div>
          <button
            className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest"
            onClick={() => shareUrl && navigator.clipboard.writeText(shareUrl)}
            disabled={!shareUrl}
          >
            Copy Share Link
          </button>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            Code: {code || '—'}
          </div>
          <div className="space-y-3">
            <input
              className="input-field"
              placeholder="Enter code to join"
              value={joinCode}
              onChange={(e) => onJoinCodeChange(e.target.value)}
            />
            <div className="flex flex-wrap gap-3">
              <button className="btn-secondary px-4 py-2 text-xs uppercase tracking-widest" onClick={onJoinCode} disabled={!canPair}>
                Join with Code
              </button>
              <button
                className="btn-accent px-4 py-2 text-xs uppercase tracking-widest"
                onClick={() => setScanning((prev) => !prev)}
                disabled={!canPair}
              >
                {scanning ? 'Stop Scan' : 'Scan QR'}
              </button>
            </div>
            {!canPair && <div className="text-xs uppercase tracking-widest text-neon-200">Signaling offline.</div>}
            {info && <div className="text-xs uppercase tracking-widest text-electric-200">{info}</div>}
            {error && <div className="text-xs uppercase tracking-widest text-neon-200">{error}</div>}
            {scanError && <div className="text-xs uppercase tracking-widest text-neon-200">{scanError}</div>}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
          {code ? (
            <QRCodeCanvas value={shareUrl || code} size={160} bgColor="#0a0d18" fgColor="#ff2d2d" />
          ) : (
            <div className="text-sm text-slate-400">Generate a code to show QR.</div>
          )}
          {scanning && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <video ref={videoRef} className="h-48 w-full object-cover" muted />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRCodeConnection;
