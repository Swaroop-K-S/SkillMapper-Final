


type LegacyJourneyData = {
    type: 'start' | 'task' | 'project' | 'badge' | 'level';
    date: string;
    title: string;
    description?: string;
    points?: number;
    taskType?: string;
    xp?: number;
};

export const journeyData: LegacyJourneyData[] = [
    { type: 'start', date: '2023-09-01', title: 'Journey Started', description: 'Began the Full-Stack Developer path.' },
    { type: 'task', date: '2023-09-05', title: 'Completed "Intro to Python"', points: 50, taskType: 'coding' },
    { type: 'task', date: '2023-09-08', title: 'JavaScript Basics Quiz', points: 30, taskType: 'mcq' },
    { type: 'project', date: '2023-09-20', title: 'Project Milestone: "Personal Portfolio" Deployed', points: 200 },
    { type: 'badge', date: '2023-10-01', title: 'Earned Badge: "Pythonista"', description: 'Completed 5 Python challenges.' },
    { type: 'task', date: '2023-10-15', title: 'Completed "DSA Fundamentals"', points: 100, taskType: 'mcq' },
    { type: 'task', date: '2023-10-22', title: 'Soft Skill: Peer Feedback session', points: 40, taskType: 'soft-skill' },
    { type: 'level', date: '2023-11-01', title: 'Reached Level 5', xp: 750 },
    { type: 'project', date: '2023-11-10', title: 'Project Start: "E-commerce Platform"', description: 'Kicked off the new project.' },
    { type: 'task', date: '2023-11-18', title: 'Advanced React Hooks', points: 120, taskType: 'coding' },
    { type: 'badge', date: '2023-12-01', title: 'Earned Badge: "Code Initiate"', description: 'Completed 10 coding challenges.' },
    { type: 'task', date: '2023-12-15', title: 'System Design Concepts Quiz', points: 80, taskType: 'mcq' },
    { type: 'task', date: '2023-08-28', title: 'Setup Development Environment', points: 20, taskType: 'coding' },
    { type: 'task', date: '2023-08-25', title: 'HTML & CSS Basics', points: 40, taskType: 'mcq' },
];

export type Contribution = {
    date: string;
    count: number;
}

export type Student = {
  uid: string;
  name: string;
  email: string;
  readinessScore: number;
  readinessChange: number;
  cohortAverage: number;
  skillScores: {
    name: string;
    dayOne: number;
    current: number;
    required: number;
    category: 'technical' | 'non-technical' | 'soft';
  }[];
  xp: number;
  streak: {
      current: number;
      longest: number;
  };
  level: number;
  monthlyGoal: {
    completed: number;
    total: number;
  };
  weeklyPoints: {
    earned: number;
    goal: number;
    change: number;
  };
  readinessTrend: { value: number }[];
  weeklyPointsTrend: { value: number }[];
  contributionData: Contribution[];
};

export type Task = {
  id: string;
  type: 'coding' | 'mcq' | 'soft-skill' | 'project-milestone';
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  description: string;
  points: number;
  estMinutes: number;
  completed: boolean;
};

export type WeeklyReport = {
  headline: string;
  strengths: string[];
  weaknesses: string[];
  topPriorities: { priority: string; reason: string }[];
};

export type HRStudentData = {
  id: string;
  name: string;
  readiness: number;
  lastWeekChange: number;
  overallChange: number;
  riskStatus: 'low' | 'medium' | 'high';
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
};

export type JourneyMilestone = {
  status: 'completed' | 'current' | 'pending';
  type: 'achievement' | 'setback';
  title: string;
  description: string;
  date: string;
  progress?: number;
  isFuture: boolean;
}

export type WeeklyTestReportData = {
  score: number;
  total: number;
  grade: string;
  change: number;
  topSubject: string;
  weakestSubject: string;
}

export type Project = {
    id: string;
    title: string;
    description: string;
    status: 'In Progress' | 'Completed' | 'Not Started';
    stage: 'Plan' | 'Code' | 'Test' | 'Deploy';
    techStack: ('react' | 'node' | 'python')[];
    githubUrl: string;
    liveUrl: string;
    thumbnailId: string;
    progress: number;
    nextTasks: { title: string; completed: boolean }[];
};

