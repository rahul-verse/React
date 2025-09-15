import React, { useState } from 'react';
import TeamAttendanceTable from './TeamAttendanceTable';
import { useTheme } from '../contexts/ThemeContext';
import { useEffect } from 'react';


const ManagerDashboard = ({ 
  employees, 
  leaveRequests, 
  regularizationRequests, 
  aiCaptions,
  onApproveRequest,
  onRejectRequest,
  managerStats 
}) => {
  const [currentAiCaption, setCurrentAiCaption] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const { colors } = useTheme();

  const generateAiInsight = () => {
    setIsGeneratingAi(true);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const randomCaption = aiCaptions[Math.floor(Math.random() * aiCaptions.length)];
      setCurrentAiCaption(randomCaption);
      setIsGeneratingAi(false);
    }, 1500);
  };

  const pendingRequests = [
    ...leaveRequests.filter(req => req.status === 'pending'),
    ...regularizationRequests.filter(req => req.status === 'pending')
  ];

  return (
    <div className={`min-h-screen ${colors.bg} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${colors.text}`}>Manager Dashboard</h1>
          <p className={`${colors.textSecondary} mt-2`}>Overview of team attendance and pending approvals</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className={`${colors.cardBg} rounded-lg shadow p-6`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a4 4 0 01-8 0"></path>
                </svg>
              </div>
              <div className="ml-4">
                <p className={`text-2xl font-semibold ${colors.text}`}>{managerStats.totalEmployees}</p>
                <p className={`${colors.textSecondary}`}>Total Employees</p>
              </div>
            </div>
          </div>

          <div className={`${colors.cardBg} rounded-lg shadow p-6`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div className="ml-4">
                <p className={`text-2xl font-semibold ${colors.text}`}>{managerStats.presentToday}</p>
                <p className={`${colors.textSecondary}`}>Present Today</p>
              </div>
            </div>
          </div>

          <div className={`${colors.cardBg} rounded-lg shadow p-6`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"></path>
                </svg>
              </div>
              <div className="ml-4">
                <p className={`text-2xl font-semibold ${colors.text}`}>{managerStats.onLeave}</p>
                <p className={`${colors.textSecondary}`}>On Leave</p>
              </div>
            </div>
          </div>

          <div className={`${colors.cardBg} rounded-lg shadow p-6`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-red-100">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div className="ml-4">
                <p className={`text-2xl font-semibold ${colors.text}`}>{managerStats.absent}</p>
                <p className={`${colors.textSecondary}`}>Absent</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Team Attendance Table */}
          <div className="xl:col-span-2">
            <TeamAttendanceTable employees={employees} />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Approval Queue */}
            <div className={`${colors.cardBg} rounded-xl shadow-lg`}>
              <div className={`px-6 py-4 border-b ${colors.border}`}>
                <h3 className={`text-lg font-semibold ${colors.text}`}>Pending Approvals</h3>
                <p className={`text-sm ${colors.textSecondary} mt-1`}>{pendingRequests.length} requests awaiting approval</p>
              </div>
              
              <div className="p-6">
                {pendingRequests.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-gray-400 mb-2">
                      <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <p className={`${colors.textSecondary}`}>All caught up! No pending requests.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingRequests.map((request) => (
                      <div key={`${request.id}-${request.employeeName || request.employeeId}`} className={`border ${colors.border} rounded-lg p-4`}>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className={`font-medium ${colors.text}`}>{request.employeeName}</h4>
                            <p className={`text-sm ${colors.textSecondary}`}>
                              {request.type || 'Regularization'} • {request.days ? `${request.days} day(s)` : '1 day'}
                            </p>
                          </div>
                          <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                            Pending
                          </span>
                        </div>
                        
                        <p className={`text-sm ${colors.text} mb-4`}>{request.reason}</p>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onApproveRequest(request.id, request.employeeName ? 'leave' : 'regularization')}
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors"
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => onRejectRequest(request.id, request.employeeName ? 'leave' : 'regularization')}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors"
                          >
                            ✗ Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Insights Widget */}
            <div className={`${colors.cardBg} rounded-xl shadow-lg`}>
              <div className={`px-6 py-4 border-b ${colors.border}`}>
                <h3 className={`text-lg font-semibold ${colors.text}`}>AI Team Insights</h3>
                <p className={`text-sm ${colors.textSecondary} mt-1`}>Generated insights about your team</p>
              </div>
              
              <div className="p-6">
                <div className="text-center">
                  <button
                    onClick={generateAiInsight}
                    disabled={isGeneratingAi}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${isGeneratingAi ? 'bg-gray-400 text-white cursor-not-allowed' : `${colors.accent} ${colors.accentHover} text-white shadow-md hover:shadow-lg`}`}
                  >
                    {isGeneratingAi ? (
                      <div className="flex items-center justify-center">
                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                      </div>
                    ) : (
                      '🤖 Generate Team Insight'
                    )}
                  </button>
                </div>

                {currentAiCaption && (
                  <div className={`mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border ${colors.border}`}>
                    <div className="flex items-start">
                      <div className="text-purple-600 mr-3 mt-1">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"></path>
                        </svg>
                      </div>
                      <p className={`text-sm ${colors.textSecondary} leading-relaxed`}>{currentAiCaption}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
