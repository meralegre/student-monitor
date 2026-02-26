export const mockStudents = [
  {
    id: 1,
    name: 'Emma de Vries',
    initials: 'ED',
    course: 'JavaScript Beginner',
    progress: 42,
    status: 'urgent',
    lastActive: '5 days ago',
    failedAttempts: 3,
    timeStuck: '5 days',
    avgSessionTime: '12 min',
    details: {
      recentActivity: [
        { topic: 'Arrays', attempts: 3, lastTry: '5 days ago' },
        { topic: 'Loops', attempts: 2, lastTry: '1 week ago' },
        { topic: 'Functions', attempts: 1, lastTry: '2 weeks ago' }
      ],
      strugglingAreas: ['Array methods', 'Object manipulation', 'Nested structures'],
      strengths: ['Variables', 'Conditionals', 'String operations']
    }
  },
  {
    id: 2,
    name: 'Lucas van Dam',
    initials: 'LV',
    course: 'Regex',
    progress: 68,
    status: 'attention',
    lastActive: '2 days ago',
    failedAttempts: 1,
    timeStuck: '2 days',
    avgSessionTime: '25 min',
    details: {
      recentActivity: [
        { topic: 'Lookaheads', attempts: 1, lastTry: '2 days ago' },
        { topic: 'Character Classes', attempts: 0, lastTry: '3 days ago' },
        { topic: 'Quantifiers', attempts: 0, lastTry: '5 days ago' }
      ],
      strugglingAreas: ['Advanced patterns', 'Lookaheads'],
      strengths: ['Basic regex', 'Quantifiers', 'Character classes']
    }
  },
  {
    id: 3,
    name: 'Sophie Bakker',
    initials: 'SB',
    course: 'Feature Engineering',
    progress: 85,
    status: 'ontrack',
    lastActive: 'Today',
    failedAttempts: 0,
    timeStuck: null,
    avgSessionTime: '45 min',
    details: {
      recentActivity: [
        { topic: 'Feature Selection', attempts: 0, lastTry: 'Today' },
        { topic: 'Scaling', attempts: 0, lastTry: '1 day ago' },
        { topic: 'Encoding', attempts: 0, lastTry: '2 days ago' }
      ],
      strugglingAreas: [],
      strengths: ['Data preprocessing', 'Feature creation', 'Statistical analysis']
    }
  },
  {
    id: 4,
    name: 'Daan Jansen',
    initials: 'DJ',
    course: 'Node.js Beginner',
    progress: 35,
    status: 'urgent',
    lastActive: '6 days ago',
    failedAttempts: 4,
    timeStuck: '6 days',
    avgSessionTime: '8 min',
    details: {
      recentActivity: [
        { topic: 'Async/Await', attempts: 4, lastTry: '6 days ago' },
        { topic: 'Promises', attempts: 3, lastTry: '1 week ago' },
        { topic: 'Callbacks', attempts: 2, lastTry: '2 weeks ago' }
      ],
      strugglingAreas: ['Asynchronous JavaScript', 'Callbacks', 'Promise chains'],
      strengths: ['Basic syntax', 'npm basics', 'File system operations']
    }
  },
  {
    id: 5,
    name: 'Anna Visser',
    initials: 'AV',
    course: 'React Fundamentals',
    progress: 72,
    status: 'ontrack',
    lastActive: 'Today',
    failedAttempts: 0,
    timeStuck: null,
    avgSessionTime: '38 min',
    details: {
      recentActivity: [
        { topic: 'useEffect', attempts: 0, lastTry: 'Today' },
        { topic: 'useState', attempts: 0, lastTry: '1 day ago' },
        { topic: 'Props', attempts: 0, lastTry: '2 days ago' }
      ],
      strugglingAreas: [],
      strengths: ['Components', 'JSX', 'State management', 'Props']
    }
  }
];