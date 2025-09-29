
export type Investment = {
  id: string;
  companyName: string;
  investmentDate: string;
  amount: number;
  equityStake: number;
  status: 'active' | 'exited' | 'written-off';
};

export const getInvestments = (): Investment[] => [
  { id: 'INV001', companyName: 'Innovate Inc.', investmentDate: '2023-01-15', amount: 50000, equityStake: 5, status: 'active' },
  { id: 'INV002', companyName: 'QuantumLeap', investmentDate: '2022-06-20', amount: 100000, equityStake: 10, status: 'active' },
  { id: 'INV003', companyName: 'Synergy AI', investmentDate: '2021-11-01', amount: 75000, equityStake: 7, status: 'exited' },
  { id: 'INV004', companyName: 'EcoSolutions', investmentDate: '2023-03-10', amount: 25000, equityStake: 2, status: 'active' },
  { id: 'INV005', companyName: 'Healthify', investmentDate: '2022-09-05', amount: 60000, equityStake: 8, status: 'written-off' },
  { id: 'INV006', companyName: 'FutureGadget Labs', investmentDate: '2024-02-28', amount: 120000, equityStake: 12, status: 'active' },
];

export const getPerformanceData = () => [
  { name: 'Jan', mrr: 2000, users: 150 },
  { name: 'Feb', mrr: 2500, users: 200 },
  { name: 'Mar', mrr: 3000, users: 278 },
  { name: 'Apr', mrr: 2780, users: 400 },
  { name: 'May', mrr: 4800, users: 550 },
  { name: 'Jun', mrr: 5390, users: 680 },
  { name: 'Jul', mrr: 6100, users: 750 },
];

export const getInvestmentMixData = () => [
    { name: 'FinTech', value: 400, fill: 'var(--color-chart-1)' },
    { name: 'SaaS', value: 300, fill: 'var(--color-chart-2)' },
    { name: 'HealthTech', value: 300, fill: 'var(--color-chart-3)' },
    { name: 'DeepTech', value: 200, fill: 'var(--color-chart-4)' },
];

export const getRecentActivities = () => [
    { name: 'Alex Johnson', description: 'updated task "Develop new feature"', time: '5m ago' },
    { name: 'Innovate Inc.', description: 'uploaded "Q2 Financials"', time: '30m ago' },
    { name: 'Samantha Lee', description: 'scheduled meeting "Project Sync"', time: '1h ago' },
    { name: 'QuantumLeap', description: 'reached a new milestone', time: '3h ago' },
];

export const getDocuments = () => [
    { id: 'DOC001', name: 'Business Plan Q3', type: 'PDF', size: '2.5MB', uploaded: '2024-07-10', summary: 'Outlines the strategic direction, marketing plan, and financial projections for the third quarter.' },
    { id: 'DOC002', name: 'Pitch Deck v3', type: 'PPTX', size: '10.1MB', uploaded: '2024-07-08', summary: 'The latest version of the investor pitch deck, including updated market analysis and traction.' },
    { id: 'DOC003', name: 'Financial Projections', type: 'XLSX', size: '1.2MB', uploaded: '2024-07-05', summary: 'Detailed 5-year financial model with revenue forecasts, P&L, and cash flow statements.' },
    { id: 'DOC004', name: 'Market Research', type: 'DOCX', size: '5.8MB', uploaded: '2024-07-02', summary: 'Comprehensive analysis of the target market, competitive landscape, and customer segments.' },
];

export const getMeetings = () => [
    { id: 'MEET01', opportunityId: '1', title: 'Weekly Sync', date: new Date(new Date().setDate(new Date().getDate() + 2)), time: '10:00 AM', with: ['Alice', 'Bob'] },
    { id: 'MEET02', opportunityId: '2', title: 'Investor Update', date: new Date(new Date().setDate(new Date().getDate() + 3)), time: '2:00 PM', with: ['Charlie'] },
    { id: 'MEET03', opportunityId: '1', title: 'Product Roadmap Planning', date: new Date(new Date().setDate(new Date().getDate() + 5)), time: '11:00 AM', with: ['Alice', 'David', 'Eve'] },
    { id: 'MEET04', opportunityId: '3', title: 'Pre-launch check-in', date: new Date(new Date().setDate(new Date().getDate() + 2)), time: '3:00 PM', with: ['Frank', 'Grace'] },
];

export const getOpportunities = () => [
    {
        id: "1",
        name: "Flux",
        description: "The objective system for a high-potential venture, ready for an operator.",
        progress: 75,
        status: "Operator Search",
    },
    {
        id: "2",
        name: "Project Chimera",
        description: "A stealth-mode venture in the decentralized finance (DeFi) space.",
        progress: 30,
        status: "Milestone 1",
    },
    {
        id: "3",
        name: "Helios",
        description: "Renewable energy solution for emerging markets.",
        progress: 90,
        status: "Pre-Launch",
    }
];
