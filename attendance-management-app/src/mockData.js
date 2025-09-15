// Mock data for Attendance Management Module

export const employees = [
  {
    id: 1,
    name: "Gon Freecs",
    role: "Software Bug Hunter",
    department: "Engineering",
    manager: "Sarah Johnson",
    email: "gon.freecs@company.com",
    status: "present",
    clockedIn: true,
    clockInTime: "09:15 AM",
    clockOutTime: null
  },
  {
    id: 2,
    name: "Emily Davis",
    role: "Product Manager",
    department: "Product",
    manager: "Sarah Johnson",
    email: "emily.davis@company.com",
    status: "present",
    clockedIn: true,
    clockInTime: "08:45 AM",
    clockOutTime: null
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "UI/UX Designer",
    department: "Design",
    manager: "Sarah Johnson",
    email: "michael.chen@company.com",
    status: "absent",
    clockedIn: false,
    clockInTime: null,
    clockOutTime: null
  },
  {
    id: 4,
    name: "Sarah Johnson",
    role: "Engineering Manager",
    department: "Engineering",
    manager: "David Wilson",
    email: "sarah.johnson@company.com",
    status: "present",
    clockedIn: true,
    clockInTime: "08:30 AM",
    clockOutTime: null
  },
  {
    id: 5,
    name: "Alex Rodriguez",
    role: "DevOps Engineer",
    department: "Engineering",
    manager: "Sarah Johnson",
    email: "alex.rodriguez@company.com",
    status: "on-leave",
    clockedIn: false,
    clockInTime: null,
    clockOutTime: null
  },
  {
    id: 6,
    name: "Lisa Wang",
    role: "QA Engineer",
    department: "Engineering",
    manager: "Sarah Johnson",
    email: "lisa.wang@company.com",
    status: "present",
    clockedIn: true,
    clockInTime: "09:00 AM",
    clockOutTime: null
  }
];

export const shifts = [
  {
    id: 1,
    employeeId: 1,
    date: "2024-01-15",
    startTime: "09:00 AM",
    endTime: "06:00 PM",
    status: "completed"
  },
  {
    id: 2,
    employeeId: 2,
    date: "2024-01-15",
    startTime: "09:00 AM",
    endTime: "06:00 PM",
    status: "in-progress"
  }
];

export const attendanceRecords = [
  {
    id: 1,
    employeeId: 1,
    date: "2024-01-15",
    clockIn: "09:15 AM",
    clockOut: null,
    status: "present",
    hoursWorked: 0
  },
  {
    id: 2,
    employeeId: 2,
    date: "2024-01-15",
    clockIn: "08:45 AM",
    clockOut: null,
    status: "present",
    hoursWorked: 0
  }
];

export const leaveRequests = [
  {
    id: 1,
    employeeId: 3,
    employeeName: "Michael Chen",
    type: "Vacation",
    startDate: "2024-01-20",
    endDate: "2024-01-22",
    reason: "Family vacation",
    status: "pending",
    submittedDate: "2024-01-10",
    days: 3
  },
  {
    id: 2,
    employeeId: 5,
    employeeName: "Alex Rodriguez",
    type: "Sick Leave",
    startDate: "2024-01-16",
    endDate: "2024-01-16",
    reason: "Medical appointment",
    status: "pending",
    submittedDate: "2024-01-14",
    days: 1
  },
  {
    id: 3,
    employeeId: 1,
    employeeName: "John Smith",
    type: "Personal",
    startDate: "2024-01-25",
    endDate: "2024-01-25",
    reason: "Personal matters",
    status: "approved",
    submittedDate: "2024-01-08",
    days: 1
  }
];

export const regularizationRequests = [
  {
    id: 1,
    employeeId: 6,
    employeeName: "Lisa Wang",
    date: "2024-01-12",
    requestedClockIn: "09:30 AM",
    requestedClockOut: "06:30 PM",
    reason: "Traffic delay due to weather",
    status: "pending",
    submittedDate: "2024-01-13"
  }
];

export const aiCaptions = [
  "🌟 John Smith has maintained perfect attendance for 3 weeks straight! Outstanding dedication to the team.",
  "👏 Emily Davis consistently arrives early and sets a great example for punctuality across the product team.",
  "🎯 The Engineering team has achieved 95% attendance rate this month - excellent team performance!",
  "💪 Lisa Wang's proactive communication about schedule changes demonstrates excellent professionalism.",
  "🚀 Team productivity is up 15% this quarter, partly thanks to improved attendance management.",
  "⭐ Michael Chen's advance leave planning helps maintain smooth project workflows.",
  "🏆 Sarah Johnson's leadership in attendance management has improved team accountability by 30%."
];

