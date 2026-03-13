import File from '../models/File.js';
import Log from '../models/Log.js';
import { encryptFile, decryptFile } from '../utils/encryption.js';
import { generateQRCode } from '../utils/qrcode.js';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const getPublicBaseUrl = (req) => {
  if (process.env.PUBLIC_BASE_URL) {
    return process.env.PUBLIC_BASE_URL.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol;
  const host = req.headers['x-forwarded-host'] || req.get('host');
  return `${proto}://${host}`;
};

export const uploadFile = async (req, res) => {
  try {
    const { originalname, mimetype, size, path: filePath } = req.file;
    const buffer = await fs.readFile(filePath);
    const { iv, data } = encryptFile(buffer);
    const encryptedFilename = crypto.randomBytes(16).toString('hex');
    const encryptedPath = path.join('uploads', encryptedFilename);
    await fs.writeFile(encryptedPath, JSON.stringify({ iv, data }));
    await fs.unlink(filePath);
    const shareId = crypto.randomBytes(12).toString('hex');
    const file = new File({
      filename: encryptedFilename,
      originalname,
      mimetype,
      size,
      owner: req.user.id,
      encryptedPath,
      shareId,
    });
    await file.save();
    res.status(201).json({ message: 'File uploaded', fileId: file._id, shareId });
  } catch (err) {
    res.status(500).json({ message: 'File upload failed', error: err.message });
  }
};

export const downloadFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file || file.downloaded) return res.status(404).json({ message: 'File not found or already downloaded' });
    const encrypted = JSON.parse(await fs.readFile(file.encryptedPath, 'utf8'));
    const decrypted = decryptFile(encrypted.data, encrypted.iv);
    res.set({
      'Content-Type': file.mimetype,
      'Content-Disposition': `attachment; filename=\"${file.originalname}\"`
    });
    res.send(decrypted);
    file.downloaded = true;
    await file.save();
    await fs.unlink(file.encryptedPath);
    await Log.create({
      file: file._id,
      user: req.user?.id,
      owner: file.owner,
      downloaderName: req.user?.username || 'Authorized user',
      action: 'download',
      filename: file.originalname
    });
    await File.deleteOne({ _id: file._id });
  } catch (err) {
    res.status(500).json({ message: 'Download failed', error: err.message });
  }
};

export const downloadSharedFile = async (req, res) => {
  try {
    const file = await File.findOne({ shareId: req.params.shareId });
    if (!file || file.downloaded) return res.status(404).json({ message: 'File not found or already downloaded' });
    const encrypted = JSON.parse(await fs.readFile(file.encryptedPath, 'utf8'));
    const decrypted = decryptFile(encrypted.data, encrypted.iv);
    res.set({
      'Content-Type': file.mimetype,
      'Content-Disposition': `attachment; filename=\"${file.originalname}\"`
    });
    res.send(decrypted);
    file.downloaded = true;
    await file.save();
    await fs.unlink(file.encryptedPath);
    await Log.create({
      file: file._id,
      owner: file.owner,
      downloaderName: 'Shared link',
      action: 'download',
      filename: file.originalname
    });
    await File.deleteOne({ _id: file._id });
  } catch (err) {
    res.status(500).json({ message: 'Download failed', error: err.message });
  }
};

export const getShareLink = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });
    const baseUrl = getPublicBaseUrl(req);
    const link = `${baseUrl}/api/file/download/share/${file.shareId}`;
    const qr = await generateQRCode(link);
    res.json({ link, qr });
  } catch (err) {
    res.status(500).json({ message: 'Failed to generate share link', error: err.message });
  }
};

export const getMyFiles = async (req, res) => {
  try {
    const files = await File.find({ owner: req.user.id })
      .select('originalname size mimetype uploadedAt downloaded shareId')
      .sort({ uploadedAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch files', error: err.message });
  }
};
