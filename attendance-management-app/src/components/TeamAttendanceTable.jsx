/**
 * The TeamAttendanceTable component in JavaScript React displays a table showing the attendance status
 * of team members with their details.
 * @returns The `TeamAttendanceTable` component is being returned. It is a React functional component
 * that displays a table showing the team attendance information for each employee. The component takes
 * a prop `employees` which is an array of employee objects. It maps over the array to render a row for
 * each employee with their name, department, status badge, clock in time, and clock out time. The
 * status badge color
 */
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const TeamAttendanceTable = ({ employees }) => {
  const { colors } = useTheme();
  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium";
    
    switch (status) {
      case 'present':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'absent':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'on-leave':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return '✅';
      case 'absent':
        return '❌';
      case 'on-leave':
        return '🏖️';
      default:
        return '❓';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'Present';
      case 'absent':
        return 'Absent';
      case 'on-leave':
        return 'On Leave';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className={`${colors.cardBg} rounded-xl shadow-lg overflow-hidden`}>
      <div className={`px-6 py-4 border-b ${colors.border}`}>
        <h3 className={`text-lg font-semibold ${colors.text}`}>Team Attendance</h3>
        <p className={`text-sm ${colors.textSecondary} mt-1`}>Current status of all team members</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className={`min-w-full divide-y ${colors.border}`}>
          <thead className={`${colors.bg}`}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
                Employee
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
                Department
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
                Status
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
                Clock In Time
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${colors.textSecondary} uppercase tracking-wider`}>
                Clock Out Time
              </th>
            </tr>
          </thead>
          <tbody className={`${colors.cardBg} divide-y ${colors.border}`}>
            {employees.map((employee) => (
              <tr key={employee.id} className={`${colors.hover} transition-colors`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="ml-4">
                      <div className={`text-sm font-medium ${colors.text}`}>{employee.name}</div>
                      <div className={`text-sm ${colors.textSecondary}`}>{employee.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm ${colors.text}`}>{employee.department}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStatusBadge(employee.status)}>
                    <span className="mr-2">{getStatusIcon(employee.status)}</span>
                    {getStatusText(employee.status)}
                  </span>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${colors.text}`}>
                  {employee.clockInTime || '-'}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${colors.text}`}>
                  {employee.clockOutTime || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamAttendanceTable;
