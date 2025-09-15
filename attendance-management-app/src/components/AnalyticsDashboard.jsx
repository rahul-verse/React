import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const AnalyticsDashboard = ({ analyticsData }) => {
  const { colors } = useTheme();

  const BarChart = ({ data, title, color = 'blue' }) => {
    const maxValue = Math.max(...data.map(item => item.hours || item.count));
    
    const colorClasses = {
      blue: 'from-blue-400 to-blue-600',
      purple: 'from-purple-400 to-purple-600',
      red: 'from-red-400 to-red-600',
    };

    return (
      <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
        <h4 className={`text-lg font-semibold ${colors.text} mb-4`}>{title}</h4>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-16 text-sm ${colors.textSecondary} text-right mr-3`}>
                {item.month || item.week}
              </div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${((item.hours || item.count) / maxValue) * 100}%` }}
                ></div>
                <div className={`absolute inset-0 flex items-center justify-center text-xs font-medium ${colors.text}`}>
                  {item.hours || item.count}{item.hours ? 'h' : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const DonutChart = ({ data, title }) => {
    const total = data.onTime + data.early + data.late;
    const onTimePercentage = (data.onTime / total) * 100;
    const earlyPercentage = (data.early / total) * 100;
    const latePercentage = (data.late / total) * 100;

    return (
      <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
        <h4 className={`text-lg font-semibold ${colors.text} mb-4`}>{title}</h4>
        <div className="flex items-center justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18" cy="18" r="16"
                fill="none"
                className="stroke-gray-200 dark:stroke-gray-700"
                strokeWidth="3"
              />
              <circle
                cx="18" cy="18" r="16"
                fill="none"
                className="stroke-green-500"
                strokeWidth="3"
                strokeDasharray={`${onTimePercentage} ${100 - onTimePercentage}`}
                strokeDashoffset="0"
              />
              <circle
                cx="18" cy="18" r="16"
                fill="none"
                className="stroke-blue-500"
                strokeWidth="3"
                strokeDasharray={`${earlyPercentage} ${100 - earlyPercentage}`}
                strokeDashoffset={`-${onTimePercentage}`}
              />
              <circle
                cx="18" cy="18" r="16"
                fill="none"
                className="stroke-red-500"
                strokeWidth="3"
                strokeDasharray={`${latePercentage} ${100 - latePercentage}`}
                strokeDashoffset={`-${onTimePercentage + earlyPercentage}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-xl font-bold ${colors.text}`}>{total}</div>
                <div className={`text-xs ${colors.textSecondary}`}>Total</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className={`text-sm ${colors.textSecondary}`}>On Time</span>
            </div>
            <span className={`text-sm font-medium ${colors.text}`}>{data.onTime}%</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className={`text-sm ${colors.textSecondary}`}>Early</span>
            </div>
            <span className={`text-sm font-medium ${colors.text}`}>{data.early}%</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className={`text-sm ${colors.textSecondary}`}>Late</span>
            </div>
            <span className={`text-sm font-medium ${colors.text}`}>{data.late}%</span>
          </div>
        </div>
      </div>
    );
  };

  const TrendCard = ({ title, value, previousValue, suffix = '%' }) => {
    const trend = value > previousValue ? 'up' : value < previousValue ? 'down' : 'same';
    const trendPercentage = previousValue > 0 ? ((value - previousValue) / previousValue * 100).toFixed(1) : 0;

    return (
      <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
        <h4 className={`text-sm font-medium ${colors.textSecondary} mb-2`}>{title}</h4>
        <div className="flex items-end justify-between">
          <div>
            <div className={`text-3xl font-bold ${colors.text}`}>
              {value}{suffix}
            </div>
            <div className={`text-sm ${colors.textSecondary}`}>
              vs {previousValue}{suffix} last month
            </div>
          </div>
          <div className={`flex items-center text-sm font-medium ${
            trend === 'up' ? 'text-green-600' :
            trend === 'down' ? 'text-red-600' : 'text-gray-500'
          }`}>
            {trend === 'up' && (
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
            )}
            {trend === 'down' && (
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 7l-9.2 9.2M7 7h10v10" />
              </svg>
            )}
            {trend !== 'same' ? `${Math.abs(trendPercentage)}%` : 'No change'}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className={`text-2xl font-bold ${colors.text}`}>📈 Analytics Dashboard</h2>
        <p className={`${colors.textSecondary} mt-2`}>Comprehensive insights into team attendance patterns</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TrendCard
          title="Attendance Rate"
          value={analyticsData.attendanceTrends.thisMonth}
          previousValue={analyticsData.attendanceTrends.lastMonth}
        />
        <TrendCard
          title="Average Monthly"
          value={analyticsData.attendanceTrends.avgMonthly}
          previousValue={analyticsData.attendanceTrends.lastMonth}
        />
        <TrendCard
          title="Team Productivity"
          value={95}
          previousValue={92}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <BarChart
          data={analyticsData.monthlyOvertime}
          title="Monthly Overtime Hours"
          color="purple"
        />
        <BarChart
          data={analyticsData.lateArrivals}
          title="Late Arrivals by Week"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DonutChart
          data={analyticsData.teamProductivity}
          title="Punctuality Distribution"
        />
        
        <div className={`${colors.cardBg} rounded-xl ${colors.shadow} p-6`}>
          <h4 className={`text-lg font-semibold ${colors.text} mb-4`}>💡 Key Insights</h4>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className={`text-sm ${colors.textSecondary}`}>
                Attendance has improved by <span className="font-semibold text-green-600">3.4%</span> compared to last month
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className={`text-sm ${colors.textSecondary}`}>
                <span className="font-semibold text-blue-600">78%</span> of employees arrive on time consistently
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className={`text-sm ${colors.textSecondary}`}>
                Peak overtime occurred in <span className="font-semibold text-purple-600">January</span> with 25 hours
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className={`text-sm ${colors.textSecondary}`}>
                Late arrivals decreased by <span className="font-semibold text-orange-600">12%</span> this week
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
