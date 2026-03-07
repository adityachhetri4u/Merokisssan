export const dashboardData = {
  operationalReadiness: 76,
  weather: {
    temp: '28°C',
    condition: 'Partly Cloudy',
    rainChance: '35%',
    humidity: '65%',
    rainfall: '5mm',
    wind: '14 km/h',
  },
  riskAlerts: [
    { level: 'warning', text: 'Moderate drought risk in next 2 weeks' },
    { level: 'info', text: 'Optimal planting window for monsoon crops' },
  ],
  cropStatus: {
    health: 85,
    growthStage: 'Vegetative',
    harvestIn: '45 days',
    pestRisk: 'Low',
  },
  marketSnapshot: {
    price: 'NPR 2850',
    unit: 'per quintal',
    trend: '+8%',
  },
  recommendations: [
    'Irrigate early morning to minimize evaporation loss.',
    'Apply compost around maize rows before expected rainfall.',
    'Watch for leaf blight signs in low-drainage zones.',
  ],
  islandRating: {
    score: 3,
    max: 5,
    unlockText: 'Next capability pack unlocks at 4 stars',
  },
  missionSummary: {
    completed: 2,
    total: 3,
    contracts: 1,
    reputation: 72,
  },
  soil: {
    moisture: 62,
    ph: '6.4',
    irrigationStatus: 'Next cycle in 10 hours',
  },
  financePanel: {
    income: '$58,509',
    expenses: '-$18,113',
    profitPerMin: '$40,396',
    trend: [22, 31, 28, 35, 41, 38, 44],
  },
};

export const climateData = {
  yieldPrediction: '4.8 tons/ha',
  riskLevels: [
    { label: 'Heat Stress', value: 70 },
    { label: 'Drought', value: 55 },
    { label: 'Pest Climate Risk', value: 40 },
  ],
  seasonalForecast: 'Warmer than average with below-normal rainfall expected.',
  advisory: 'Switch to short-duration seed varieties for next sowing window.',
};

export const irrigationData = {
  timing: 'Next irrigation: Tomorrow at 6:00 AM',
  soilMoisture: 62,
  weeklyWaterUse: '12,400 L',
  tips: [
    'Use drip lines in vegetable rows.',
    'Mulch around root zone to retain moisture.',
    'Avoid midday irrigation to reduce evaporation.',
  ],
  waterSources: [
    { source: 'Tube Well', capacity: '50,000 L/day', status: 'Active' },
    { source: 'Rain Harvesting', capacity: '15,000 L', status: 'Available' },
    { source: 'Canal Supply', capacity: 'Variable', status: 'Seasonal' },
  ],
  irrigationSchedule: [
    { zone: 'Zone A - Vegetables', nextIrrigation: 'Today 6:00 AM', duration: '45 min' },
    { zone: 'Zone B - Cereals', nextIrrigation: 'Tomorrow 6:00 AM', duration: '60 min' },
    { zone: 'Zone C - Fruits', nextIrrigation: 'In 2 days', duration: '30 min' },
  ],
  waterQuality: {
    ph: '7.2',
    salinity: 'Low',
    status: 'Suitable for irrigation',
  },
  efficiencyMetrics: [
    { metric: 'Water Use Efficiency', value: 78 },
    { metric: 'System Performance', value: 85 },
    { metric: 'Coverage Rate', value: 92 },
  ],
  costSavings: {
    monthlyWaterCost: 'NPR 4,500',
    potentialSavings: 'NPR 1,200',
    savingsPercentage: '27%',
  },
};

export const marketData = {
  predictedPrices: [
    { market: 'Kathmandu', price: 52 },
    { market: 'Bharatpur', price: 47 },
    { market: 'Pokhara', price: 50 },
  ],
  nearbyPrices: [
    { market: 'Kalimati', price: 'NPR 51/kg' },
    { market: 'Chitwan Mandi', price: 'NPR 46/kg' },
    { market: 'Pokhara Bazaar', price: 'NPR 49/kg' },
  ],
  demandForecast: 'High demand expected over next 10 days.',
  bestMarket: 'Kathmandu offers highest projected net return.',
};

export const storageData = {
  storageOptions: ['Co-op Cold Store - 7 km', 'District Warehouse - 12 km', 'Private Silo - 5 km'],
  spoilageRisk: 'Low to moderate (22%)',
  dispatchTiming: 'Dispatch within 3 days for premium pricing.',
  inventory: [
    { crop: 'Soybean', quantity: '850 kg', storage: 'District Warehouse', status: 'Good' },
    { crop: 'Wheat', quantity: '1200 kg', storage: 'Private Silo', status: 'Good' },
    { crop: 'Maize', quantity: '450 kg', storage: 'Co-op Cold Store', status: 'Excellent' },
  ],
  storageConditions: {
    temperature: '18°C',
    humidity: '45%',
    status: 'Optimal',
  },
  qualityMetrics: [
    { metric: 'Overall Quality', value: 92 },
    { metric: 'Moisture Level', value: 12 },
    { metric: 'Pest Activity', value: 5 },
  ],
  postHarvestTips: [
    'Ensure proper drying before storage',
    'Regular pest monitoring required',
    'Maintain temperature below 20°C',
    'Check humidity levels weekly',
  ],
  costAnalysis: {
    monthlyStorageFee: 'NPR 3,200',
    transportCost: 'NPR 1,800',
    totalMonthly: 'NPR 5,000',
  },
};

export const financeData = {
  loanEligibility: 'Eligible up to NPR 150,000 (indicative)',
  microInsurance: ['Weather-index crop cover', 'Livestock health micro-plan'],
  advisory: 'Bundle insurance with seasonal loan to reduce risk exposure.',
  financialSummary: {
    totalIncome: 'NPR 285,000',
    totalExpenses: 'NPR 142,500',
    netProfit: 'NPR 142,500',
    profitMargin: '50%',
  },
  recentTransactions: [
    { date: '2026-03-05', description: 'Soybean Sale - Kathmandu Market', amount: '+45,000', type: 'income' },
    { date: '2026-03-03', description: 'Fertilizer Purchase', amount: '-12,500', type: 'expense' },
    { date: '2026-02-28', description: 'Seed Investment', amount: '-8,000', type: 'expense' },
    { date: '2026-02-25', description: 'Wheat Sale - Local Market', amount: '+28,000', type: 'income' },
  ],
  loanDetails: {
    activeLoans: 1,
    totalBorrowed: 'NPR 100,000',
    remainingBalance: 'NPR 65,000',
    nextPayment: 'NPR 8,500 (Due: March 15)',
    interestRate: '8.5% p.a.',
  },
  insurancePlans: [
    { name: 'Crop Weather Insurance', coverage: 'NPR 200,000', premium: 'NPR 4,200/year', status: 'Active' },
    { name: 'Equipment Protection', coverage: 'NPR 50,000', premium: 'NPR 2,100/year', status: 'Pending' },
  ],
  savingsGoal: {
    target: 'NPR 250,000',
    current: 'NPR 142,500',
    percentage: 57,
  },
  subsidies: [
    'Organic farming subsidy: NPR 15,000 (Applied)',
    'Drip irrigation grant: NPR 25,000 (Approved)',
    'Seed bank credit: NPR 5,000 (Available)',
  ],
};
