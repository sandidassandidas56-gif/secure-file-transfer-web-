import React from 'react';

const ProfileAvatar = ({ src, size = 80 }) => {
  const fallback = '/default-avatar.svg';
  const dimension = `${size}px`;
  return (
    <div
      className="overflow-hidden rounded-full border border-neon-500/40 bg-white/5 shadow-glow"
      style={{ width: dimension, height: dimension }}
    >
      <img
        src={src || fallback}
        alt="Profile"
        className="h-full w-full object-cover"
        onError={(e) => {
          e.currentTarget.src = fallback;
        }}
      />
    </div>
  );
};

export default ProfileAvatar;
