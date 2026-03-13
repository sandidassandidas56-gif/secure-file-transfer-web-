import express from 'express';
import { uploadFile, downloadFile, downloadSharedFile, getShareLink, getMyFiles } from '../controllers/fileController.js';
import { authenticate } from '../middleware/auth.js';
import multer from 'multer';
import { virusScan } from '../middleware/virusScan.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', authenticate, upload.single('file'), virusScan, uploadFile);
router.get('/download/:id', authenticate, downloadFile);
router.get('/download/share/:shareId', downloadSharedFile);
router.get('/share/:id', authenticate, getShareLink);
router.get('/mine', authenticate, getMyFiles);

export default router;
