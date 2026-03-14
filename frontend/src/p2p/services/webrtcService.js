export const createPeerConnection = ({ isInitiator, onSignal, onConnectionState, onDataChannel }) => {
  const pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
  });

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      onSignal?.({ type: 'candidate', candidate: event.candidate });
    }
  };

  pc.onconnectionstatechange = () => {
    onConnectionState?.(pc.connectionState);
  };

  if (isInitiator) {
    const channel = pc.createDataChannel('files');
    onDataChannel?.(channel);
    pc.createOffer()
      .then((offer) => pc.setLocalDescription(offer))
      .then(() => {
        onSignal?.({ type: 'offer', sdp: pc.localDescription });
      })
      .catch(() => {});
  } else {
    pc.ondatachannel = (event) => {
      onDataChannel?.(event.channel);
    };
  }

  return pc;
};

export const handleSignal = async (pc, data, onSignal) => {
  if (!pc || !data) return;

  if (data.type === 'offer') {
    await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    onSignal?.({ type: 'answer', sdp: pc.localDescription });
  }

  if (data.type === 'answer') {
    await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
  }

  if (data.type === 'candidate' && data.candidate) {
    await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
  }
};
