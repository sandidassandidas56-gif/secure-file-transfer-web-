import React from 'react';
import FileUploadBox from './FileUploadBox';
import TransferProgress from './TransferProgress';

const Transfers = ({ selectedFile, onFileSelect, onSend, canSend, transfer }) => (
  <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
    <FileUploadBox selectedFile={selectedFile} onFileSelect={onFileSelect} onSend={onSend} canSend={canSend} />
    <TransferProgress transfer={transfer} />
  </div>
);

export default Transfers;