// Enhanced employee data with additional details
export const enhancedEmployees = employees.map(emp => ({
  ...emp,
  phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
  address: `${Math.floor(Math.random() * 9999) + 1} Main St, City, ST 12345`,
  skills: emp.role === 'Software Engineer' ? ['JavaScript', 'React', 'Node.js', 'Python'] :
          emp.role === 'Product Manager' ? ['Product Strategy', 'Agile', 'Analytics', 'Leadership'] :
          emp.role === 'UI/UX Designer' ? ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'] :
          emp.role === 'Engineering Manager' ? ['Team Leadership', 'Project Management', 'Technical Strategy'] :
          emp.role === 'DevOps Engineer' ? ['AWS', 'Docker', 'Kubernetes', 'CI/CD'] :
          ['Testing', 'Automation', 'Bug Tracking', 'Quality Assurance'],
  documents: [
    { name: 'Employment Contract', type: 'PDF', date: '2023-01-15' },
    { name: 'Employee Handbook', type: 'PDF', date: '2023-01-20' },
    { name: 'Latest Payslip', type: 'PDF', date: '2024-01-01' },
    { name: 'Performance Review', type: 'PDF', date: '2023-12-15' }
  ]
}));

// Calendar attendance data (last 30 days)
export const calendarData = (() => {
  const data = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate realistic attendance patterns
    const dayOfWeek = date.getDay();
    let status = 'present';
    
    // Weekend logic
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      status = 'weekend';
    } else {
      // Random attendance with higher probability of presence
      const rand = Math.random();
      if (rand < 0.85) status = 'present';
      else if (rand < 0.95) status = 'absent';
      else status = 'leave';
    }
    
    data.push({
      date: date.toISOString().split('T')[0],
      status,
      clockIn: status === 'present' ? `${8 + Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} AM` : null,
      clockOut: status === 'present' ? `${5 + Math.floor(Math.random() * 3)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} PM` : null
    });
  }
  
  return data;
})();

// Analytics data
export const analyticsData = {
  monthlyOvertime: [
    { month: 'Aug', hours: 12 },
    { month: 'Sep', hours: 18 },
    { month: 'Oct', hours: 8 },
    { month: 'Nov', hours: 22 },
    { month: 'Dec', hours: 15 },
    { month: 'Jan', hours: 25 }
  ],
  lateArrivals: [
    { week: 'Week 1', count: 2 },
    { week: 'Week 2', count: 5 },
    { week: 'Week 3', count: 1 },
    { week: 'Week 4', count: 3 }
  ],
  attendanceTrends: {
    thisMonth: 92,
    lastMonth: 89,
    avgMonthly: 91,
    trend: 'up'
  },
  teamProductivity: {
    onTime: 78,
    early: 15,
    late: 7
  }
};

// Notifications data
export const notifications = {
  employee: [
    {
      id: 1,
      type: 'reminder',
      title: 'Clock Out Reminder',
      message: 'Don\'t forget to clock out before leaving today!',
      time: '2 hours ago',
      read: false,
      priority: 'medium'
    },
    {
      id: 2,
      type: 'approval',
      title: 'Leave Request Approved',
      message: 'Your personal leave request for Jan 25 has been approved.',
      time: '1 day ago',
      read: false,
      priority: 'high'
    },
    {
      id: 3,
      type: 'info',
      title: 'Holiday Announcement',
      message: 'Company holiday on February 14th - Valentine\'s Day.',
      time: '3 days ago',
      read: true,
      priority: 'low'
    }
  ],
  manager: [
    {
      id: 1,
      type: 'request',
      title: 'New Leave Request',
      message: 'Michael Chen submitted a vacation request for review.',
      time: '30 minutes ago',
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'request',
      title: 'Regularization Request',
      message: 'Lisa Wang submitted a time regularization request.',
      time: '2 hours ago',
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'alert',
      title: 'Attendance Alert',
      message: 'Alex Rodriguez has been absent for 2 consecutive days.',
      time: '1 day ago',
      read: true,
      priority: 'high'
    },
    {
      id: 4,
      type: 'info',
      title: 'Monthly Report Ready',
      message: 'January attendance report is ready for review.',
      time: '2 days ago',
      read: true,
      priority: 'low'
    }
  ]
};

// Projects data
export const projects = [
  {
    id: 1,
    name: 'E-commerce Platform Redesign',
    description: 'Complete UI/UX overhaul of the main platform',
    status: 'active',
    progress: 75,
    startDate: '2024-01-01',
    endDate: '2024-03-15',
    team: [1, 2, 3, 4],
    priority: 'high',
    color: 'blue'
  },
  {
    id: 2,
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android',
    status: 'active',
    progress: 45,
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    team: [1, 5, 6],
    priority: 'medium',
    color: 'green'
  },
  {
    id: 3,
    name: 'Data Analytics Dashboard',
    description: 'Real-time analytics and reporting system',
    status: 'planning',
    progress: 10,
    startDate: '2024-02-01',
    endDate: '2024-04-30',
    team: [2, 4],
    priority: 'low',
    color: 'purple'
  }
];

