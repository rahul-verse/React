import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ProfileCard = ({ employee }) => {
  const { colors } = useTheme();

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} ${colors.border} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
      <div className="flex items-center mb-6 ${colors.border}">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg transform transition-transform hover:scale-105 ${colors.border}">
          {employee.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="ml-4 flex-1 ">
          <h2 className={`text-xl font-semibold ${colors.text}`}>{employee.name}</h2>
          <p className={`${colors.textSecondary} text-sm`}>{employee.role}</p>
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mt-2 ${
            employee.status === 'present' 
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : employee.status === 'absent'
              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${
              employee.status === 'present' 
                ? 'bg-green-400'
                : employee.status === 'absent'
                ? 'bg-red-400'
                : 'bg-yellow-400'
            }`}></div>
            {employee.status === 'present' ? 'Present' : 
             employee.status === 'absent' ? 'Absent' : 'On Leave'}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
          <span className={`${colors.textSecondary} font-medium text-sm`}>Department</span>
          <span className={`${colors.text} text-sm font-semibold`}>{employee.department}</span>
        </div>
        <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
          <span className={`${colors.textSecondary} font-medium text-sm`}>Manager</span>
          <span className={`${colors.text} text-sm font-semibold`}>{employee.manager}</span>
        </div>
        <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
          <span className={`${colors.textSecondary} font-medium text-sm`}>Email</span>
          <span className={`${colors.text} text-xs`}>{employee.email}</span>
        </div>
        <div className="flex justify-between items-center py-3">
          <span className={`${colors.textSecondary} font-medium text-sm`}>Employee ID</span>
          <span className={`${colors.text} text-sm font-mono font-semibold`}>EMP{employee.id.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className={`text-sm font-semibold ${colors.text} mb-3`}>Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className={`flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg ${colors.hover} ${colors.textSecondary} hover:${colors.text} transition-colors`}>
            <span className="mr-2">📋</span>
            View Profile
          </button>
          <button className={`flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg ${colors.hover} ${colors.textSecondary} hover:${colors.text} transition-colors`}>
            <span className="mr-2">⚙️</span>
            Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
