export const CHUNK_SIZE = 16384;

export const formatSpeed = (bytes, startedAt) => {
  const elapsed = (Date.now() - startedAt) / 1000;
  if (!elapsed) return '0 KB/s';
  return `${Math.round(bytes / 1024 / elapsed)} KB/s`;
};
