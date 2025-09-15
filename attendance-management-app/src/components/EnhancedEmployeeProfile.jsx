import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const EnhancedEmployeeProfile = ({ employee }) => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '👤' },
    { id: 'contact', label: 'Contact', icon: '📞' },
    { id: 'skills', label: 'Skills', icon: '💡' },
    { id: 'documents', label: 'Documents', icon: '📄' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      present: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      absent: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'on-leave': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    };
    return statusConfig[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  const getStatusDot = (status) => {
    const dotConfig = {
      present: 'bg-green-400',
      absent: 'bg-red-400',
      'on-leave': 'bg-yellow-400'
    };
    return dotConfig[status] || 'bg-gray-400';
  };

  const getStatusText = (status) => {
    const textConfig = {
      present: 'Present',
      absent: 'Absent',
      'on-leave': 'On Leave'
    };
    return textConfig[status] || 'Unknown';
  };

  const TabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-4">
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Employee ID</span>
              <span className={colors.text}>EMP{employee.id.toString().padStart(4, '0')}</span>
            </div>
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Department</span>
              <span className={colors.text}>{employee.department}</span>
            </div>
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Manager</span>
              <span className={colors.text}>{employee.manager}</span>
            </div>
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Join Date</span>
              <span className={colors.text}>January 15, 2023</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className={`${colors.textSecondary} font-medium`}>Status</span>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(employee.status)}`}>
                <div className={`w-2 h-2 rounded-full mr-2 ${getStatusDot(employee.status)}`}></div>
                {getStatusText(employee.status)}
              </span>
            </div>
          </div>
        );
      
      case 'contact':
        return (
          <div className="space-y-4">
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Email</span>
              <span className={`${colors.text} text-sm`}>{employee.email}</span>
            </div>
            <div className={`flex justify-between items-center py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Phone</span>
              <span className={colors.text}>{employee.phone}</span>
            </div>
            <div className={`flex justify-between items-start py-3 border-b ${colors.border}`}>
              <span className={`${colors.textSecondary} font-medium`}>Address</span>
              <span className={`${colors.text} text-right text-sm`}>{employee.address}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className={`${colors.textSecondary} font-medium`}>Emergency Contact</span>
              <span className={colors.text}>+1 (555) 123-4567</span>
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {employee.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className={`mt-6 p-4 ${colors.bg} rounded-lg`}>
              <h5 className={`font-medium ${colors.text} mb-2`}>Skill Level Assessment</h5>
              <div className="space-y-3">
                {employee.skills?.slice(0, 3).map((skill, index) => {
                  const proficiency = 85 - (index * 10);
                  return (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={colors.textSecondary}>{skill}</span>
                        <span className={`font-medium ${colors.text}`}>{proficiency}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${proficiency}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      
      case 'documents':
        return (
          <div className="space-y-3">
            {employee.documents?.map((doc, index) => (
              <div key={index} className={`flex items-center justify-between p-3 ${colors.hover} rounded-lg transition-colors cursor-pointer`}>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h5 className={`font-medium ${colors.text}`}>{doc.name}</h5>
                    <p className={`text-sm ${colors.textSecondary}`}>
                      {doc.type} • Updated {new Date(doc.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button className={`p-2 ${colors.hover} rounded-lg transition-colors`}>
                  <svg className={`w-5 h-5 ${colors.textSecondary}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow}`}>
      <div className={`p-6 border-b ${colors.border}`}>
        <div className="flex items-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {employee.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="ml-6">
            <h2 className={`text-2xl font-bold ${colors.text}`}>{employee.name}</h2>
            <p className={`${colors.textSecondary} text-lg`}>{employee.role}</p>
            <div className="flex items-center mt-2">
              <div className={`w-3 h-3 rounded-full mr-2 ${getStatusDot(employee.status)}`}></div>
              <span className={`text-sm ${colors.textSecondary}`}>
                Currently {getStatusText(employee.status)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={`border-b ${colors.border}`}>
        <nav className="flex space-x-8 px-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                  : `border-transparent ${colors.textSecondary} hover:${colors.text} hover:border-gray-300`
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <TabContent />
      </div>
    </div>
  );
};

export default EnhancedEmployeeProfile;
