import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const TeamWidget = ({ employee, teams, employees }) => {
  const { colors } = useTheme();

  // Find the team this employee belongs to
  const userTeam = teams.find(team => 
    team.members.includes(employee.id) || team.lead === employee.id
  );

  if (!userTeam) {
    return (
      <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
        <h3 className={`text-lg font-semibold ${colors.text} mb-4`}>My Team</h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">👥</div>
          <p className={colors.textSecondary}>No team assigned</p>
        </div>
      </div>
    );
  }

  const teamMembers = employees.filter(emp => 
    userTeam.members.includes(emp.id) || emp.id === userTeam.lead
  );

  const teamLead = employees.find(emp => emp.id === userTeam.lead);

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`text-lg font-semibold ${colors.text}`}>{userTeam.name}</h3>
          <p className={`text-sm ${colors.textSecondary}`}>{userTeam.description}</p>
        </div>
        <div className="text-2xl">👥</div>
      </div>

      {/* Team Lead */}
      <div className="mb-4">
        <h4 className={`text-sm font-medium ${colors.textSecondary} mb-2`}>Team Lead</h4>
        <div className="flex items-center p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
            {teamLead.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="ml-3 flex-1">
            <p className={`text-sm font-medium ${colors.text}`}>{teamLead.name}</p>
            <p className={`text-xs ${colors.textSecondary}`}>{teamLead.role}</p>
          </div>
          <div className={`w-3 h-3 rounded-full ${
            teamLead.status === 'present' 
              ? 'bg-green-400'
              : teamLead.status === 'absent'
              ? 'bg-red-400'
              : 'bg-yellow-400'
          }`}></div>
        </div>
      </div>

      {/* Team Members */}
      <div>
        <h4 className={`text-sm font-medium ${colors.textSecondary} mb-3`}>
          Team Members ({teamMembers.filter(member => member.id !== userTeam.lead).length})
        </h4>
        <div className="space-y-2">
          {teamMembers
            .filter(member => member.id !== userTeam.lead)
            .map((member) => (
              <div key={member.id} className={`flex items-center p-3 rounded-lg ${colors.hover} transition-colors`}>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-3 flex-1">
                  <p className={`text-sm font-medium ${colors.text}`}>
                    {member.name}
                    {member.id === employee.id && (
                      <span className="text-xs text-purple-600 ml-2">(You)</span>
                    )}
                  </p>
                  <p className={`text-xs ${colors.textSecondary}`}>{member.role}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  member.status === 'present' 
                    ? 'bg-green-400'
                    : member.status === 'absent'
                    ? 'bg-red-400'
                    : 'bg-yellow-400'
                }`}></div>
              </div>
            ))}
        </div>
      </div>

      {/* Team Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {teamMembers.filter(m => m.status === 'present').length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Present</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {teamMembers.filter(m => m.status === 'on-leave').length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>On Leave</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {teamMembers.filter(m => m.status === 'absent').length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Absent</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamWidget;
