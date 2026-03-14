# Hawkins Link – Local P2P File Exchange

A local-network, browser-to-browser file transfer app. Devices discover each other through a signaling server (Socket.io) and then transfer files directly via WebRTC DataChannels.

## Features
- Real-time device discovery on the same signaling server
- QR and code-based pairing
- WebRTC DataChannel file transfer
- Chunked transfer with live progress and speed
- Incoming file accept/reject flow
- Received files list with local download
- Mobile-friendly UI with animated sidebar

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + Framer Motion
- **Backend:** Node.js + Express + Socket.io
- **P2P:** WebRTC DataChannels
- **Pairing:** QR code + 6-digit code

## Project Structure
```
backend/
  server.js
  socketHandler.js
  webrtcSignaling.js
  package.json

frontend/
  src/
    p2p/
      P2PApp.jsx
      components/
      services/
      utils/
    App.jsx
    main.jsx
    index.css
  vite.config.js
  package.json
```

## How It Works
1. **Device Discovery**: Each device registers on the signaling server. The server broadcasts the device list in real time.
2. **Pairing**: One device creates a 6-digit code (and QR). The other device joins by scanning or entering the code.
3. **Signaling**: Socket.io exchanges WebRTC offers/answers and ICE candidates.
4. **Transfer**: Files are split into chunks and sent over the WebRTC DataChannel. Progress updates in real time.
5. **Receive**: Incoming file shows Accept/Reject. Accepted files are reconstructed in-browser and downloadable.

## Local Setup

### 1) Backend
```
cd backend
npm install
npm run dev
```

### 2) Frontend
```
cd frontend
npm install
npm run dev
```

## Use on Two Laptops (Same Wi-Fi)
1. Start backend and frontend on the host laptop.
2. Use the **Vite Network URL** on both laptops (not localhost).
3. Pair using QR or code, then send files from Transfers tab.

## Use on Phone
1. Ensure phone is on the same Wi-Fi as the host laptop.
2. Open the Vite Network URL on the phone.
3. The QR code should open the same LAN URL.

## Environment (Frontend)
Create `frontend/.env`:
```
VITE_SIGNALING_URL=http://<host-lan-ip>:5004
VITE_PUBLIC_URL=http://<host-lan-ip>:5173
```

If Vite switches to another port (e.g., 5174), update `VITE_PUBLIC_URL` accordingly and restart the frontend.

## Troubleshooting
- **Phone cannot open app**: Check same Wi-Fi, firewall rules, and LAN URL.
- **Pairing stuck**: Ensure phone can open `http://<host-lan-ip>:5004/api/health` and restart both apps.
- **No devices listed**: Check backend is running and ports are open.

## Scripts
Frontend:
```
npm run dev
npm run build
npm run preview
```

Backend:
```
npm run dev
npm run start
```
