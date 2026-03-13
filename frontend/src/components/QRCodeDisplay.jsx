import React from 'react';
import QRCode from 'qrcode.react';

const QRCodeDisplay = ({ value }) => (
  <div className="glass flex flex-col items-center justify-center rounded-2xl p-6">
    <div className="mb-3 text-xs uppercase tracking-widest text-slate-400">QR Code</div>
    <QRCode value={value} size={200} fgColor="#c7d2fe" bgColor="transparent" />
  </div>
);

export default QRCodeDisplay;
