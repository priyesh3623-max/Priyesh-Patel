
import { Habit, StudyWeek, NewsArticle } from './types';

export const QUOTES = [
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "It's not about having time. It's about making time.", author: "Unknown" },
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Do not wait; the time will never be 'just right'.", author: "Napoleon Hill" },
  { text: "Efficiency is doing things right; effectiveness is doing the right things.", author: "Peter Drucker" },
  { text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King" },
];

export const DEFAULT_HABITS: Habit[] = [
  { id: 'h1', name: 'Gymnastics / Workout', description: 'Physical conditioning' },
  { id: 'h2', name: 'Aeon Essay Reading', description: 'Verbal ability' },
  { id: 'h3', name: 'Coding (C++)', description: 'Tech skills' },
  { id: 'h4', name: 'Cracku & CAT Prep', description: 'Exam prep' },
  { id: 'h5', name: 'CFA + FM + PYF', description: 'Financial study' },
  { id: 'h6', name: 'Meditation & SR', description: 'Mental focus' },
  { id: 'h7', name: 'Avoid Trading', description: 'Discipline check', isNegativeHabit: true },
  { id: 'h8', name: 'Harmonica Practice', description: 'Creative' },
  { id: 'h9', name: 'Health / Diet', description: 'Clean eating' },
];

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: 'n1',
    title: 'RBI maintains status quo on rates, signals watchful stance on inflation',
    summary: 'The Reserve Bank of India’s Monetary Policy Committee (MPC) decided to keep the repo rate unchanged at 6.5%, emphasizing the need to align inflation with the 4% target while supporting growth.',
    source: 'Business Standard',
    author: 'Banking Bureau',
    publishedAt: 'Today, 10:30 AM',
    category: 'Economy',
    imageUrl: 'https://images.unsplash.com/photo-1526304640151-b5931694e521?auto=format&fit=crop&q=80&w=800',
    isPremium: true
  },
  {
    id: 'n2',
    title: 'Global markets rally as Fed hints at potential rate cuts in Q3',
    summary: 'US indices hit record highs as Federal Reserve minutes suggest a dovish pivot could be on the horizon, boosting sentiment across emerging markets including India.',
    source: 'Business Standard',
    author: 'Market Desk',
    publishedAt: 'Today, 09:15 AM',
    category: 'Markets',
    imageUrl: 'https://images.unsplash.com/photo-1611974765270-ca1258634369?auto=format&fit=crop&q=80&w=800',
    isPremium: true
  },
  {
    id: 'n3',
    title: 'Tech sector sees resurgence: AI integration drives efficiency',
    summary: 'Major IT service providers are reporting improved margins as generative AI tools begin to streamline coding and maintenance workflows.',
    source: 'Business Standard',
    author: 'Tech Bureau',
    publishedAt: 'Yesterday',
    category: 'Tech',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'n4',
    title: 'Opinion: Why consistent fiscal discipline is India’s new asset',
    summary: 'The interim budget’s focus on fiscal consolidation over populism has sent a strong signal to global rating agencies.',
    source: 'Business Standard',
    author: 'T. Ninan',
    publishedAt: 'Yesterday',
    category: 'Opinion',
    isPremium: true
  },
  {
    id: 'n5',
    title: 'Oil prices stabilize amid geopolitical tensions in Red Sea',
    summary: 'Brent crude hovers around $82 as supply chain concerns are balanced by non-OPEC production increases.',
    source: 'Reuters',
    publishedAt: '2 hours ago',
    category: 'Global',
  }
];

