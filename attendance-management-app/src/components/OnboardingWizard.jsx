import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const OnboardingWizard = ({ onComplete }) => {
  const { colors } = useTheme();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: ''
    },
    workInfo: {
      department: '',
      role: '',
      manager: '',
      startDate: '',
      employeeId: ''
    },
    preferences: {
      theme: 'system',
      notifications: {
        email: true,
        push: true,
        sms: false
      },
      colorScheme: 'default'
    }
  });

  const steps = [
    {
      id: 1,
      title: 'Personal Information',
      description: 'Tell us about yourself',
      icon: '👤'
    },
    {
      id: 2,
      title: 'Work Information',
      description: 'Your role and department',
      icon: '💼'
    },
    {
      id: 3,
      title: 'Preferences',
      description: 'Customize your experience',
      icon: '⚙️'
    },
    {
      id: 4,
      title: 'Welcome!',
      description: 'All set to get started',
      icon: '🎉'
    }
  ];

  const departments = ['Engineering', 'Product', 'Design', 'HR', 'Marketing', 'Sales'];
  const managers = ['Sarah Johnson', 'David Wilson', 'Emily Davis', 'Mark Thompson'];
  const colorSchemes = [
    { value: 'default', label: 'Default Purple', preview: 'bg-purple-500' },
    { value: 'corporate', label: 'Corporate Blue', preview: 'bg-blue-500' },
    { value: 'modern', label: 'Modern Teal', preview: 'bg-teal-500' }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setLoading(true);
    setTimeout(() => {
      onComplete(formData);
    }, 2000);
  };

  const isStepValid = (step) => {
    switch (step) {
      case 1:
        return formData.personalInfo.firstName && formData.personalInfo.lastName && formData.personalInfo.email;
      case 2:
        return formData.workInfo.department && formData.workInfo.role && formData.workInfo.manager;
      case 3:
        return true; // Preferences are optional
      default:
        return true;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.personalInfo.firstName}
                  onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                  className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.personalInfo.lastName}
                  onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                  className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Enter your last name"
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Email Address *
              </label>
              <input
                type="email"
                value={formData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="your.email@company.com"
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Department *
              </label>
              <select
                value={formData.workInfo.department}
                onChange={(e) => handleInputChange('workInfo', 'department', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              >
                <option value="">Select your department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Job Role *
              </label>
              <input
                type="text"
                value={formData.workInfo.role}
                onChange={(e) => handleInputChange('workInfo', 'role', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                placeholder="e.g. Software Engineer, Product Manager"
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Manager *
              </label>
              <select
                value={formData.workInfo.manager}
                onChange={(e) => handleInputChange('workInfo', 'manager', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              >
                <option value="">Select your manager</option>
                {managers.map(manager => (
                  <option key={manager} value={manager}>{manager}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-2`}>
                Start Date
              </label>
              <input
                type="date"
                value={formData.workInfo.startDate}
                onChange={(e) => handleInputChange('workInfo', 'startDate', e.target.value)}
                className={`w-full px-3 py-2 border ${colors.border} rounded-lg ${colors.cardBg} ${colors.text} focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-3`}>
                Color Scheme
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {colorSchemes.map(scheme => (
                  <button
                    key={scheme.value}
                    onClick={() => handleInputChange('preferences', 'colorScheme', scheme.value)}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.preferences.colorScheme === scheme.value
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : `border-gray-200 dark:border-gray-700 ${colors.hover}`
                    }`}
                  >
                    <div className={`w-8 h-8 ${scheme.preview} rounded-full mx-auto mb-2`}></div>
                    <div className={`text-sm font-medium ${colors.text}`}>{scheme.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${colors.text} mb-3`}>
                Notification Preferences
              </label>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferences.notifications.email}
                    onChange={(e) => handleInputChange('preferences', 'notifications', {
                      ...formData.preferences.notifications,
                      email: e.target.checked
                    })}
                    className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className={`text-sm ${colors.text}`}>Email notifications</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferences.notifications.push}
                    onChange={(e) => handleInputChange('preferences', 'notifications', {
                      ...formData.preferences.notifications,
                      push: e.target.checked
                    })}
                    className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className={`text-sm ${colors.text}`}>Push notifications</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferences.notifications.sms}
                    onChange={(e) => handleInputChange('preferences', 'notifications', {
                      ...formData.preferences.notifications,
                      sms: e.target.checked
                    })}
                    className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className={`text-sm ${colors.text}`}>SMS notifications</span>
                </label>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className={`text-2xl font-bold ${colors.text} mb-4`}>
              Welcome to AttendanceHub!
            </h3>
            <p className={`${colors.textSecondary} mb-6`}>
              Your profile has been set up successfully. You're all ready to start using the platform.
            </p>
            <div className={`${colors.cardBg} border ${colors.border} rounded-lg p-6 max-w-md mx-auto`}>
              <h4 className={`text-lg font-semibold ${colors.text} mb-3`}>Your Profile Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className={colors.textSecondary}>Name:</span>
                  <span className={colors.text}>
                    {formData.personalInfo.firstName} {formData.personalInfo.lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={colors.textSecondary}>Department:</span>
                  <span className={colors.text}>{formData.workInfo.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className={colors.textSecondary}>Role:</span>
                  <span className={colors.text}>{formData.workInfo.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className={colors.textSecondary}>Manager:</span>
                  <span className={colors.text}>{formData.workInfo.manager}</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${colors.bg} flex items-center justify-center p-4`}>
      <div className={`max-w-2xl w-full ${colors.cardBg} rounded-2xl ${colors.shadow} overflow-hidden`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 px-8 py-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Welcome to AttendanceHub</h1>
            <div className="text-4xl">{steps[currentStep - 1]?.icon}</div>
          </div>
          <p className="opacity-90">Let's get your account set up in just a few steps</p>
        </div>

        {/* Progress Bar */}
        <div className="px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  currentStep > step.id 
                    ? 'bg-green-500 text-white' 
                    : currentStep === step.id 
                      ? 'bg-purple-500 text-white' 
                      : `${colors.cardBg} border-2 ${colors.border} ${colors.textSecondary}`
                }`}>
                  {currentStep > step.id ? '✓' : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-16 mx-2 ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className={`text-xl font-semibold ${colors.text}`}>
              {steps[currentStep - 1]?.title}
            </h2>
            <p className={`${colors.textSecondary} text-sm`}>
              {steps[currentStep - 1]?.description}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          {renderStepContent()}
        </div>

        {/* Actions */}
        <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              currentStep === 1
                ? 'text-gray-400 cursor-not-allowed'
                : `${colors.textSecondary} hover:${colors.text} ${colors.hover}`
            }`}
          >
            Previous
          </button>
          
          {currentStep === steps.length ? (
            <button
              onClick={handleComplete}
              disabled={loading}
              className="px-8 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Setting up...
                </>
              ) : (
                'Complete Setup'
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isStepValid(currentStep)}
              className="px-8 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;
