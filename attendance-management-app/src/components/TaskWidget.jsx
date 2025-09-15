import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const TaskWidget = ({ employee, tasks, projects }) => {
  const { colors } = useTheme();
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Find tasks assigned to the employee
  const userTasks = tasks.filter(task => task.assignedTo === employee.id);

  const filteredTasks = selectedStatus === 'all' 
    ? userTasks 
    : userTasks.filter(task => task.status === selectedStatus);

  const getStatusColor = (status) => {
    const statusColors = {
      'todo': 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
      'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'completed': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'blocked': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return statusColors[status] || statusColors.todo;
  };

  const getPriorityIcon = (priority) => {
    const priorityIcons = {
      high: '🔴',
      medium: '🟡',
      low: '🟢'
    };
    return priorityIcons[priority] || '⚪';
  };

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && filteredTasks.find(t => t.dueDate === dueDate)?.status !== 'completed';
  };

  const taskStatusCounts = {
    todo: userTasks.filter(t => t.status === 'todo').length,
    'in-progress': userTasks.filter(t => t.status === 'in-progress').length,
    completed: userTasks.filter(t => t.status === 'completed').length
  };

  return (
    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={`text-lg font-semibold ${colors.text}`}>My Tasks</h3>
          <p className={`text-sm ${colors.textSecondary}`}>
            {filteredTasks.length} of {userTasks.length} tasks
          </p>
        </div>
        <div className="text-2xl">✅</div>
      </div>

      {/* Status Filter */}
      <div className="mb-6">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'all', label: 'All', count: userTasks.length },
            { key: 'todo', label: 'To Do', count: taskStatusCounts.todo },
            { key: 'in-progress', label: 'In Progress', count: taskStatusCounts['in-progress'] },
            { key: 'completed', label: 'Done', count: taskStatusCounts.completed }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedStatus(filter.key)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedStatus === filter.key
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                  : `${colors.hover} ${colors.textSecondary}`
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📝</div>
            <p className={colors.textSecondary}>
              {selectedStatus === 'all' ? 'No tasks assigned' : `No ${selectedStatus.replace('-', ' ')} tasks`}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div key={task.id} className={`border rounded-lg p-4 ${colors.border} transition-all duration-200 hover:${colors.shadow}`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start space-x-3">
                  <span className="text-sm mt-1">{getPriorityIcon(task.priority)}</span>
                  <div className="flex-1">
                    <h4 className={`font-medium text-sm ${colors.text} ${task.status === 'completed' ? 'line-through opacity-75' : ''}`}>
                      {task.title}
                    </h4>
                    <p className={`text-xs ${colors.textSecondary} mt-1 line-clamp-2`}>
                      {task.description}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
                  {task.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-4">
                  <div>
                    <span className={colors.textSecondary}>Project:</span>
                    <span className={`ml-1 ${colors.text} font-medium`}>
                      {getProjectName(task.projectId)}
                    </span>
                  </div>
                  <div className={isOverdue(task.dueDate) ? 'text-red-500' : colors.textSecondary}>
                    <span>Due:</span>
                    <span className="ml-1 font-medium">
                      {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                    {isOverdue(task.dueDate) && <span className="ml-1">⚠️</span>}
                  </div>
                </div>
                <div className={colors.textSecondary}>
                  {task.completedHours}/{task.estimatedHours}h
                </div>
              </div>

              {/* Progress Bar for in-progress tasks */}
              {task.status === 'in-progress' && task.estimatedHours > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className={colors.textSecondary}>Progress</span>
                    <span className={colors.textSecondary}>
                      {Math.round((task.completedHours / task.estimatedHours) * 100)}%
                    </span>
                  </div>
                  <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5`}>
                    <div 
                      className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((task.completedHours / task.estimatedHours) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Tags */}
              {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {task.tags.map((tag, index) => (
                    <span 
                      key={index} 
                      className={`px-2 py-1 text-xs rounded-full ${colors.hover} ${colors.textSecondary}`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Task Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-4 gap-3 text-center">
          <div>
            <div className={`text-lg font-bold ${colors.text}`}>
              {taskStatusCounts.todo}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>To Do</div>
          </div>
          <div>
            <div className={`text-lg font-bold text-blue-600`}>
              {taskStatusCounts['in-progress']}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>In Progress</div>
          </div>
          <div>
            <div className={`text-lg font-bold text-green-600`}>
              {taskStatusCounts.completed}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Completed</div>
          </div>
          <div>
            <div className={`text-lg font-bold text-red-600`}>
              {userTasks.filter(t => isOverdue(t.dueDate)).length}
            </div>
            <div className={`text-xs ${colors.textSecondary}`}>Overdue</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskWidget;