// Full 18 Week Schedule
export const INITIAL_CFA_SCHEDULE: StudyWeek[] = [
  {
    id: 'w1',
    weekLabel: 'Week 1',
    dateRange: '17-Nov-2025 to 23-Nov-2025',
    modules: [
      { id: 'm1-1', code: 'CFA-LII', title: 'Intro to Commodities', timeEstimateMinutes: 91, dueDate: 'Nov 19, 2025', completed: false },
      { id: 'm1-2', code: 'CFA-LII', title: 'Real Estate Investment Types', timeEstimateMinutes: 78, dueDate: 'Nov 21, 2025', completed: false },
      { id: 'm1-3', code: 'CFA-LII', title: 'Publicly Traded Real Estate', timeEstimateMinutes: 52, dueDate: 'Nov 22, 2025', completed: false },
    ]
  },
  {
    id: 'w2',
    weekLabel: 'Week 2',
    dateRange: '24-Nov-2025 to 30-Nov-2025',
    modules: [
      { id: 'm2-1', code: 'CFA-LII', title: 'Hedge Fund Strategies', timeEstimateMinutes: 154, dueDate: 'Nov 26, 2025', completed: false },
      { id: 'm2-2', code: 'CFA-LII', title: 'Derivatives: Pricing Forwards', timeEstimateMinutes: 129, dueDate: 'Nov 29, 2025', completed: false },
    ]
  },
  {
    id: 'w3',
    weekLabel: 'Week 3',
    dateRange: '01-Dec-2025 to 07-Dec-2025',
    modules: [
      { id: 'm3-1', code: 'CFA-LII', title: 'Derivatives: Contingent Claims', timeEstimateMinutes: 116, dueDate: 'Dec 2, 2025', completed: false },
      { id: 'm3-2', code: 'CFA-LII', title: 'FSA: Intercorporate Investments', timeEstimateMinutes: 68, dueDate: 'Dec 3, 2025', completed: false },
      { id: 'm3-3', code: 'CFA-LII', title: 'FSA: Employee Compensation', timeEstimateMinutes: 67, dueDate: 'Dec 5, 2025', completed: false },
      { id: 'm3-4', code: 'CFA-LII', title: 'FSA: Multinational Operations', timeEstimateMinutes: 102, dueDate: 'Dec 7, 2025', completed: false },
    ]
  },
  {
    id: 'w4',
    weekLabel: 'Week 4',
    dateRange: '08-Dec-2025 to 14-Dec-2025',
    modules: [
      { id: 'm4-1', code: 'CFA-LII', title: 'FSA: Analysis of Fin. Institutions', timeEstimateMinutes: 138, dueDate: 'Dec 11, 2025', completed: false },
      { id: 'm4-2', code: 'CFA-LII', title: 'FSA: Evaluating Quality of Fin. Reports', timeEstimateMinutes: 138, dueDate: 'Dec 14, 2025', completed: false },
    ]
  },
  {
    id: 'w5',
    weekLabel: 'Week 5',
    dateRange: '15-Dec-2025 to 21-Dec-2025',
    isUnavailable: true,
    modules: []
  },
  {
    id: 'w6',
    weekLabel: 'Week 6',
    dateRange: '22-Dec-2025 to 28-Dec-2025',
    modules: [
      { id: 'm6-1', code: 'CFA-LII', title: 'FSA: Integration of Analysis', timeEstimateMinutes: 69, dueDate: 'Dec 23, 2025', completed: false },
      { id: 'm6-2', code: 'CFA-LII', title: 'Equity: Valuation Apps & Processes', timeEstimateMinutes: 73, dueDate: 'Dec 24, 2025', completed: false },
      { id: 'm6-3', code: 'CFA-LII', title: 'Equity: Discounted Dividend Valuation', timeEstimateMinutes: 115, dueDate: 'Dec 27, 2025', completed: false },
    ]
  },
  {
    id: 'w7',
    weekLabel: 'Week 7',
    dateRange: '29-Dec-2025 to 04-Jan-2026',
    modules: [
       { id: 'm7-1', code: 'CFA-LII', title: 'Equity: Free Cash Flow Valuation', timeEstimateMinutes: 100, dueDate: 'Dec 30, 2025', completed: false },
       { id: 'm7-2', code: 'CFA-LII', title: 'Equity: Market-Based Valuation', timeEstimateMinutes: 168, dueDate: 'Jan 3, 2026', completed: false },
    ]
  },
   {
    id: 'w8',
    weekLabel: 'Week 8',
    dateRange: '05-Jan-2026 to 11-Jan-2026',
    modules: [
       { id: 'm8-1', code: 'CFA-LII', title: 'Equity: Residual Income Valuation', timeEstimateMinutes: 81, dueDate: 'Jan 5, 2026', completed: false },
       { id: 'm8-2', code: 'CFA-LII', title: 'Equity: Private Company Valuation', timeEstimateMinutes: 85, dueDate: 'Jan 7, 2026', completed: false },
       { id: 'm8-3', code: 'CFA-LII', title: 'Quant: Basics of Multiple Regression', timeEstimateMinutes: 17, dueDate: 'Jan 7, 2026', completed: false },
       { id: 'm8-4', code: 'CFA-LII', title: 'Quant: Evaluating Regression Fit', timeEstimateMinutes: 34, dueDate: 'Jan 8, 2026', completed: false },
    ]
  },
   {
    id: 'w9',
    weekLabel: 'Week 9',
    dateRange: '12-Jan-2026 to 18-Jan-2026',
    modules: [
      { id: 'm9-1', code: 'CFA-LII', title: 'Quant: Time-Series Analysis', timeEstimateMinutes: 124, dueDate: 'Jan 13, 2026', completed: false },
      { id: 'm9-2', code: 'CFA-LII', title: 'Quant: Machine Learning', timeEstimateMinutes: 120, dueDate: 'Jan 15, 2026', completed: false },
    ]
  },
  {
    id: 'w10',
    weekLabel: 'Week 10',
    dateRange: '19-Jan-2026 to 25-Jan-2026',
    modules: [
      { id: 'm10-1', code: 'CFA-LII', title: 'Ethical: Code of Ethics', timeEstimateMinutes: 33, dueDate: 'Jan 19, 2026', completed: false },
      { id: 'm10-2', code: 'CFA-LII', title: 'Ethical: Standards of Conduct', timeEstimateMinutes: 120, dueDate: 'Jan 21, 2026', completed: false },
    ]
  },
  {
    id: 'w11',
    weekLabel: 'Week 11',
    dateRange: '26-Jan-2026 to 01-Feb-2026',
    modules: [
      { id: 'm11-1', code: 'CFA-LII', title: 'Fixed Income: Term Structure', timeEstimateMinutes: 90, dueDate: 'Jan 27, 2026', completed: false },
      { id: 'm11-2', code: 'CFA-LII', title: 'Fixed Income: Arbitrage Free', timeEstimateMinutes: 100, dueDate: 'Jan 30, 2026', completed: false },
    ]
  },
  {
    id: 'w12',
    weekLabel: 'Week 12',
    dateRange: '02-Feb-2026 to 08-Feb-2026',
    modules: [
      { id: 'm12-1', code: 'CFA-LII', title: 'Fixed Income: Bonds with Embedded Options', timeEstimateMinutes: 140, dueDate: 'Feb 4, 2026', completed: false },
      { id: 'm12-2', code: 'CFA-LII', title: 'Fixed Income: Credit Analysis Models', timeEstimateMinutes: 110, dueDate: 'Feb 7, 2026', completed: false },
    ]
  },
  {
    id: 'w13',
    weekLabel: 'Week 13',
    dateRange: '09-Feb-2026 to 15-Feb-2026',
    modules: [
      { id: 'm13-1', code: 'CFA-LII', title: 'Derivatives: Pricing & Valuation', timeEstimateMinutes: 150, dueDate: 'Feb 11, 2026', completed: false },
      { id: 'm13-2', code: 'CFA-LII', title: 'Derivatives: Swaps and Options', timeEstimateMinutes: 130, dueDate: 'Feb 14, 2026', completed: false },
    ]
  },
  {
    id: 'w14',
    weekLabel: 'Week 14',
    dateRange: '16-Feb-2026 to 22-Feb-2026',
    modules: [
      { id: 'm14-1', code: 'CFA-LII', title: 'Alt Inv: Private Equity', timeEstimateMinutes: 95, dueDate: 'Feb 18, 2026', completed: false },
      { id: 'm14-2', code: 'CFA-LII', title: 'Alt Inv: Commodities & Real Assets', timeEstimateMinutes: 85, dueDate: 'Feb 20, 2026', completed: false },
    ]
  },
  {
    id: 'w15',
    weekLabel: 'Week 15',
    dateRange: '23-Feb-2026 to 01-Mar-2026',
    modules: [
      { id: 'm15-1', code: 'CFA-LII', title: 'Portfolio Mgmt: ETF Mechanics', timeEstimateMinutes: 60, dueDate: 'Feb 24, 2026', completed: false },
      { id: 'm15-2', code: 'CFA-LII', title: 'Portfolio Mgmt: Multifactor Models', timeEstimateMinutes: 110, dueDate: 'Feb 27, 2026', completed: false },
    ]
  },
  {
    id: 'w16',
    weekLabel: 'Week 16',
    dateRange: '02-Mar-2026 to 08-Mar-2026',
    modules: [
      { id: 'm16-1', code: 'CFA-LII', title: 'Portfolio Mgmt: Market Risk', timeEstimateMinutes: 90, dueDate: 'Mar 4, 2026', completed: false },
      { id: 'm16-2', code: 'CFA-LII', title: 'Portfolio Mgmt: Economics & Investment', timeEstimateMinutes: 120, dueDate: 'Mar 7, 2026', completed: false },
    ]
  },
  {
    id: 'w17',
    weekLabel: 'Week 17',
    dateRange: '09-Mar-2026 to 15-Mar-2026',
    modules: [
      { id: 'm17-1', code: 'CFA-LII', title: 'Full Review: Equity & FSA', timeEstimateMinutes: 240, dueDate: 'Mar 12, 2026', completed: false },
      { id: 'm17-2', code: 'CFA-LII', title: 'Full Review: Fixed Income & Quant', timeEstimateMinutes: 240, dueDate: 'Mar 15, 2026', completed: false },
    ]
  },
  {
    id: 'w18',
    weekLabel: 'Week 18',
    dateRange: '16-Mar-2026 to 22-Mar-2026',
    modules: [
      { id: 'm18-1', code: 'CFA-LII', title: 'Mock Exam A', timeEstimateMinutes: 300, dueDate: 'Mar 18, 2026', completed: false },
      { id: 'm18-2', code: 'CFA-LII', title: 'Mock Exam B', timeEstimateMinutes: 300, dueDate: 'Mar 21, 2026', completed: false },
    ]
  },
];
