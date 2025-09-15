import React, { useState } from 'react';
import { useTheme } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import Sidebar from './components/Sidebar';
import EmployeeDashboard from './components/EmployeeDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import LeaveRequestForm from './components/LeaveRequestForm';
import AttendanceCalendar from './components/AttendanceCalendar';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import EnhancedEmployeeProfile from './components/EnhancedEmployeeProfile';
import OnboardingWizard from './components/OnboardingWizard';
import ProfilePage from './components/ProfilePage';
import {
  enhancedEmployees as initialEmployees,
  leaveRequests as initialLeaveRequests,
  regularizationRequests as initialRegularizationRequests,
  aiCaptions,
  currentEmployee,
  calendarData,
  analyticsData,
  notifications as initialNotifications,
  managerStats as initialManagerStats,
  projects as initialProjects,
  tasks as initialTasks,
  teams as initialTeams,
  userSettings as initialUserSettings
} from './mockData';

function App() {
  const { colors } = useTheme();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isManagerView, setIsManagerView] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [employees, setEmployees] = useState(initialEmployees);
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [regularizationRequests, setRegularizationRequests] = useState(initialRegularizationRequests);
  const [employee, setEmployee] = useState(currentEmployee);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [teams, setTeams] = useState(initialTeams);
  const [userSettings, setUserSettings] = useState(initialUserSettings);
  const [loading, setLoading] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(userSettings.isNewUser);

  // Calculate dynamic manager stats
  const managerStats = {
    totalEmployees: employees.length,
    presentToday: employees.filter(emp => emp.status === "present").length,
    onLeave: employees.filter(emp => emp.status === "on-leave").length,
    absent: employees.filter(emp => emp.status === "absent").length,
    pendingRequests: [...leaveRequests, ...regularizationRequests].filter(req => req.status === "pending").length
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleToggleManagerView = () => {
    const newIsManagerView = !isManagerView;
    setIsManagerView(newIsManagerView);
    if (newIsManagerView) {
      // If we are now in manager view, switch to the manager dashboard
      setCurrentPage('manager-dashboard');
    } else {
      // Otherwise, switch to the employee dashboard
      setCurrentPage('dashboard');
    }
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleClockAction = () => {
    setLoading(true);
    
    setTimeout(() => {
      const currentTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      // Update current employee
      const updatedEmployee = {
        ...employee,
        clockedIn: !employee.clockedIn,
        clockInTime: !employee.clockedIn ? currentTime : employee.clockInTime,
        clockOutTime: employee.clockedIn ? currentTime : null,
        status: !employee.clockedIn ? 'present' : 'absent'
      };
      
      setEmployee(updatedEmployee);

      // Update employee in the employees list
      setEmployees(prevEmployees => 
        prevEmployees.map(emp => 
          emp.id === employee.id ? updatedEmployee : emp
        )
      );

      
      setLoading(false);
    }, 800);
  };

  const handleSubmitLeaveRequest = (newRequest) => {
    setLoading(true);
    setTimeout(() => {
      setLeaveRequests(prevRequests => [...prevRequests, newRequest]);
      
      // Add notification to manager
      const newNotification = {
        id: Date.now(),
        type: 'request',
        title: 'New Leave Request',
        message: `${employee.name} submitted a ${newRequest.type.toLowerCase()} request for review.`,
        time: 'Just now',
        read: false,
        priority: 'high'
      };
      
      setNotifications(prev => ({
        ...prev,
        manager: [newNotification, ...prev.manager]
      }));
      
      setLoading(false);
    }, 1000);
  };

  const handleApproveRequest = (requestId, requestType) => {
    setLoading(true);
    setTimeout(() => {
      if (requestType === 'leave') {
        setLeaveRequests(prevRequests =>
          prevRequests.map(req =>
            req.id === requestId ? { ...req, status: 'approved' } : req
          )
        );
      } else {
        setRegularizationRequests(prevRequests =>
          prevRequests.map(req =>
            req.id === requestId ? { ...req, status: 'approved' } : req
          )
        );
      }
      
      // Add notification to employee
      const newNotification = {
        id: Date.now(),
        type: 'approval',
        title: 'Request Approved',
        message: `Your ${requestType} request has been approved by your manager.`,
        time: 'Just now',
        read: false,
        priority: 'high'
      };
      
      setNotifications(prev => ({
        ...prev,
        employee: [newNotification, ...prev.employee]
      }));
      
      setLoading(false);
    }, 800);
  };

  const handleRejectRequest = (requestId, requestType) => {
    setLoading(true);
    setTimeout(() => {
      if (requestType === 'leave') {
        setLeaveRequests(prevRequests =>
          prevRequests.map(req =>
            req.id === requestId ? { ...req, status: 'rejected' } : req
          )
        );
      } else {
        setRegularizationRequests(prevRequests =>
          prevRequests.map(req =>
            req.id === requestId ? { ...req, status: 'rejected' } : req
          )
        );
      }
      
      // Add notification to employee
      const newNotification = {
        id: Date.now(),
        type: 'rejection',
        title: 'Request Rejected',
        message: `Your ${requestType} request has been rejected. Please contact your manager for details.`,
        time: 'Just now',
        read: false,
        priority: 'high'
      };
      
      setNotifications(prev => ({
        ...prev,
        employee: [newNotification, ...prev.employee]
      }));
      
      setLoading(false);
    }, 800);
  };

  // Notification handlers
  const handleMarkNotificationAsRead = (notificationId, userType) => {
    setNotifications(prev => ({
      ...prev,
      [userType]: prev[userType].map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    }));
  };

  const handleMarkAllNotificationsAsRead = (userType) => {
    setNotifications(prev => ({
      ...prev,
      [userType]: prev[userType].map(notif => ({ ...notif, read: true }))
    }));
  };

  const handleOnboardingComplete = (onboardingData) => {
    // Update user settings
    setUserSettings(prev => ({
      ...prev,
      isNewUser: false,
      hasCompletedOnboarding: true,
      selectedColorScheme: onboardingData.preferences.colorScheme,
      notifications: onboardingData.preferences.notifications
    }));

    // Create new employee based on onboarding data
    const newEmployee = {
      ...employee,
      name: `${onboardingData.personalInfo.firstName} ${onboardingData.personalInfo.lastName}`,
      email: onboardingData.personalInfo.email,
      phone: onboardingData.personalInfo.phone,
      department: onboardingData.workInfo.department,
      role: onboardingData.workInfo.role,
      manager: onboardingData.workInfo.manager
    };

    setEmployee(newEmployee);
    setShowOnboarding(false);

    // Add welcome notification
    const welcomeNotification = {
      id: Date.now(),
      type: 'info',
      title: 'Welcome to AttendanceHub!',
      message: 'Your profile has been set up successfully. Explore the dashboard to get started.',
      time: 'Just now',
      read: false,
      priority: 'low'
    };

    setNotifications(prev => ({
      ...prev,
      employee: [welcomeNotification, ...prev.employee]
    }));
  };

  // Show onboarding if user is new
  if (showOnboarding && userSettings.isNewUser) {
    return <OnboardingWizard onComplete={handleOnboardingComplete} />;
  }

  return (
    <UserProvider>
      <div className={`min-h-screen ${colors.bg} transition-colors duration-300 flex`}>
        <Sidebar
          currentPage={currentPage}
          onPageChange={handlePageChange}
          isManagerView={isManagerView}
          onToggleManagerView={handleToggleManagerView}
          notifications={notifications}
          onMarkNotificationAsRead={handleMarkNotificationAsRead}
          onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
        />
        
        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-20 md:ml-64'}`}>
          {loading && (
            <div className="fixed inset-0 bg-black bg-opacity-20 z-40 flex items-center justify-center">
              <div className={`${colors.cardBg} p-6 rounded-lg shadow-xl flex items-center space-x-3`}>
                <svg className="animate-spin h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className={`${colors.text} font-medium`}>Loading...</span>
              </div>
            </div>
          )}
          
          {isManagerView ? (
            <>
              {currentPage === 'manager-dashboard' && (
                <ManagerDashboard
                  employees={employees}
                  leaveRequests={leaveRequests}
                  regularizationRequests={regularizationRequests}
                  aiCaptions={aiCaptions}
                  onApproveRequest={handleApproveRequest}
                  onRejectRequest={handleRejectRequest}
                  managerStats={managerStats}
                  projects={projects}
                  tasks={tasks}
                  teams={teams}
                />
              )}
              {currentPage === 'analytics' && (
                <div className={`min-h-screen ${colors.bg} py-8`}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnalyticsDashboard analyticsData={ analyticsData } />
                  </div>
                </div>
              )}
              {currentPage === 'org-chart' && (
                <div className={`min-h-screen ${colors.bg} py-8`}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className={`text-3xl font-bold ${colors.text} mb-8`}>Organizational Structure</h1>
                    <p className={`${colors.textSecondary} mb-8`}>Interactive company hierarchy and team structure</p>
                    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-8 text-center`}>
                      <div className="text-6xl mb-4">🏢</div>
                      <h3 className={`text-xl font-semibold ${colors.text} mb-2`}>Org Chart Coming Soon</h3>
                      <p className={colors.textSecondary}>Interactive organizational structure visualization will be available here.</p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {currentPage === 'dashboard' && (
                <EmployeeDashboard
                  employee={employee}
                  onClockAction={handleClockAction}
                  projects={projects}
                  tasks={tasks}
                  teams={teams}
                  employees={employees}
                />
              )}
              {currentPage === 'leave-request' && (
                <LeaveRequestForm
                  employee={employee}
                  onSubmitLeaveRequest={handleSubmitLeaveRequest}
                />
              )}
              {currentPage === 'calendar' && (
                <div className={`min-h-screen ${colors.bg} py-8`}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <AttendanceCalendar calendarData={calendarData} isManagerView={false} />
                      <EnhancedEmployeeProfile employee={employee} />
                    </div>
                  </div>
                </div>
              )}
              {currentPage === 'org-chart' && (
                <div className={`min-h-screen ${colors.bg} py-8`}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className={`text-3xl font-bold ${colors.text} mb-8`}>Organizational Structure</h1>
                    <p className={`${colors.textSecondary} mb-8`}>Company hierarchy and team relationships</p>
                    <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-8 text-center`}>
                      <div className="text-6xl mb-4">🏢</div>
                      <h3 className={`text-xl font-semibold ${colors.text} mb-2`}>Org Chart Coming Soon</h3>
                      <p className={colors.textSecondary}>Interactive organizational structure visualization will be available here.</p>
                    </div>
                  </div>
                </div>
              )}
              {currentPage === 'profile' && <ProfilePage />}
            </>
          )}
        </div>
      </div>
    </UserProvider>
  );
}

export default App;
