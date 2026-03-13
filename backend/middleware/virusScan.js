import net from 'net';
import fs from 'fs';
import fsp from 'fs/promises';

const scanWithClamD = (filePath, host, port) => new Promise((resolve, reject) => {
  const client = new net.Socket();
  let response = '';
  let settled = false;

  const finish = (err, result) => {
    if (settled) return;
    settled = true;
    client.destroy();
    if (err) return reject(err);
    return resolve(result);
  };

  client.setTimeout(15000);

  client.on('timeout', () => finish(new Error('ClamAV scan timeout')));
  client.on('error', (err) => finish(err));
  client.on('data', (data) => {
    response += data.toString();
    if (response.includes('FOUND')) {
      finish(null, { status: 'FOUND', raw: response });
    } else if (response.includes('OK')) {
      finish(null, { status: 'OK', raw: response });
    } else if (response.includes('ERROR')) {
      finish(new Error(response));
    }
  });

  client.connect(port, host, () => {
    client.write('zINSTREAM\0');
    const stream = fs.createReadStream(filePath);

    stream.on('data', (chunk) => {
      const size = Buffer.alloc(4);
      size.writeUInt32BE(chunk.length, 0);
      client.write(size);
      client.write(chunk);
    });

    stream.on('end', () => {
      const end = Buffer.alloc(4);
      end.writeUInt32BE(0, 0);
      client.write(end);
    });

    stream.on('error', (err) => finish(err));
  });
});

export const virusScan = async (req, res, next) => {
  try {
    if (!req.file) return next();
    const enabled = (process.env.CLAMAV_ENABLED || 'true').toLowerCase() === 'true';
    if (!enabled) return next();
    const clamavHost = process.env.CLAMAV_HOST || 'localhost';
    const clamavPort = Number(process.env.CLAMAV_PORT || 3310);
    const filePath = req.file.path;

    const result = await scanWithClamD(filePath, clamavHost, clamavPort);
    if (result.status === 'FOUND') {
      await fsp.unlink(filePath).catch(() => {});
      return res.status(400).json({ message: 'Malware detected. Upload rejected.' });
    }
    return next();
  } catch (err) {
    const hint = err.code === 'ECONNREFUSED'
      ? 'ClamAV is not reachable. Ensure clamd is running on CLAMAV_HOST/CLAMAV_PORT or set CLAMAV_ENABLED=false to bypass in dev.'
      : 'Virus scan failed.';
    return res.status(500).json({ message: hint, error: err.message });
  }
};
