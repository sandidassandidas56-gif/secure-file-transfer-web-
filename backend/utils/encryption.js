import crypto from 'crypto';

const algorithm = 'aes-256-cbc';
const ivLength = 16;

function getKey() {
  const rawKey = process.env.ENCRYPTION_KEY;
  if (!rawKey) {
    throw new Error('ENCRYPTION_KEY is missing. Set a 32-byte key in your .env file.');
  }
  if (rawKey.length !== 32) {
    throw new Error('ENCRYPTION_KEY must be exactly 32 characters for AES-256.');
  }
  return Buffer.from(rawKey, 'utf8');
}

export function encryptFile(buffer) {
  const key = getKey();
  const iv = crypto.randomBytes(ivLength);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
  return { iv: iv.toString('hex'), data: encrypted.toString('hex') };
}

export function decryptFile(encrypted, ivHex) {
  const key = getKey();
  const iv = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encrypted, 'hex')),
    decipher.final()
  ]);
  return decrypted;
}
