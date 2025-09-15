import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ProjectWidget = ({ employee, projects }) => {
  const { colors } = useTheme();

  // Find projects where the employee is a team member
  const userProjects = projects.filter(project => 
    project.team.includes(employee.id)
  );

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800',
      green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-800',
      purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-200 dark:border-purple-800',
      red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800',
      yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800'
    };
    return colorMap[color] || colorMap.blue;
  };

  const getStatusIcon = (status) => {
    const statusIcons = {
      active: '🚀',
      planning: '📋',
      completed: '✅',
      paused: '⏸️'
    };
    return statusIcons[status] || '📋';
  };

  const getPriorityColor = (priority) => {
    const priorityColors = {
      high: 'text-red-500',
      medium: 'text-yellow-500',
      low: 'text-green-500'
    };
    return priorityColors[priority] || 'text-gray-500';
  };

  if (userProjects.length === 0) {
    return (
      <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
        <h3 className={`text-lg font-semibold ${colors.text} mb-4`}>My Projects</h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">📂</div>
          <p className={colors.textSecondary}>No projects assigned</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`text-lg font-semibold ${colors.text}`}>My Projects</h3>
          <p className={`text-sm ${colors.textSecondary}`}>
            {userProjects.length} active project{userProjects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="text-2xl">📂</div>
      </div>

      <div className="space-y-4">
        {userProjects.map((project) => (
          <div key={project.id} className={`border rounded-lg p-4 ${getColorClasses(project.color)}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                <span className="text-lg mr-2">{getStatusIcon(project.status)}</span>
                <div>
                  <h4 className="font-semibold text-sm">{project.name}</h4>
                  <p className="text-xs opacity-80 mt-1">{project.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-xs font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                <div 
                  className="bg-current h-2 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Project Details */}
            <div className="flex justify-between text-xs">
              <div>
                <span className="opacity-80">Due:</span>
                <span className="ml-1 font-medium">
                  {new Date(project.endDate).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="opacity-80">Team:</span>
                <span className="ml-1 font-medium">{project.team.length} members</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {userProjects.filter(p => p.status === 'active').length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Active</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {Math.round(userProjects.reduce((acc, p) => acc + p.progress, 0) / userProjects.length)}%
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Avg Progress</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {userProjects.filter(p => p.priority === 'high').length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>High Priority</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectWidget;
