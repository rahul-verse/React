import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import ClockingWidget from './ClockingWidget';
import ProfileCard from './ProfileCard';
import TeamWidget from './TeamWidget';
import ProjectWidget from './ProjectWidget';
import TaskWidget from './TaskWidget';
import AttendanceCalendar from './AttendanceCalendar';
import { calendarData } from '../mockData';

const EmployeeDashboard = ({ employee, onClockAction, projects, tasks, teams, employees }) => {
  const { colors } = useTheme();

  return (
    <div className={`min-h-screen ${colors.bg} py-8 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-3xl font-bold ${colors.text} flex items-center`}>
                Welcome back, {employee.name.split(' ')[0]}! 
                <span className="ml-2 text-2xl">✨</span>
              </h1>
              <p className={`${colors.textSecondary} mt-2`}>
                Ready to make today productive? Check your tasks and projects below.
              </p>
            </div>
            <div className="text-6xl opacity-50">👋</div>
          </div>
        </div>

        {/* Top Row - Profile, Team, and Clocking */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ProfileCard employee={employee} />
          <TeamWidget employee={employee} teams={teams} employees={employees} />
          <ClockingWidget employee={employee} onClockAction={onClockAction} />
        </div>

        {/* Middle Row - Projects and Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ProjectWidget employee={employee} projects={projects} />
          <TaskWidget employee={employee} tasks={tasks} projects={projects} />
        </div>

        {/* Bottom Row - Calendar and Quick Stats */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Attendance Calendar */}
          <div className="xl:col-span-2">
            <AttendanceCalendar calendarData={calendarData} isManagerView={false} />
          </div>
          
          {/* Quick Stats */}
          <div className="space-y-4">
            <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">8.5h</div>
                <div className={colors.textSecondary}>Average Daily Hours</div>
                <div className="mt-2 text-xs text-blue-600">↑ 0.3h from last month</div>
              </div>
            </div>
            
            <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">22</div>
                <div className={colors.textSecondary}>Days Present This Month</div>
                <div className="mt-2 text-xs text-green-600">🎯 Perfect attendance</div>
              </div>
            </div>
            
            <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
                <div className={colors.textSecondary}>Attendance Rate</div>
                <div className="mt-2 text-xs text-purple-600">⭐ Excellent performance</div>
              </div>
            </div>
            
            <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6 transition-all duration-300 hover:${colors.shadow}-lg`}>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
                <div className={colors.textSecondary}>Overtime Hours</div>
                <div className="mt-2 text-xs text-orange-600">📊 This month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
