import React from 'react';
import QRCodeConnection from './QRCodeConnection';

const Pairing = ({ code, joinCode, onCreateCode, onJoinCode, onJoinCodeChange, onScanCode, shareUrl, error, info, canPair }) => (
  <QRCodeConnection
    code={code}
    joinCode={joinCode}
    onCreateCode={onCreateCode}
    onJoinCode={onJoinCode}
    onJoinCodeChange={onJoinCodeChange}
    onScanCode={onScanCode}
    shareUrl={shareUrl}
    error={error}
    info={info}
    canPair={canPair}
  />
);

export default Pairing;
