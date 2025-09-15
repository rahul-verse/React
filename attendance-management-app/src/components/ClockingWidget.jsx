import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ClockingWidget = ({ employee, onClockAction }) => {
  const { colors } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClockAction = async () => {
    setIsProcessing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      onClockAction();
      setIsProcessing(false);
    }, 1000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-8 max-w-md mx-auto`}>
      {/* Current Time Display */}
      <div className="text-center mb-8">
        <div className={`text-4xl font-mono font-bold ${colors.text} mb-2`}>
          {formatTime(currentTime)}
        </div>
        <div className={`text-sm ${colors.textSecondary}`}>
          {formatDate(currentTime)}
        </div>
      </div>

      {/* Status Display */}
      <div className="text-center mb-8">
        <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
          employee.clockedIn 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
            : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
        }`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${
            employee.clockedIn ? 'bg-green-400' : 'bg-gray-400'
          }`}></div>
          {employee.clockedIn ? `Clocked in at ${employee.clockInTime}` : 'Not clocked in'}
        </div>
      </div>

      {/* Clock Action Button */}
      <div className="text-center">
        <button
          onClick={handleClockAction}
          disabled={isProcessing}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 transform ${
            isProcessing
              ? 'bg-gray-400 text-white cursor-not-allowed'
              : employee.clockedIn
              ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white hover:scale-105 shadow-lg hover:shadow-xl'
              : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white hover:scale-105 shadow-lg hover:shadow-xl'
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </div>
          ) : (
            <>
              {employee.clockedIn ? '🕐 Clock Out' : '🕘 Clock In'}
            </>
          )}
        </button>
      </div>

      {/* Today's Summary */}
      {employee.clockedIn && (
        <div className={`mt-6 pt-6 border-t ${colors.border}`}>
          <div className={`text-center text-sm ${colors.textSecondary}`}>
            <p>Today's session started at</p>
            <p className={`font-semibold ${colors.text}`}>{employee.clockInTime}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClockingWidget;