export type Certification = {
  title: string;
  icon: 'react' | 'node' | 'python' | 'dsa';
};

export type Course = {
    id: string;
    title: string;
    category: 'Development' | 'Design' | 'Management' | 'Communication';
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: number;
    progress: number;
    thumbnailId: string;
    source: {
        name: string;
        logoId: string;
    };
    stats: {
        timeSpent: string;
        xpEarned: number;
        xpTotal: number;
    };
    syllabus: {
        title: string;
        lessons: {
            title: string;
            type: 'video' | 'reading' | 'coding' | 'roleplay';
            duration: number;
            status: 'completed' | 'current' | 'locked';
        }[];
    }[];
};

export type RoadmapBadge = {
  name: string;
  icon: string;
};

export type RoadmapStation = {
    type: 'station' | 'boss_battle';
    title: string;
    status: 'completed' | 'active' | 'locked';
    description: string;
    semester?: string;
    phase?: string;
    badges?: RoadmapBadge[];
    company?: 'Google' | 'YC' | 'TCS';
    unlockCondition?: string;
};

export type SkillTrend = {
    name: string;
    change: number;
};

export type JobMatch = {
    id: string;
    title: string;
    company: string;
    match: number;
    logoId: string;
};

export type ProjectActivity = {
  id: string;
  user: string;
  action: string;
  type: 'commit' | 'task' | 'call';
  timestamp: string;
};


const generateContributionData = (): Contribution[] => {
    const data: Contribution[] = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        data.push({
            date: date.toISOString().split('T')[0],
            count: Math.floor(Math.random() * 5)
        });
    }
    return data;
}

export const studentData: Student = {
  uid: 'user123',
  name: 'Alex',
  email: 'alex@example.com',
  readinessScore: 78,
  readinessChange: 2.5,
  cohortAverage: 72,
  skillScores: [
    { name: 'Python', dayOne: 30, current: 85, required: 80, category: 'technical' },
    { name: 'DSA', dayOne: 45, current: 92, required: 85, category: 'technical' },
    { name: 'Product Mgmt', dayOne: 20, current: 90, required: 75, category: 'non-technical' },
    { name: 'Communication', dayOne: 50, current: 70, required: 80, category: 'soft' },
    { name: 'Teamwork', dayOne: 40, current: 65, required: 75, category: 'soft' },
    { name: 'Network', dayOne: 25, current: 75, required: 60, category: 'technical' },
  ],
  xp: 750,
  streak: {
      current: 12,
      longest: 60,
  },
  level: 5,
  monthlyGoal: {
    completed: 32,
    total: 50,
  },
  weeklyPoints: {
    earned: 385,
    goal: 500,
    change: 12,
  },
  readinessTrend: [
    { value: 70 },
    { value: 72 },
    { value: 71 },
    { value: 75 },
    { value: 74 },
    { value: 76 },
    { value: 78 },
  ],
  weeklyPointsTrend: [
    { value: 120 },
    { value: 150 },
    { value: 130 },
    { value: 200 },
    { value: 250 },
    { value: 300 },
    { value: 385 },
  ],
  contributionData: generateContributionData(),
};

