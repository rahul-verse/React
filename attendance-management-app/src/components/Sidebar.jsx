/* The above code is a React component called `Sidebar` that represents a sidebar navigation menu. Here
 is a summary of what the code is doing: */
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
// The Sidebar component receives several props to control its behavior and appearance.
const Sidebar = ({
  currentPage,
  onPageChange,
  isManagerView,
  onToggleManagerView,
  notifications,
  onMarkNotificationAsRead,
  onMarkAllNotificationsAsRead,
  isCollapsed,
  onToggleCollapse,
}) => {
  // Destructure theme-related values from the ThemeContext.
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { user } = useUser();
  // Calculate the number of unread notifications based on the current view (manager or employee).
  const unreadCount = (isManagerView ? notifications.manager : notifications.employee).filter(n => !n.read).length;

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
      ),
      managerOnly: false,
    },
    {
      id: 'leave-request',
      label: 'Leave Request',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
        </svg>
      ),
      managerOnly: false,
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
      ),
      managerOnly: false,
    },
    {
      id: 'manager-dashboard',
      label: 'Manager View',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-1.78-4.125a6 6 0 00-9.44-1.684"></path>
        </svg>
      ),
      managerOnly: true,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
        </svg>
      ),
      managerOnly: true,
    },
    {
      id: 'profile',
      label: 'Profile',
      
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
      ),
      managerOnly: false,
    },
    
    {
      id: 'toggle-view',
      label: isManagerView ? 'Employee View' : 'Manager View',
      action: onToggleManagerView,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {isManagerView 
            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          }
        </svg>
      ),
      managerOnly: false,
    },
  ];


// Filter menu items based on whether the manager view is active.
const filteredMenuItems = menuItems.filter(item => {
  if (isManagerView) {
    // Hide "Profile" in Manager view
    return (item.id !== 'profile' && item.id !== 'calendar' && item.id !== 'leave-request' && item.id !=='dashboard');
  }
  // Hide managerOnly items in Employee view
  return !item.managerOnly;
});



  return (
    <aside className={`h-screen ${colors.sidebarBg} border-r ${colors.border} fixed left-0 top-0 z-40 transition-all duration-300 flex flex-col ${isCollapsed ? 'w-20' : 'w-20 md:w-64'}`}>
      {/* Logo/Brand */}
      <div className={`flex items-center justify-between h-20 border-b px-4 ${colors.border} flex-shrink-0`}>
  <div className="flex items-center space-x-4">
    <div className={`w-14 h-14 rounded-lg ${colors.bg} flex items-center justify-center`}>
      <img
        src="src/assets/agreeya.png"
        alt="Agreeya Logo"
        className="w-full h-full object-contain"
      />
    </div>
    {!isCollapsed && (
      <div className="flex flex-col">
        <h1 className={`text-lg font-bold ${colors.text}`}>
          AgreeyaHub
        </h1>
<p className={`text-sm ${colors.textMuted} ${colors.text}`}>
          Professional Portal
        </p>
      </div>
    )}
  </div>
</div>


      {/* User Profile Section */}
      <div className={`p-4 border-b ${colors.border}`}>
        <div className={`flex items-center overflow-hidden transition-all duration-300 ${isCollapsed ? 'justify-center' : ''}`}>
          <img
            src={user.profilePicture || 'src/assets/gon_photo.jpg'}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover-fit flex-shrink-0"
          />
          <div className={`ml-3 opacity-0 transition-opacity duration-200 ${isCollapsed ? 'hidden' : 'hidden md:block md:opacity-100'}`}>
              <p className={`text-sm font-medium ${colors.text}`}>
                {user.name}
              </p>
              <p className={`text-xs ${colors.textMuted} ${colors.text}`}>
                {user.role}
              </p>
            </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {filteredMenuItems.map((item) => {
          const isActive = 
            (item.id === 'dashboard' && (currentPage === 'dashboard' || currentPage === 'manager-dashboard')) ||
            (item.id === 'manager-dashboard' && (currentPage === 'dashboard' || currentPage === 'manager-dashboard')) ||
            (item.id !== 'dashboard' && item.id !== 'manager-dashboard' && currentPage === item.id);

          return (
            <a
              key={item.id}
              href="#"
              onClick={(e) => { e.preventDefault(); item.action ? item.action() : onPageChange(item.id); }}
              className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 group relative ${
                isActive
                  ? `${colors.active} ${colors.text}`
                  : `${colors.textSecondary} ${colors.hoverText} ${colors.hover}`
              }`}
            >
              <div className="flex-shrink-0 w-6 h-6">{item.icon}</div>
              <span className={`ml-4 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 ${isCollapsed ? 'hidden' : 'hidden md:inline md:opacity-100'}`}>{item.label}</span>
              {isCollapsed && (
                <div className="absolute left-20 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                  {item.label}
                </div>
              )}
            </a>
          );
        })}
      </nav>

      {/* Footer Controls */}
      {/* Theme Toggle Button */}
      <div className={`p-2 mt-auto border-t ${colors.border} space-y-1`}>
        <button
          onClick={toggleTheme}
          className={`w-full flex items-center p-3 rounded-lg ${colors.hover} transition-colors group relative`}
        >
          <div className={`flex-shrink-0 w-6 h-6 ${colors.textSecondary} group-hover:${colors.text}`}>
            {isDarkMode ? (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            ) : (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            )}
          </div>
          <span className={`ml-4 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 ${colors.textSecondary} group-hover:${colors.text} ${isCollapsed ? 'hidden' : 'hidden md:inline md:opacity-100'}`}>
            {isDarkMode ? 'Light' : 'Dark'} Mode
          </span>
          {isCollapsed && (
            <div className="absolute left-20 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </div>
          )}
        </button>

      
        {/* Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className={`w-full items-center p-3 rounded-lg ${colors.hover} transition-colors hidden md:flex group relative`}
        >
          <div className={`flex-shrink-0 w-6 h-6 transition-transform duration-300 ${colors.textSecondary} group-hover:${colors.text} ${isCollapsed ? 'rotate-180' : ''}`}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
          </div>
          <span className={`ml-4 text-sm font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 ${colors.textSecondary} group-hover:${colors.text} ${isCollapsed ? 'hidden' : 'hidden md:inline md:opacity-100'}`}>
            Collapse
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;