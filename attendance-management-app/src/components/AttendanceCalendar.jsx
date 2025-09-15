import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const AttendanceCalendar = ({ calendarData, isManagerView = false }) => {
  const { colors } = useTheme();
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = new Date();
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Create calendar grid
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    const attendanceRecord = calendarData.find(record => record.date === dateStr);
    
    calendarDays.push({
      day,
      date: dateStr,
      status: attendanceRecord?.status || 'no-data',
      clockIn: attendanceRecord?.clockIn,
      clockOut: attendanceRecord?.clockOut,
      isToday: dateStr === today.toISOString().split('T')[0]
    });
  }

  const getStatusColor = (status, isToday = false) => {
    const baseClasses = 'w-full h-full flex items-center justify-center text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer';
    
    if (isToday) {
      return `${baseClasses} ring-2 ring-purple-500 ring-opacity-50`;
    }
    
    switch (status) {
      case 'present':
        return `${baseClasses} bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-200`;
      case 'absent':
        return `${baseClasses} bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-200`;
      case 'leave':
        return `${baseClasses} bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-200`;
      case 'weekend':
        return `${baseClasses} bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400`;
      default:
        return `${baseClasses} ${colors.cardBg} ${colors.textSecondary} ${colors.hover}`;
    }
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`text-lg font-semibold ${colors.text}`}>
            {isManagerView ? 'Team Attendance Calendar' : 'My Attendance Calendar'}
          </h3>
          <p className={`text-sm ${colors.textSecondary} mt-1`}>
            {isManagerView ? 'Overview of team attendance patterns' : 'Track your attendance history'}
          </p>
        </div>
        
        {/* Month Navigation */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth(-1)}
            className={`p-2 rounded-lg ${colors.hover} ${colors.textSecondary} hover:${colors.text} transition-colors`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h4 className={`text-lg font-medium ${colors.text} min-w-[140px] text-center`}>
            {monthNames[month]} {year}
          </h4>
          
          <button
            onClick={() => navigateMonth(1)}
            className={`p-2 rounded-lg ${colors.hover} ${colors.textSecondary} hover:${colors.text} transition-colors`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {/* Day Headers */}
        {dayNames.map(day => (
          <div key={day} className={`p-2 text-center text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
            {day}
          </div>
        ))}
        
        {/* Calendar Days */}
        {calendarDays.map((day, index) => (
          <div key={index} className="aspect-square p-1">
            {day ? (
              <div
                className={getStatusColor(day.status, day.isToday)}
                onClick={() => setSelectedDate(day)}
              >
                {day.day}
              </div>
            ) : (
              <div className="w-full h-full"></div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-100 rounded mr-2"></div>
          <span className={colors.textSecondary}>Present</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-100 rounded mr-2"></div>
          <span className={colors.textSecondary}>Absent</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-yellow-100 rounded mr-2"></div>
          <span className={colors.textSecondary}>Leave</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-100 rounded mr-2"></div>
          <span className={colors.textSecondary}>Weekend</span>
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className={`mt-6 p-4 ${colors.bg} rounded-lg ${colors.border} border`}>
          <h4 className={`font-medium ${colors.text} mb-2`}>
            {new Date(selectedDate.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </h4>
          <div className={`text-sm ${colors.textSecondary} space-y-1`}>
            <p><span className="font-medium">Status:</span> {selectedDate.status}</p>
            {selectedDate.clockIn && (
              <p><span className="font-medium">Clock In:</span> {selectedDate.clockIn}</p>
            )}
            {selectedDate.clockOut && (
              <p><span className="font-medium">Clock Out:</span> {selectedDate.clockOut}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceCalendar;