export const tasks: Task[] = [
  {
    id: 'task1',
    type: 'coding',
    difficulty: 'hard',
    title: 'Implement a binary search tree',
    description: 'Implement a function to find two numbers that add up to a target.',
    points: 96,
    estMinutes: 90,
    completed: false,
  },
  {
    id: 'task2',
    type: 'mcq',
    difficulty: 'easy',
    title: 'Solve FizzBuzz challenge',
    description: 'Answer 5 multiple choice questions about time complexity.',
    points: 18,
    estMinutes: 15,
    completed: true,
  },
    {
    id: 'task3',
    type: 'soft-skill',
    difficulty: 'medium',
    title: 'Peer-review a teammate\'s code',
    description: 'Provide constructive feedback on a recent pull request.',
    points: 30,
    estMinutes: 25,
    completed: false,
  },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce site with user auth, product catalog, and payments.',
    status: 'In Progress',
    stage: 'Test',
    techStack: ['react', 'node'],
    githubUrl: '#',
    liveUrl: '#',
    thumbnailId: 'project-thumb-1',
    progress: 75,
    nextTasks: [
      { title: 'Implement Stripe payment gateway', completed: false },
      { title: 'Write end-to-end tests for checkout', completed: false },
      { title: 'Deploy to staging environment', completed: false },
    ]
  },
  {
    id: 'proj-2',
    title: 'Social Media Dashboard',
    description: 'A React-based dashboard for visualizing social media analytics.',
    status: 'Completed',
    stage: 'Deploy',
    techStack: ['react'],
    githubUrl: '#',
    liveUrl: '#',
    thumbnailId: 'project-thumb-2',
    progress: 100,
    nextTasks: [
        { title: 'Monitor production for bugs', completed: true },
    ]
  },
  {
    id: 'proj-3',
    title: 'Task Management App',
    description: 'A Kanban-style task management app with drag-and-drop features.',
    status: 'Not Started',
    stage: 'Plan',
    techStack: ['react', 'python'],
    githubUrl: '#',
    liveUrl: '#',
    thumbnailId: 'project-thumb-3',
    progress: 0,
    nextTasks: [
        { title: 'Define database schema', completed: false },
        { title: 'Create initial UI mockups', completed: false },
    ]
  },
    {
    id: 'proj-4',
    title: 'API Rate Limiter',
    description: 'Build a server-side rate limiter using the token bucket algorithm.',
    status: 'Not Started',
    stage: 'Plan',
    techStack: ['node'],
    githubUrl: '#',
    liveUrl: '#',
thumbnailId: 'project-thumb-1',
    progress: 0,
    nextTasks: [
      { title: 'Choose a data store (e.g., Redis)', completed: false },
      { title: 'Implement the token bucket logic', completed: false },
    ],
  },
];

