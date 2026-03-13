import Log from '../models/Log.js';

export const getLogs = async (req, res) => {
  try {
    const logs = await Log.find({ owner: req.user.id })
      .populate('file')
      .sort({ timestamp: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch logs', error: err.message });
  }
};
