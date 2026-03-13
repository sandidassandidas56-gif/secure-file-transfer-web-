import path from 'path';
import fs from 'fs/promises';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import File from '../models/File.js';
import Log from '../models/Log.js';

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const [filesUploaded, filesShared, totalDownloads] = await Promise.all([
      File.countDocuments({ owner: req.user.id }),
      File.countDocuments({ owner: req.user.id }),
      Log.countDocuments({ owner: req.user.id, action: 'download' })
    ]);

    res.json({
      user,
      stats: {
        filesUploaded,
        filesShared,
        totalDownloads
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile', error: err.message });
  }
};

export const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.profilePicture) {
      const oldPath = path.join(process.cwd(), user.profilePicture);
      await fs.unlink(oldPath).catch(() => {});
    }

    user.profilePicture = `/uploads/profile-pictures/${req.file.filename}`;
    await user.save();
    res.json({ message: 'Profile picture updated', profilePicture: user.profilePicture });
  } catch (err) {
    res.status(500).json({ message: 'Profile upload failed', error: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullName, email, username } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (typeof fullName === 'string') user.fullName = fullName;
    if (typeof email === 'string') user.email = email;
    if (typeof username === 'string') user.username = username;

    await user.save();
    res.json({ message: 'Profile updated', user: await User.findById(req.user.id).select('-password') });
  } catch (err) {
    res.status(400).json({ message: 'Profile update failed', error: err.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return res.status(401).json({ message: 'Current password is incorrect' });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Password update failed', error: err.message });
  }
};