export const courseData: Course[] = [
    {
        id: 'course-1',
        title: 'Advanced React Patterns',
        category: 'Development',
        level: 'Advanced',
        duration: 18,
        progress: 75,
        thumbnailId: 'project-thumb-1',
        source: {
            name: 'Official React Docs',
            logoId: 'source-logo-1',
        },
        stats: {
            timeSpent: '13h 30m',
            xpEarned: 800,
            xpTotal: 1000,
        },
        syllabus: [
            {
                title: 'Module 1: Advanced Hooks',
                lessons: [
                    { title: 'useMemo and useCallback Deep Dive', type: 'video', duration: 20, status: 'completed' },
                    { title: 'Creating Custom Hooks', type: 'reading', duration: 15, status: 'completed' },
                    { title: 'useReducer for Complex State', type: 'coding', duration: 45, status: 'current' },
                ]
            },
            {
                title: 'Module 2: Component Patterns',
                lessons: [
                    { title: 'Higher-Order Components (HOCs)', type: 'video', duration: 25, status: 'locked' },
                    { title: 'Render Props Pattern', type: 'reading', duration: 20, status: 'locked' },
                    { title: 'Compound Components', type: 'coding', duration: 50, status: 'locked' },
                ]
            }
        ]
    },
    {
        id: 'course-2',
        title: 'Building a REST API with Node.js',
        category: 'Development',
        level: 'Intermediate',
        duration: 24,
        progress: 40,
        thumbnailId: 'project-thumb-2',
        source: {
            name: 'MDN Web Docs',
            logoId: 'source-logo-1',
        },
        stats: {
            timeSpent: '9h 36m',
            xpEarned: 400,
            xpTotal: 1200,
        },
        syllabus: []
    },
    {
        id: 'course-6',
        title: 'Effective Communication for Devs',
        category: 'Communication',
        level: 'Intermediate',
        duration: 6,
        progress: 25,
        thumbnailId: 'project-thumb-5',
        source: {
            name: 'TED Talks',
            logoId: 'source-logo-2',
        },
        stats: {
            timeSpent: '1h 30m',
            xpEarned: 125,
            xpTotal: 500,
        },
        syllabus: [
            {
                title: 'Module 1: The Foundations of Feedback',
                lessons: [
                    { title: 'The Art of Constructive Criticism', type: 'video', duration: 15, status: 'completed' },
                    { title: 'Active Listening Techniques', type: 'reading', duration: 10, status: 'current' },
                    { title: 'Giving & Receiving Feedback', type: 'roleplay', duration: 30, status: 'locked' },
                ]
            },
            {
                title: 'Module 2: Technical Communication',
                lessons: [
                    { title: 'Writing Clear Documentation', type: 'reading', duration: 20, status: 'locked' },
                    { title: 'Explaining Code to Non-Technical People', type: 'video', duration: 25, status: 'locked' },
                    { title: 'Code Review Best Practices', type: 'coding', duration: 45, status: 'locked' },
                ]
            },
        ]
    },
    {
        id: 'course-3',
        title: 'UI/UX Design Fundamentals',
        category: 'Design',
        level: 'Beginner',
        duration: 12,
        progress: 0,
        thumbnailId: 'project-thumb-3',
        source: {
            name: 'Nielsen Norman Group',
            logoId: 'source-logo-1',
        },
        stats: { timeSpent: '0m', xpEarned: 0, xpTotal: 600 },
        syllabus: []
    },
     {
        id: 'course-4',
        title: 'Python for Data Science',
        category: 'Development',
        level: 'Intermediate',
        duration: 100,
        progress: 100,
        thumbnailId: 'user-avatar-2',
        source: {
            name: 'Kaggle Courses',
            logoId: 'source-logo-1',
        },
        stats: { timeSpent: '30h', xpEarned: 1500, xpTotal: 1500 },
        syllabus: []
    },
    {
        id: 'course-5',
        title: 'Agile Project Management 101',
        category: 'Management',
        level: 'Beginner',
        duration: 8,
        progress: 0,
        thumbnailId: 'project-thumb-4',
        source: {
            name: 'Atlassian Agile Coach',
            logoId: 'source-logo-1',
        },
        stats: { timeSpent: '0m', xpEarned: 0, xpTotal: 400 },
        syllabus: []
    }
];


export const weeklyReport: WeeklyReport = {
  headline: 'Solid progress in algorithms, focus on system design next.',
  strengths: ['Consistent problem-solving practice', 'High-quality code submissions'],
  weaknesses: ['System design fundamentals', 'API integration patterns'],
  topPriorities: [
    {
      priority: 'Review System Design basics',
      reason: 'It is a key weakness impacting your readiness score.',
    },
    {
      priority: 'Complete the project milestone for the payment gateway',
      reason: 'It applies several new concepts.',
    },
  ],
};

export const hrAnalytics = {
  readinessDistribution: [
    { name: '0-20%', students: 2 },
    { name: '21-40%', students: 5 },
    { name: '41-60%', students: 12 },
    { name: '41-60%', students: 12 },
    { name: '61-80%', students: 18 },
    { name: '81-100%', students: 9 },
  ],
  skillHeatmap: [
      { skill: 'Problem Solving', average: 82 },
      { skill: 'Data Structures', average: 75 },
      { skill: 'Algorithms', average: 71 },
      { skill: 'System Design', average: 58 },
      { skill: 'Communication', average: 89 },
      { skill: 'Teamwork', average: 85 },
      { skill: 'DevOps', average: 45 },
      { skill: 'Security', average: 62 },
  ],
  students: [
    { id: 's1', name: 'Jordan Lee', readiness: 92, lastWeekChange: 5, overallChange: 12, riskStatus: 'low' },
    { id: 's2', name: 'Casey Smith', readiness: 85, lastWeekChange: 7, overallChange: 15, riskStatus: 'low' },
    { id: 's3', name: 'Taylor Garcia', readiness: 78, lastWeekChange: 3, overallChange: 8, riskStatus: 'low' },
    { id: 's4', name: 'Morgan Williams', readiness: 65, lastWeekChange: -2, overallChange: 5, riskStatus: 'medium' },
    { id: 's5', name: 'Riley Brown', readiness: 52, lastWeekChange: 1, overallChange: -3, riskStatus: 'high' },
    { id: 's6', name: 'Jamie Johnson', readiness: 88, lastWeekChange: 9, overallChange: 20, riskStatus: 'low' },
    { id: 's7', name: 'Pat Miller', readiness: 45, lastWeekChange: -5, overallChange: -10, riskStatus: 'high' },
  ] as HRStudentData[]
};

