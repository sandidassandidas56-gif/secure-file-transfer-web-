import React, { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DeviceDiscovery from './components/DeviceDiscovery';
import Pairing from './components/Pairing';
import Transfers from './components/Transfers';
import ReceivedFiles from './components/ReceivedFiles';
import IncomingFilePrompt from './components/IncomingFilePrompt';
import { createSocketService } from './services/socketService';
import { createPeerConnection, handleSignal } from './services/webrtcService';
import { CHUNK_SIZE, formatSpeed } from './services/fileTransferService';
import { decryptChunk, deriveKeyFromCode, encryptChunk } from './utils/crypto';

const SIGNALING_URL =
  import.meta.env.VITE_SIGNALING_URL || `${window.location.protocol}//${window.location.hostname}:5004`;
const PUBLIC_URL = import.meta.env.VITE_PUBLIC_URL || window.location.origin;

const statusLabels = {
  disconnected: 'Disconnected',
  searching: 'Searching for devices',
  pairing: 'Pairing',
  connected: 'Connected',
  transferring: 'Transferring'
};

const P2PApp = () => {
  const [activeTab, setActiveTab] = useState('discovery');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [deviceName, setDeviceName] = useState(() => localStorage.getItem('deviceName') || 'Hawkins-Link');
  const [socketId, setSocketId] = useState('');
  const [devices, setDevices] = useState([]);
  const [pairCode, setPairCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [pendingRequest, setPendingRequest] = useState(null);
  const [status, setStatus] = useState('disconnected');
  const [activeCode, setActiveCode] = useState('');
  const [connectingDeviceId, setConnectingDeviceId] = useState('');
  const [connectedDeviceId, setConnectedDeviceId] = useState('');
  const [isInitiator, setIsInitiator] = useState(false);
  const [pairingError, setPairingError] = useState('');
  const [pairingInfo, setPairingInfo] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [transfer, setTransfer] = useState({ state: 'idle', progress: 0, speed: '0 KB/s', fileName: '' });
  const [receivedFiles, setReceivedFiles] = useState([]);
  const [incomingPrompt, setIncomingPrompt] = useState(null);
  const [aesEnabled] = useState(() => Boolean(window.isSecureContext && window.crypto?.subtle));

  const socketServiceRef = useRef(null);
  const peerRef = useRef(null);
  const channelRef = useRef(null);
  const incomingRef = useRef({ meta: null, chunks: [], received: 0, startTime: 0 });
  const keyRef = useRef(null);
  const readyRef = useRef({ resolve: null, reject: null, timer: null });
  const activeCodeRef = useRef('');
  const isInitiatorRef = useRef(false);
  const deviceNameRef = useRef(deviceName);
  const retryPlainRef = useRef(false);

  useEffect(() => {
    localStorage.setItem('deviceName', deviceName);
    socketServiceRef.current?.register(deviceName);
    deviceNameRef.current = deviceName;
  }, [deviceName]);

  useEffect(() => {
    activeCodeRef.current = activeCode;
  }, [activeCode]);

  useEffect(() => {
    isInitiatorRef.current = isInitiator;
  }, [isInitiator]);

  useEffect(() => {
    socketServiceRef.current?.updateStatus(status);
  }, [status]);

  useEffect(() => {
    const socketService = createSocketService(SIGNALING_URL);
    socketServiceRef.current = socketService;

    socketService.on('connect', () => {
      setSocketId(socketService.socket.id);
      socketService.register(deviceNameRef.current);
      setStatus('searching');
      setPairingError('');
    });

    socketService.on('connect_error', () => {
      setStatus('disconnected');
      setPairingError('Signaling server not reachable.');
    });

    socketService.on('disconnect', () => {
      setStatus('disconnected');
      setDevices([]);
      setActiveCode('');
      setPairCode('');
      setConnectingDeviceId('');
      setConnectedDeviceId('');
      setPendingRequest(null);
      setPairingError('Signaling server disconnected.');
      peerRef.current?.close?.();
      peerRef.current = null;
      channelRef.current = null;
    });

    socketService.on('devices', (list) => {
      setDevices(list.filter((device) => device.id !== socketService.socket.id));
    });

    socketService.on('connect-request', (payload) => {
      setPendingRequest(payload);
    });

    socketService.on('connect-accepted', () => {
      setStatus('pairing');
    });

    socketService.on('connect-declined', () => {
      setStatus('searching');
      setPairCode('');
      setConnectingDeviceId('');
    });

    socketService.on('peer-joined', ({ code }) => {
      if (!activeCodeRef.current) return;
      if (code !== activeCodeRef.current) return;
      if (peerRef.current) return;
      createPeer(isInitiatorRef.current);
    });

    socketService.on('signal', async ({ data }) => {
      await handleSignalMessage(data);
    });

    return () => {
      socketService.disconnect();
    };
  }, []);

  const createPeer = (initiator) => {
    const pc = createPeerConnection({
      isInitiator: initiator,
      onSignal: (data) => socketServiceRef.current?.signal(activeCodeRef.current, data),
      onConnectionState: (state) => {
        if (state === 'connected') {
          setStatus('connected');
          setConnectedDeviceId(connectingDeviceId || pendingRequest?.fromId || '');
          setConnectingDeviceId('');
        }
        if (state === 'disconnected' || state === 'failed' || state === 'closed') {
          setStatus('disconnected');
          setConnectedDeviceId('');
        }
      },
      onDataChannel: setupChannel
    });
    peerRef.current = pc;
  };

  const setupChannel = (channel) => {
    channelRef.current = channel;
    channel.onopen = () => setStatus('connected');
    channel.onclose = () => setStatus('disconnected');
    channel.onmessage = async (event) => {
      if (typeof event.data !== 'string') return;
      const payload = JSON.parse(event.data);

      if (payload.type === 'meta') {
        if (payload.encrypted && !aesEnabled) {
          channel.send(JSON.stringify({ type: 'reject', reason: 'no-crypto' }));
          setTransfer({ state: 'rejected', progress: 0, speed: '0 KB/s', fileName: payload.fileName });
          setStatus('connected');
          return;
        }
        setIncomingPrompt({
          fileName: payload.fileName,
          size: payload.size,
          totalChunks: payload.totalChunks,
          mime: payload.mime,
          encrypted: payload.encrypted
        });
        setTransfer({ state: 'incoming', progress: 0, speed: '0 KB/s', fileName: payload.fileName });
        return;
      }

      if (payload.type === 'ready') {
        if (readyRef.current.resolve) {
          readyRef.current.resolve();
          clearTimeout(readyRef.current.timer);
          readyRef.current.resolve = null;
          readyRef.current.reject = null;
        }
      }

      if (payload.type === 'chunk') {
        const incoming = incomingRef.current;
        if (!incoming.meta) return;
        incoming.chunks[payload.index] = payload;
        incoming.received += 1;
        const progress = Math.round((incoming.received / incoming.meta.totalChunks) * 100);
        const speed = formatSpeed(incoming.received * CHUNK_SIZE, incoming.startTime);
        setTransfer({ state: 'receiving', progress, speed, fileName: incoming.meta.fileName });

        if (incoming.received === incoming.meta.totalChunks) {
          const buffers = [];
          for (const item of incoming.chunks) {
            if (incoming.meta.encrypted && aesEnabled) {
              const decrypted = await decryptChunk(keyRef.current, item);
              buffers.push(decrypted);
            } else {
              buffers.push(Uint8Array.from(atob(item.data), (c) => c.charCodeAt(0)).buffer);
            }
          }
          const blob = new Blob(buffers, { type: incoming.meta.mime });
          const url = URL.createObjectURL(blob);
          setReceivedFiles((prev) => [
            { id: `${Date.now()}-${incoming.meta.fileName}`, name: incoming.meta.fileName, size: incoming.meta.size, url },
            ...prev
          ]);
          setTransfer({ state: 'complete', progress: 100, speed: '0 KB/s', fileName: incoming.meta.fileName });
          setStatus('connected');
          incomingRef.current = { meta: null, chunks: [], received: 0, startTime: 0 };
        }
      }

      if (payload.type === 'reject') {
        setTransfer({ state: 'rejected', progress: 0, speed: '0 KB/s', fileName: transfer.fileName });
        setStatus('connected');
        if (payload.reason === 'no-crypto' && aesEnabled && selectedFile && !retryPlainRef.current) {
          retryPlainRef.current = true;
          sendFile(true);
        }
        if (readyRef.current.reject) {
          readyRef.current.reject(new Error('rejected'));
          clearTimeout(readyRef.current.timer);
          readyRef.current.resolve = null;
          readyRef.current.reject = null;
        }
      }
    };
  };

  const handleSignalMessage = async (data) => {
    if (!peerRef.current) {
      createPeer(false);
    }
    await handleSignal(peerRef.current, data, (payload) => socketServiceRef.current?.signal(activeCodeRef.current, payload));
  };

  const waitForReady = () => new Promise((resolve, reject) => {
    readyRef.current.resolve = resolve;
    readyRef.current.reject = reject;
    readyRef.current.timer = setTimeout(() => {
      if (readyRef.current.reject) {
        readyRef.current.reject(new Error('timeout'));
      }
    }, 10000);
  });

  const sendWithBackpressure = async (payload) => {
    const channel = channelRef.current;
    if (!channel) return;
    if (channel.bufferedAmount > CHUNK_SIZE * 4) {
      channel.bufferedAmountLowThreshold = CHUNK_SIZE * 2;
      await new Promise((resolve) => {
        const handler = () => {
          channel.removeEventListener('bufferedamountlow', handler);
          resolve();
        };
        channel.addEventListener('bufferedamountlow', handler);
      });
    }
    channel.send(payload);
  };

  const requestConnect = (targetId) => {
    setIsInitiator(true);
    setConnectingDeviceId(targetId);
    socketServiceRef.current?.requestConnect(targetId, (response) => {
      if (!response?.ok) return;
      setActiveCode(response.code);
      setPairCode(response.code);
      setStatus('pairing');
    });
  };

  const acceptConnect = () => {
    if (!pendingRequest) return;
    setIsInitiator(false);
    setConnectingDeviceId(pendingRequest.fromId || '');
    setActiveCode(pendingRequest.code);
    setStatus('pairing');
    setPendingRequest(null);
    socketServiceRef.current?.acceptConnect(pendingRequest.code, () => {});
  };

  const declineConnect = () => {
    if (!pendingRequest) return;
    socketServiceRef.current?.declineConnect(pendingRequest.code);
    setPendingRequest(null);
  };

  const createPairCode = () => {
    if (!socketServiceRef.current?.socket.connected) {
      setPairingError('Signaling server not connected.');
      return;
    }
    setPairingError('');
    setPairingInfo('Generating pairing code...');
    setIsInitiator(true);
    socketServiceRef.current.createRoom((response) => {
      if (!response?.ok) {
        setPairingError(response?.message || 'Failed to generate code.');
        setPairingInfo('');
        return;
      }
      setActiveCode(response.code);
      setPairCode(response.code);
      setStatus('pairing');
      setPairingInfo('');
    });
  };

  const joinPairCode = () => {
    const code = joinCode.trim();
    if (!code) return;
    if (!socketServiceRef.current?.socket.connected) {
      setPairingError('Signaling server not connected.');
      return;
    }
    setPairingError('');
    setIsInitiator(false);
    setActiveCode(code);
    setStatus('pairing');
    socketServiceRef.current?.joinRoom(code, () => {});
  };

  const handleScanCode = (code) => {
    setJoinCode(code);
    setIsInitiator(false);
    setActiveCode(code);
    setStatus('pairing');
    socketServiceRef.current?.joinRoom(code, () => {});
  };

  const sendFile = async (forcePlain = false) => {
    if (!selectedFile || !channelRef.current || channelRef.current.readyState !== 'open') return;
    setStatus('transferring');
    setTransfer({ state: 'sending', progress: 0, speed: '0 KB/s', fileName: selectedFile.name });
    const totalChunks = Math.ceil(selectedFile.size / CHUNK_SIZE);
    let key = null;
    const useEncryption = aesEnabled && !forcePlain;
    if (useEncryption) {
      key = await deriveKeyFromCode(activeCode);
    }

    await sendWithBackpressure(
      JSON.stringify({
        type: 'meta',
        fileName: selectedFile.name,
        size: selectedFile.size,
        totalChunks,
        mime: selectedFile.type,
        encrypted: useEncryption
      })
    );

    try {
      await waitForReady();
    } catch (err) {
      setTransfer({ state: 'rejected', progress: 0, speed: '0 KB/s', fileName: selectedFile.name });
      setStatus('connected');
      return;
    }

    const startTime = Date.now();
    for (let index = 0; index < totalChunks; index += 1) {
      const chunk = selectedFile.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE);
      const buffer = await chunk.arrayBuffer();
      let payload = { type: 'chunk', index };
      if (useEncryption && key) {
        const encrypted = await encryptChunk(key, buffer);
        payload = { ...payload, ...encrypted };
      } else {
        payload.data = btoa(String.fromCharCode(...new Uint8Array(buffer)));
      }
      await sendWithBackpressure(JSON.stringify(payload));
      const progress = Math.round(((index + 1) / totalChunks) * 100);
      const speed = formatSpeed((index + 1) * CHUNK_SIZE, startTime);
      setTransfer({ state: 'sending', progress, speed, fileName: selectedFile.name });
    }

    setTransfer({ state: 'complete', progress: 100, speed: '0 KB/s', fileName: selectedFile.name });
    setStatus('connected');
    setSelectedFile(null);
  };

  const acceptIncoming = async () => {
    if (!incomingPrompt) return;
    try {
      incomingRef.current = {
        meta: incomingPrompt,
        chunks: new Array(incomingPrompt.totalChunks),
        received: 0,
        startTime: Date.now()
      };
      if (aesEnabled && incomingPrompt.encrypted) {
        keyRef.current = await deriveKeyFromCode(activeCode);
      }
      setIncomingPrompt(null);
      setStatus('transferring');
      setTransfer({ state: 'receiving', progress: 0, speed: '0 KB/s', fileName: incomingPrompt.fileName });
      channelRef.current?.send(JSON.stringify({ type: 'ready' }));
    } catch (err) {
      setIncomingPrompt(null);
      setTransfer({ state: 'rejected', progress: 0, speed: '0 KB/s', fileName: incomingPrompt.fileName });
      setStatus('connected');
      channelRef.current?.send(JSON.stringify({ type: 'reject', reason: 'error' }));
    }
  };

  const rejectIncoming = () => {
    if (!incomingPrompt) return;
    setIncomingPrompt(null);
    channelRef.current?.send(JSON.stringify({ type: 'reject' }));
    setTransfer({ state: 'rejected', progress: 0, speed: '0 KB/s', fileName: incomingPrompt.fileName });
    setStatus('connected');
  };

  const canSend = useMemo(() => status === 'connected' && selectedFile, [status, selectedFile]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (code) {
      setJoinCode(code);
      setIsInitiator(false);
      setActiveCode(code);
      setStatus('pairing');
      socketServiceRef.current?.joinRoom(code, () => {});
    }
  }, []);

  const statusLabel = statusLabels[status] || status;

  return (
    <div className="min-h-screen bg-cyber-900 text-slate-100">
      <Navbar
        deviceName={deviceName}
        onDeviceNameChange={setDeviceName}
        status={statusLabel}
        onToggleMenu={() => setIsSidebarOpen((prev) => !prev)}
      />
      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          onChange={setActiveTab}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <main className="flex-1 space-y-6 px-6 py-8">
          {activeTab === 'discovery' && (
            <DeviceDiscovery
              devices={devices}
              statusLabel={statusLabel}
              status={status}
              pendingRequest={pendingRequest}
              onRequestConnect={requestConnect}
              connectingDeviceId={connectingDeviceId}
              connectedDeviceId={connectedDeviceId}
              onAccept={acceptConnect}
              onDecline={declineConnect}
            />
          )}

          {activeTab === 'pairing' && (
            <Pairing
              code={pairCode}
              joinCode={joinCode}
              onCreateCode={createPairCode}
              onJoinCode={joinPairCode}
              onJoinCodeChange={setJoinCode}
              onScanCode={handleScanCode}
              shareUrl={pairCode ? `${PUBLIC_URL}/?code=${pairCode}` : ''}
              error={pairingError}
              info={pairingInfo}
              canPair={Boolean(socketId)}
            />
          )}

          {activeTab === 'transfers' && (
            <Transfers
              selectedFile={selectedFile}
              onFileSelect={setSelectedFile}
              onSend={sendFile}
              canSend={canSend}
              transfer={transfer}
            />
          )}

          {activeTab === 'received' && <ReceivedFiles files={receivedFiles} />}
        </main>
      </div>

      {incomingPrompt && (
        <IncomingFilePrompt file={incomingPrompt} onAccept={acceptIncoming} onReject={rejectIncoming} />
      )}
    </div>
  );
};

export default P2PApp;
