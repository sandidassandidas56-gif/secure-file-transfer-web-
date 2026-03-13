import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProfileAvatar from '../components/ProfileAvatar';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({ filesUploaded: 0, filesShared: 0, totalDownloads: 0 });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [form, setForm] = useState({ fullName: '', username: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axios.get('/api/user/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data.user);
      setStats(res.data.stats);
      setPreviewUrl(res.data.user?.profilePicture || '');
      setForm({
        fullName: res.data.user?.fullName || '',
        username: res.data.user?.username || '',
        email: res.data.user?.email || ''
      });
    };
    fetchProfile();
  }, [token]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append('profilePicture', selectedFile);
    const res = await axios.post('/api/user/upload-profile-picture', formData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setMessage('Profile picture updated.');
    setError('');
    setProfile((prev) => ({ ...prev, profilePicture: res.data.profilePicture }));
  };

  const handleProfileSave = async () => {
    try {
      const res = await axios.patch('/api/user/profile', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data.user);
      setEditing(false);
      setMessage('Profile updated.');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Profile update failed');
    }
  };

  const handlePasswordChange = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('New password and confirm password must match.');
      return;
    }
    try {
      await axios.patch('/api/user/password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setChangingPassword(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setMessage('Password updated.');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Password update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Profile</div>
        <h2 className="mt-2 text-3xl font-semibold text-white">User Profile</h2>
        <p className="mt-2 text-sm text-slate-400">Manage your secure identity and sharing stats.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="glass rounded-3xl p-6 text-center">
          <div className="mx-auto flex justify-center">
            <ProfileAvatar src={previewUrl || profile?.profilePicture} size={120} />
          </div>
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="mt-4 w-full rounded-xl border border-white/10 bg-cyber-800/60 px-3 py-2 text-xs text-slate-200"
            onChange={handleFileChange}
          />
          <button
            className="mt-4 w-full rounded-2xl bg-neon-600 px-4 py-2 text-xs uppercase tracking-widest text-white shadow-glow"
            onClick={handleUpload}
            type="button"
          >
            Upload Photo
          </button>
          {message && <p className="mt-3 text-xs uppercase tracking-widest text-emerald-300">{message}</p>}
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Full Name</div>
              {editing ? (
                <input
                  className="mt-1 w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              ) : (
                <div className="mt-1 rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200">{profile?.fullName || 'Not set'}</div>
              )}
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Username</div>
              {editing ? (
                <input
                  className="mt-1 w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                />
              ) : (
                <div className="mt-1 rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200">{profile?.username}</div>
              )}
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Email</div>
              {editing ? (
                <input
                  className="mt-1 w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              ) : (
                <div className="mt-1 rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200">{profile?.email || 'Not set'}</div>
              )}
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Account Created</div>
              <div className="mt-1 rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200">
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleString() : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Last Login</div>
              <div className="mt-1 rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200">
                {profile?.lastLogin ? new Date(profile.lastLogin).toLocaleString() : '—'}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-3xl text-neon-400">{stats.filesUploaded}</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Files Uploaded</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-3xl text-neon-400">{stats.filesShared}</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Files Shared</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center">
              <div className="text-3xl text-neon-400">{stats.totalDownloads}</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">Total Downloads</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200"
              onClick={() => setEditing((prev) => !prev)}
              type="button"
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
            {editing && (
              <button
                className="rounded-xl bg-neon-600 px-4 py-2 text-xs uppercase tracking-widest text-white shadow-glow"
                onClick={handleProfileSave}
                type="button"
              >
                Save Changes
              </button>
            )}
            <button
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-slate-200"
              onClick={() => setChangingPassword((prev) => !prev)}
              type="button"
            >
              {changingPassword ? 'Cancel Password' : 'Change Password'}
            </button>
          </div>
          {changingPassword && (
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <input
                className="w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                type="password"
                placeholder="Current Password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              />
              <input
                className="w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                type="password"
                placeholder="New Password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              />
              <input
                className="w-full rounded-xl border border-white/10 bg-cyber-800/60 px-4 py-3 text-sm text-slate-200"
                type="password"
                placeholder="Confirm New Password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              />
              <button
                className="rounded-xl bg-neon-600 px-4 py-3 text-xs uppercase tracking-widest text-white shadow-glow"
                onClick={handlePasswordChange}
                type="button"
              >
                Update Password
              </button>
            </div>
          )}
          {message && <p className="mt-4 text-xs uppercase tracking-widest text-emerald-300">{message}</p>}
          {error && <p className="mt-2 text-xs uppercase tracking-widest text-red-400">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