export const readinessGrowthData = [
  { month: 'Jun', value: 80, top10: 88 },
  { month: 'Jul', value: 82, top10: 89 },
  { month: 'Aug', value: 81, top10: 90 },
  { month: 'Sep', value: 84, top10: 91 },
  { month: 'Oct', value: 86, top10: 92 },
  { month: 'Nov', value: 86, top10: 93 },
];

export const activityStreakData = [
  // July
  { date: '2025-07-21', count: 1 }, { date: '2025-07-22', count: 3 },
  // August
  { date: '2025-08-05', count: 2 }, { date: '2025-08-06', count: 1 }, { date: '2025-08-07', count: 3 },
  { date: '2025-08-12', count: 1 }, { date: '2025-08-13', count: 4 }, { date: '2025-08-14', count: 2 },
  { date: '2025-08-19', count: 3 }, { date: '2025-08-20', count: 1 },
  // September
  { date: '2025-09-02', count: 4 }, { date: '2025-09-03', count: 2 }, { date: '2025-09-04', count: 1 },
  { date: '2025-09-09', count: 3 }, { date: '2025-09-10', count: 5 }, { date: '2025-09-11', count: 2 },
  { date: '2025-09-16', count: 1 }, { date: '2025-09-17', count: 3 }, { date: '2025-09-18', count: 1 },
  // October
  { date: '2025-10-01', count: 2 }, { date: '2025-10-02', count: 4 }, { date: '2025-10-03', count: 1 },
  { date: '2025-10-07', count: 3 }, { date: '2025-10-08', count: 5 }, { date: '2025-10-09', count: 2 },
  { date: '2025-10-14', count: 4 }, { date: '2025-10-15', count: 3 }, { date: '2025-10-16', count: 1 },
  // November
  { date: '2025-11-04', count: 5 }, { date: '2025-11-05', count: 3 }, { date: '2025-11-06', count: 4 },
  { date: '2025-11-11', count: 6 }, { date: '2025-11-12', count: 2 }, { date: '2025-11-13', count: 3 },
];

export const weeklyProgressData = [
  { day: 'Mon', points: 50 },
  { day: 'Tue', points: 30 },
  { day: 'Wed', points: 70 },
  { day: 'Thu', points: 40 },
  { day: 'Fri', points: 90 },
  { day: 'Sat', points: 75 },
  { day: 'Sun', points: 45 },
];

export const multiWeekProgressData = [
  {
    title: "Last Week's Progress",
    data: [
      { day: 'Mon', points: 40 },
      { day: 'Tue', points: 60 },
      { day: 'Wed', points: 55 },
      { day: 'Thu', points: 30 },
      { day: 'Fri', points: 80 },
      { day: 'Sat', points: 65 },
      { day: 'Sun', points: 20 },
    ],
  },
];


export const notifications: Notification[] = [
    {
        id: 'notif1',
        title: 'Your weekly test is graded!',
        description: 'You scored 85% on the "Data Structures" test.',
        createdAt: '15 minutes ago',
        read: false,
    },
    {
        id: 'notif2',
        title: 'New course available',
        description: '"Advanced System Design" has been added to your curriculum.',
        createdAt: '1 hour ago',
        read: false,
    },
    {
        id: 'notif3',
        title: 'Project deadline approaching',
        description: 'Your "E-commerce Website" project is due in 3 days.',
        createdAt: '1 day ago',
        read: true,
    },
     {
        id: 'notif4',
        title: 'You earned a new badge!',
        description: 'You\'ve unlocked the "Consistent Coder" badge.',
        createdAt: '2 days ago',
        read: true,
    },
];

