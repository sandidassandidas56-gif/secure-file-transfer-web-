import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  file: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  downloaderName: String,
  action: String, // e.g., 'download'
  timestamp: { type: Date, default: Date.now },
  filename: String,
});

export default mongoose.model('Log', logSchema);
