import React from 'react';
import Profile from './Profile';
import { useTheme } from '../contexts/ThemeContext';

const ProfilePage = () => {
  const { colors } = useTheme();
  return (
    <div className={`min-h-screen ${colors.bg} ${colors.border} p-8`}>
      <div className="max-w-4xl mx-auto">
        <Profile />
      </div>
    </div>
  );
};

export default ProfilePage;