export const journeyTimelineData: JourneyMilestone[] = [
  { isFuture: true, status: 'pending', type: 'achievement', title: 'Top 1% Global Rank', description: 'Overtake 400 more users to reach the elite tier.', date: 'Aug 2026', progress: 20 },
  { isFuture: true, status: 'pending', type: 'achievement', title: 'Project Forecast: "AI Integration V2" Completion', description: 'Based on your current task completion rate, you will finish 3 days ahead of schedule.', date: 'Apr 10, 2026', progress: 65 },
  { isFuture: true, status: 'pending', type: 'achievement', title: 'Upcoming Achievement: Mentor Status', description: 'Requirement: 10 Endorsements (You have 8).', date: 'Mar 2026', progress: 80 },
  { isFuture: true, status: 'pending', type: 'achievement', title: 'Predicted Milestone: 5,000 Total Points', description: 'Based on your average of 50 points/day.', date: 'Feb 02, 2026', progress: 0 },
  { isFuture: true, status: 'pending', type: 'achievement', title: 'On Track: The "Century Club" Streak', description: 'Reach a 100-Day continuous streak. 35 days remaining.', date: 'Jan 15, 2026', progress: 65 },
  { isFuture: false, status: 'current', type: 'achievement', title: '1-Year Anniversary', description: 'You’ve been with us for exactly 365 days.', date: 'Nov 20, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Highest Weekly Score', description: '2,450 Points. You outperformed 95% of users this week.', date: 'Nov 17, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Reached "Expert" Level', description: 'Level 50 Unlocked. You are now in the top tier.', date: 'Oct 28, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Highest Streak Record', description: '60 Days Consecutive.', date: 'Oct 15, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Most Productive Day', description: 'Completed 18 Tasks in 24 hours.', date: 'Sep 22, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Completed 500th Task', description: 'Checked off "Finalize Q3 Report".', date: 'Aug 30, 2025' },
  { isFuture: false, status: 'completed', type: 'setback', title: 'Streak Lost', description: 'Missed a day of activity, streak reset to 0.', date: 'Aug 15, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Unlocked "Night Owl" Badge', description: 'Completed 5 tasks between 1 AM and 4 AM.', date: 'Aug 12, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Collaboration Project', description: 'Joined Team "Alpha Squad" for a multi-user project.', date: 'Jul 14, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Perfect Month Award', description: 'Logged in every single day in June.', date: 'Jul 01, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Shared First Public Portfolio', description: 'Published "My 2025 Showcase" to the world.', date: 'Jun 15, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Mastered New Skill: Python Automation', description: 'Passed assessment with 98% score.', date: 'May 20, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Completed "Advanced Analytics" Course', description: '40 Hours completed. Certificate Earned.', date: 'Apr 10, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Skill Endorsement', description: 'Received endorsement from a peer.', date: 'Mar 22, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Learned New Skill: Data Visualization', description: 'Completed introductory module.', date: 'Feb 14, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Saved First Template', description: 'Created "Quick Start Workflow" for efficiency.', date: 'Jan 30, 2025' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Project Completed', description: 'Finished "Website Redesign V1".', date: 'Dec 15, 2024' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'Reached 7-Day Streak', description: 'One full week of activity. Building the habit.', date: 'Dec 08, 2024' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Task Completed', description: 'Checked off "Upload Avatar".', date: 'Dec 02, 2024' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Project Created', description: 'Initialized "Website Redesign V1".', date: 'Dec 01, 2024' },
  { isFuture: false, status: 'completed', type: 'achievement', title: 'First Login', description: 'Welcome to the platform. Your journey began here.', date: 'Dec 01, 2024' },
].reverse();


export const weeklyTestReportData: WeeklyTestReportData = {
  score: 88,
  total: 100,
  grade: 'A-',
  change: 5,
  topSubject: 'Data Structures',
  weakestSubject: 'System Design',
};

export const certifications: Certification[] = [
    { title: 'React Basics', icon: 'react' },
    { title: 'Node.js Essentials', icon: 'node' },
    { title: 'Python Fundamentals', icon: 'python' },
    { title: 'Data Structures', icon: 'dsa' },
    { title: 'Algorithms', icon: 'dsa' },
];

const createRoadmap = (
  stations: Omit<RoadmapStation, 'type' | 'title' | 'status' | 'description'>[],
  bosses: Omit<RoadmapStation, 'type' | 'title' | 'status' | 'description'>[],
  details: { descriptions: string[], badges: RoadmapBadge[][], phases: string[], titles: string[], bossTitles: string[], unlockConditions: string[] },
  company?: RoadmapStation['company']
): RoadmapStation[] => {
    const roadmap: RoadmapStation[] = [];
    let stationIndex = 0;
    let bossIndex = 0;

    for (let i = 0; i < stations.length + bosses.length; i++) {
        if ((i + 1) % 3 === 0 && bossIndex < bosses.length) {
            // Insert boss battle
            roadmap.push({
                ...bosses[bossIndex],
                type: 'boss_battle',
                title: details.bossTitles[bossIndex],
                status: i / 3 < 1 ? 'completed' : 'locked',
                description: '',
                unlockCondition: details.unlockConditions[bossIndex]
            });
            bossIndex++;
        } else if (stationIndex < stations.length) {
            // Insert station
            roadmap.push({
                ...stations[stationIndex],
                type: 'station',
                title: details.titles[stationIndex],
                semester: `Sem ${stationIndex + 1}`,
                phase: details.phases[Math.floor(stationIndex / 2)],
                status: stationIndex < 2 ? 'completed' : stationIndex === 2 ? 'active' : 'locked',
                description: details.descriptions[stationIndex],
                badges: details.badges[stationIndex],
                company: stationIndex === stations.length - 1 ? company : undefined
            });
            stationIndex++;
        }
    }
     if (stationIndex < stations.length) {
        roadmap.push({
            ...stations[stationIndex],
            type: 'station',
            title: details.titles[stationIndex],
            semester: `Sem ${stationIndex + 1}`,
            phase: details.phases[Math.floor(stationIndex / 2)],
            status: 'locked',
            description: details.descriptions[stationIndex],
            badges: details.badges[stationIndex],
            company: company
        });
    }

    return roadmap;
};

const stationBases = Array(8).fill({});
const bossBases = Array(3).fill({});

const productDetails = {
    titles: Array(8).fill(''),
    descriptions: [
        'Core programming concepts in C++.', 'Introduction to data structures with Python.', 'Master DSA and competitive programming.',
        'Advanced algorithms and system design principles.', 'Gain real-world experience via internships.', 'Contribute to a major open-source project.',
        'Intensive mock interviews and resume polishing.', 'Secure an offer from a top product-based company.'
    ],
    badges: [
        [{name: 'C++', icon: 'cpp'}, {name: 'Logic', icon: 'logic'}], [{name: 'Python', icon: 'python'}],
        [{name: 'Competitive', icon: 'competitive'}, {name: 'DSA', icon: 'dsa'}], [{name: 'System Design', icon: 'dsa'}],
        [{name: 'Internship', icon: 'internship'}], [{name: 'Open Source', icon: 'opensource'}],
        [{name: 'Mock Interviews', icon: 'interview'}], [{name: 'Offer Letter', icon: 'offer'}]
    ],
    phases: ['Foundation Phase', 'Builder Phase', 'Professional Phase', 'Placement Phase'],
    bossTitles: ["Year 1 Clearance Exam", "Year 2 Clearance Exam", "Year 3 Clearance Exam"],
    unlockConditions: [
        "Complete 80% of Sem 1 & 2 tasks to unlock.",
        "Complete 80% of Sem 3 & 4 tasks to unlock.",
        "Complete 80% of Sem 5 & 6 tasks to unlock."
    ]
};

export const productRoadmapData: RoadmapStation[] = createRoadmap(stationBases, bossBases, productDetails, 'Google');

const startupDetails = {
    ...productDetails, // reuse some details
    descriptions: [
        'Learn a versatile language like Python.', 'Grasp web fundamentals with MERN stack.', 'Build and deploy multiple full-stack projects.',
        'Focus on product sense and rapid prototyping.', 'Create a compelling portfolio of live projects.', 'Master containerization and cloud deployment.',
        'Network and participate in hackathons.', 'Join a high-growth startup or found your own.'
    ],
    badges: [
        [{name: 'Python', icon: 'python'}], [{name: 'MERN Stack', icon: 'mern'}],
        [{name: 'Portfolio', icon: 'portfolio'}], [{name: 'Logic', icon: 'logic'}],
        [{name: 'Portfolio', icon: 'portfolio'}], [{name: 'Docker', icon: 'docker'}],
        [{name: 'Internship', icon: 'internship'}], [{name: 'Offer Letter', icon: 'offer'}]
    ],
};

export const startupRoadmapData: RoadmapStation[] = createRoadmap(stationBases, bossBases, startupDetails, 'YC');

const serviceDetails = {
    ...productDetails, // reuse some details
    descriptions: [
        'Build a strong foundation in C++ or Java.', 'Learn about database management and SQL.', 'Get certified in a popular framework (e.g., Spring, .NET).',
        'Focus on software engineering principles and testing.', 'Develop strong communication and teamwork skills.', 'Gain experience through a structured internship.',
        'Prepare for aptitude and technical interviews.', 'Secure an offer from a leading service-based company.'
    ],
    badges: [
        [{name: 'C++', icon: 'cpp'}], [{name: 'Python', icon: 'python'}],
        [{name: 'MERN Stack', icon: 'mern'}], [{name: 'DSA', icon: 'dsa'}],
        [{name: 'Internship', icon: 'internship'}], [{name: 'Internship', icon: 'internship'}],
        [{name: 'Mock Interviews', icon: 'interview'}], [{name: 'Offer Letter', icon: 'offer'}]
    ],
};

export const serviceRoadmapData: RoadmapStation[] = createRoadmap(stationBases, bossBases, serviceDetails, 'TCS');

export const skillTrends: SkillTrend[] = [
    { name: 'React', change: 5 },
    { name: 'Go', change: 12 },
    { name: 'Python', change: 2 },
    { name: 'Svelte', change: 8 },
    { name: 'GraphQL', change: -3 },
    { name: 'jQuery', change: -10 },
    { name: 'Rust', change: 15 },
    { name: 'Next.js', change: 6 },
];

export const jobMatches: JobMatch[] = [
    { id: 'job1', title: 'Frontend Engineer', company: 'Google', match: 92, logoId: 'source-logo-1' },
    { id: 'job2', title: 'Full Stack Developer', company: 'Meta', match: 85, logoId: 'source-logo-2' },
    { id: 'job3', title: 'Software Engineer', company: 'Netflix', match: 78, logoId: 'source-logo-1' },
];

export const projectActivityData: ProjectActivity[] = [
    {
      id: 'pa1',
      user: 'Alex',
      action: 'pushed a commit: "feat: implement payment gateway"',
      type: 'commit',
      timestamp: new Date().toISOString(),
    },
    {
      id: 'pa2',
      user: 'Casey',
      action: 'marked task "Design checkout flow" as complete',
      type: 'task',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
      id: 'pa3',
      user: 'Jordan',
      action: 'started a huddle in the project room',
      type: 'call',
      timestamp: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    },
    {
      id: 'pa4',
      user: 'Alex',
      action: 'pushed a commit: "refactor: update user auth styles"',
      type: 'commit',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: 'pa5',
      user: 'Jordan',
      action: 'marked task "Refactor user authentication" as complete',
      type: 'task',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
     {
      id: 'pa6',
      user: 'Casey',
      action: 'pushed a commit: "docs: update design system documentation"',
      type: 'commit',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(),
    },
];
