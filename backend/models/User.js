import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, default: '' },
  email: { type: String, unique: true, sparse: true },
  profilePicture: { type: String, default: '' },
  lastLogin: { type: Date }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
