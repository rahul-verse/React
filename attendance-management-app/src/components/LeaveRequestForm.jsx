/* The above code is a React component called `LeaveRequestForm`. It is a form component that allows an
employee to submit a leave request. Here is a summary of what the code is doing: */
import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const LeaveRequestForm = ({ employee, onSubmitLeaveRequest }) => {
  const [formData, setFormData] = useState({
    type: 'Vacation',
    startDate: '',
    endDate: '',
    reason: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { colors, isDarkMode } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call delay
    setTimeout(() => {
      const newRequest = {
        id: Date.now(),
        employeeId: employee.id,
        employeeName: employee.name,
        type: formData.type,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
        status: 'pending',
        submittedDate: new Date().toISOString().split('T')[0],
        days: calculateDays()
      };

      onSubmitLeaveRequest(newRequest);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form
      setFormData({
        type: 'Vacation',
        startDate: '',
        endDate: '',
        reason: ''
      });

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className={`min-h-screen py-8 transition-colors duration-200 ${colors.bg}`}>
      <div className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${colors.text}`}>Request Leave</h1>
          <p className={`mt-2 ${colors.textSecondary}`}>Submit a new leave request for approval</p>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <div className={`mb-6 p-4 rounded-lg border transition-colors duration-200 ${
            isDarkMode 
              ? 'bg-green-900/20 border-green-700 text-green-300' 
              : 'bg-green-50 border-green-200 text-green-800'
          }`}>
            <div className="flex items-center">
              <svg className={`w-6 h-6 mr-3 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p className="font-medium">Leave request submitted successfully!</p>
            </div>
          </div>
        )}

        {/* Form */}
        <div className={`rounded-xl transition-colors duration-200 ${colors.cardBg} ${colors.shadow}`}>
          <div className={`px-6 py-4 border-b ${colors.border}`}>
            <h2 className={`text-lg font-semibold ${colors.text}`}>Leave Request Details</h2>
            <p className={`text-sm mt-1 ${colors.textSecondary}`}>Fill out the form below to request time off</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Leave Type */}
            <div>
              <label htmlFor="type" className={`block text-sm font-medium mb-2 ${colors.text}`}>
                Leave Type
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className={`w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="Vacation">Vacation</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Personal">Personal</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="startDate" className={`block text-sm font-medium mb-2 ${colors.text}`}>
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className={`w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>
              <div>
                <label htmlFor="endDate" className={`block text-sm font-medium mb-2 ${colors.text}`}>
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                  className={`w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>
            </div>

            {/* Duration Display */}
            {formData.startDate && formData.endDate && calculateDays() > 0 && (
              <div className={`p-3 border rounded-lg transition-colors duration-200 ${
                isDarkMode
                  ? 'bg-blue-900/20 border-blue-700 text-blue-300'
                  : 'bg-blue-50 border-blue-200 text-blue-800'
              }`}>
                <p className="text-sm">
                  <span className="font-medium">Duration:</span> {calculateDays()} day{calculateDays() > 1 ? 's' : ''}
                </p>
              </div>
            )}

            {/* Reason */}
            <div>
              <label htmlFor="reason" className={`block text-sm font-medium mb-2 ${colors.text}`}>
                Reason
              </label>
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Please provide a brief explanation for your leave request..."
                className={`w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none ${
                  isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>

            {/* Employee Info */}
            <div className={`rounded-lg p-4 transition-colors duration-200 ${
              isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'
            }`}>
              <h3 className={`text-sm font-medium mb-2 ${colors.text}`}>Request Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className={colors.textSecondary}>Employee:</span>
                  <span className={`ml-2 font-medium ${colors.text}`}>{employee.name}</span>
                </div>
                <div>
                  <span className={colors.textSecondary}>Department:</span>
                  <span className={`ml-2 font-medium ${colors.text}`}>{employee.department}</span>
                </div>
                <div>
                  <span className={colors.textSecondary}>Manager:</span>
                  <span className={`ml-2 font-medium ${colors.text}`}>{employee.manager}</span>
                </div>
                <div>
                  <span className={colors.textSecondary}>Submission Date:</span>
                  <span className={`ml-2 font-medium ${colors.text}`}>
                    {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setFormData({
                  type: 'Vacation',
                  startDate: '',
                  endDate: '',
                  reason: ''
                })}
                className={`px-6 py-2 border rounded-lg transition-all duration-200 ${
                  isDarkMode
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isSubmitting
                    ? `cursor-not-allowed ${isDarkMode ? 'bg-gray-600 text-gray-400' : 'bg-gray-400 text-white'}`
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg active:scale-95'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </div>
                ) : (
                  'Submit Request'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveRequestForm;