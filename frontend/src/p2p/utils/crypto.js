import { arrayBufferToBase64, base64ToArrayBuffer } from './base64';

const encoder = new TextEncoder();

export const deriveKeyFromCode = async (code) => {
  const data = encoder.encode(code);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return crypto.subtle.importKey('raw', hash, 'AES-GCM', false, ['encrypt', 'decrypt']);
};

export const encryptChunk = async (key, buffer) => {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, buffer);
  return {
    iv: arrayBufferToBase64(iv.buffer),
    data: arrayBufferToBase64(encrypted)
  };
};

export const decryptChunk = async (key, payload) => {
  const ivBuffer = base64ToArrayBuffer(payload.iv);
  const dataBuffer = base64ToArrayBuffer(payload.data);
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(ivBuffer) }, key, dataBuffer);
  return decrypted;
};
