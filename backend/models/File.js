import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  filename: String,
  originalname: String,
  mimetype: String,
  size: Number,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  encryptedPath: String,
  shareId: { type: String, unique: true },
  uploadedAt: { type: Date, default: Date.now },
  downloaded: { type: Boolean, default: false },
});

export default mongoose.model('File', fileSchema);
