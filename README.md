# Hawkins Secure File Exchange

A secure file sharing platform with AES encryption, virus scanning, self-destructing files, QR code sharing, and activity logs.

## Tech Stack
- **Frontend:** React.js (Vite)
- **Backend:** Node.js (Express)
- **Database:** MongoDB
- **File Upload:** Multer
- **Authentication:** JWT + bcrypt
- **Encryption:** AES (Node.js crypto)
- **Virus Scanning:** ClamAV

## Features
- User registration/login (JWT, bcrypt)
- Secure file upload (AES encryption)
- Virus scan before upload (ClamAV)
- Self-destructing files (delete after download)
- QR code file sharing
- Activity logs (MongoDB dashboard)

## Folder Structure

### Backend
```
backend/
  src/
    index.js
  routes/
    auth.js
    file.js
    log.js
  models/
    User.js
    File.js
    Log.js
  controllers/
    authController.js
    fileController.js
    logController.js
  middleware/
    auth.js
    virusScan.js
  utils/
    encryption.js
    qrcode.js
  config/
  .env.example
  package.json
```

### Frontend
```
frontend/
  src/
    components/
      FileUpload.jsx
      PrivateRoute.jsx
    pages/
      LoginPage.jsx
      RegisterPage.jsx
      DashboardPage.jsx
      UploadPage.jsx
      SharePage.jsx
    App.jsx
    main.jsx
    index.css
  package.json
```

## MongoDB Schemas

### User
```
{
  username: String,
  password: String (hashed)
}
```

### File
```
{
  filename: String,
  originalname: String,
  mimetype: String,
  size: Number,
  owner: ObjectId (User),
  encryptedPath: String,
  shareId: String,
  uploadedAt: Date,
  downloaded: Boolean
}
```

### Log
```
{
  file: ObjectId (File),
  user: ObjectId (User),
  action: String,
  timestamp: Date,
  filename: String
}
```

## API Example

### Register
- **POST** `/api/auth/register`
- **Body:** `{ username, password }`
- **Response:** `{ message }`

### Login
- **POST** `/api/auth/login`
- **Body:** `{ username, password }`
- **Response:** `{ token }`

### Upload File
- **POST** `/api/file/upload` (multipart/form-data, field: file)
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `{ message, fileId, shareId }`

### Get Share Link & QR
- **GET** `/api/file/share/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `{ link, qr }`

### Download File
- **GET** `/api/file/download/:id`
- **Response:** (file download)

### Get Activity Logs
- **GET** `/api/logs`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** `[ { action, filename, timestamp } ]`

## Running Locally

### Prerequisites
- Node.js & npm
- MongoDB
- ClamAV (running on default port 3310)

### Backend
```
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```
cd frontend
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

---
Replace secrets in `.env` before running in production.
