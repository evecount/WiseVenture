

export type Investment = {
  id: string;
  companyName: string;
  investmentDate: string;
  amount: number;
  equityStake: number;
  status: 'active' | 'exited' | 'written-off';
};

// This function is being kept for now as a fallback for the investments page before firestore is connected.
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

export const costItems = [
  {
    category: "1. Foundational & Legal Costs",
    items: [
      { item: "Business Registration/Licensing Fees", description: "Annual or recurring fees, amortized monthly (e.g., $1200/year → $100/month)." },
      { item: "Professional Services", description: "Bookkeeping, legal retainer, or initial consultation fees." },
      { item: "Insurance", description: "Basic liability insurance (if applicable for physical products or services)." }
    ]
  },
  {
    category: "2. Technology & Software Costs",
    items: [
      { item: "Website Hosting & Platform", description: "Shopify, Squarespace, or dedicated hosting fees." },
      { item: "Email Marketing Service", description: "Mailchimp, Klaviyo, or similar subscription." },
      { item: "Accounting Software", description: "QuickBooks, Xero, or similar subscription." },
      { item: "Domain Renewal & Professional Email", description: "Annual costs amortized monthly." },
      { item: "Security/Backups", description: "Cloud storage (Google Drive, Dropbox Business) or VPN." }
    ]
  },
  {
    category: "3. Marketing & Sales Costs",
    items: [
      { item: "Paid Advertising", description: "Social media ads (Instagram/YouTube), Google Ads, etc. (Start small!)" },
      { item: "Content Creation Tools", description: "Stock photography, music licensing, or premium video editing software." },
      { item: "CRM (Customer Management)", description: "Subscription to manage leads and customer history." }
    ]
  },
  {
    category: "4. Operational & Fulfillment Costs",
    items: [
      { item: "Utilities/Office Space", description: "Rent, electricity, internet (if dedicated home office, include a percentage)." },
      { item: "Packaging & Shipping Supplies", description: "Boxes, tape, labels, and thermal printer consumables." },
      { item: "Payment Processing Fees", description: "Estimated percentage of expected revenue (e.g., Stripe/PayPal fees)." },
      { item: "Shipping Carrier Costs", description: "Estimate of money spent out-of-pocket on postage before charging the customer." }
    ]
  },
  {
    category: "The Non-Negotiable Cost",
    items: [
      { item: "Founder Salary / Stipend", description: "The minimum amount the founder must withdraw to cover personal living expenses. (Crucial for sustainability.)" }
    ]
  }
];

// The functions getOpportunities, getOpportunityById, getMeetings, and getDocuments have been removed 
// as their functionality is now handled by fetching data directly from Firestore.