// Tasks data
export const tasks = [
  {
    id: 1,
    title: 'Design user authentication flow',
    description: 'Create wireframes and prototypes for login/signup process',
    assignedTo: 1,
    projectId: 1,
    status: 'in-progress',
    priority: 'high',
    dueDate: '2024-01-25',
    estimatedHours: 8,
    completedHours: 5,
    tags: ['design', 'ux']
  },
  {
    id: 2,
    title: 'Implement payment gateway',
    description: 'Integrate Stripe payment processing',
    assignedTo: 1,
    projectId: 1,
    status: 'todo',
    priority: 'high',
    dueDate: '2024-01-30',
    estimatedHours: 12,
    completedHours: 0,
    tags: ['backend', 'api']
  },
  {
    id: 3,
    title: 'Mobile app wireframing',
    description: 'Create initial wireframes for mobile application',
    assignedTo: 3,
    projectId: 2,
    status: 'completed',
    priority: 'medium',
    dueDate: '2024-01-20',
    estimatedHours: 16,
    completedHours: 16,
    tags: ['mobile', 'design']
  },
  {
    id: 4,
    title: 'Set up CI/CD pipeline',
    description: 'Configure automated deployment pipeline',
    assignedTo: 5,
    projectId: 1,
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2024-01-28',
    estimatedHours: 10,
    completedHours: 7,
    tags: ['devops', 'automation']
  },
  {
    id: 5,
    title: 'Write unit tests',
    description: 'Create comprehensive test coverage for authentication module',
    assignedTo: 6,
    projectId: 1,
    status: 'todo',
    priority: 'medium',
    dueDate: '2024-02-01',
    estimatedHours: 15,
    completedHours: 0,
    tags: ['testing', 'qa']
  }
];

// Team structure data
export const teams = [
  {
    id: 1,
    name: 'Frontend Team',
    lead: 4,
    members: [1, 3],
    department: 'Engineering',
    description: 'Responsible for user-facing applications and interfaces'
  },
  {
    id: 2,
    name: 'Backend Team',
    lead: 4,
    members: [5],
    department: 'Engineering',
    description: 'Handles server-side logic and database management'
  },
  {
    id: 3,
    name: 'QA Team',
    lead: 4,
    members: [6],
    department: 'Engineering',
    description: 'Ensures quality and reliability of products'
  },
  {
    id: 4,
    name: 'Product Team',
    lead: 2,
    members: [2],
    department: 'Product',
    description: 'Defines product strategy and requirements'
  }
];

// Organizational structure data
export const orgStructure = [
  {
    id: 1,
    name: 'David Wilson',
    role: 'CEO',
    department: 'Executive',
    level: 1,
    parentId: null,
    children: [2, 7, 8]
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Engineering Manager',
    department: 'Engineering',
    level: 2,
    parentId: 1,
    children: [3, 4, 5, 6]
  },
  {
    id: 3,
    name: 'John Smith',
    role: 'Software Engineer',
    department: 'Engineering',
    level: 3,
    parentId: 2,
    children: []
  },
  {
    id: 4,
    name: 'Michael Chen',
    role: 'UI/UX Designer',
    department: 'Design',
    level: 3,
    parentId: 2,
    children: []
  },
  {
    id: 5,
    name: 'Alex Rodriguez',
    role: 'DevOps Engineer',
    department: 'Engineering',
    level: 3,
    parentId: 2,
    children: []
  },
  {
    id: 6,
    name: 'Lisa Wang',
    role: 'QA Engineer',
    department: 'Engineering',
    level: 3,
    parentId: 2,
    children: []
  },
  {
    id: 7,
    name: 'Emily Davis',
    role: 'Product Manager',
    department: 'Product',
    level: 2,
    parentId: 1,
    children: []
  },
  {
    id: 8,
    name: 'Mark Thompson',
    role: 'HR Director',
    department: 'HR',
    level: 2,
    parentId: 1,
    children: []
  }
];

// User onboarding flag
export const userSettings = {
  isNewUser: false, // Set to true to trigger onboarding flow
  hasCompletedOnboarding: true,
  theme: 'system',
  notifications: {
    email: true,
    push: true,
    sms: false
  },
  selectedColorScheme: 'default' // 'default', 'corporate', 'modern'
};

// Color schemes for theming
export const colorSchemes = {
  default: {
    name: 'Default Purple',
    primary: 'purple',
    secondary: 'blue'
  },
  corporate: {
    name: 'Corporate Blue',
    primary: 'blue',
    secondary: 'gray'
  },
  modern: {
    name: 'Modern Teal',
    primary: 'teal',
    secondary: 'cyan'
  }
};

// Current logged-in employee (for demo purposes)
export const currentEmployee = enhancedEmployees[0]; // John Smith

// Manager view data
export const managerStats = {
  totalEmployees: employees.length,
  presentToday: employees.filter(emp => emp.status === "present").length,
  onLeave: employees.filter(emp => emp.status === "on-leave").length,
  absent: employees.filter(emp => emp.status === "absent").length,
  pendingRequests: [...leaveRequests, ...regularizationRequests].filter(req => req.status === "pending").length
};
