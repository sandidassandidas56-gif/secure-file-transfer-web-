import React from 'react';
import DeviceList from './DeviceList';
import ConnectionStatus from './ConnectionStatus';

const DeviceDiscovery = ({ devices, statusLabel, status, pendingRequest, onRequestConnect, connectingDeviceId, connectedDeviceId, onAccept, onDecline }) => (
  <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
    <DeviceList
      devices={devices}
      onRequestConnect={onRequestConnect}
      status={status}
      connectingDeviceId={connectingDeviceId}
      connectedDeviceId={connectedDeviceId}
    />
    <ConnectionStatus status={statusLabel} pendingRequest={pendingRequest} onAccept={onAccept} onDecline={onDecline} />
  </div>
);

export default DeviceDiscovery;
