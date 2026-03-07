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

export const farmerProfileData = {
  overview: {
    name: 'Arjun Karki',
    location: 'Chitwan, Nepal',
    farmType: 'Mixed Crops (Rice, Mustard, Soybean)',
    experienceYears: '9 years',
    soilType: 'Sandy loam, pH 6.4',
    irrigationSystem: 'Drip and canal-assisted irrigation',
    certificationStatus: 'GAP Compliant (2025)',
    cooperativeMembership: 'Bharatpur Agri Cooperative',
    memberSince: '2019',
    farmSize: '4.8 ha',
    cropTypes: 'Rice, Mustard, Soybean',
    photo: '/images/user-profile.png',
  },
  landProfile: {
    photo: '/images/land-profile.png',
    blockName: 'Farm Block A and Block B',
    totalArea: '4.8 ha',
    soilCondition: 'Sandy loam with high organic matter in Block B',
    irrigationCoverage: '82% (drip and canal)',
    primaryWaterSource: 'Community canal and tube-well backup',
    currentStage: 'Vegetative to flowering',
    healthIndex: '84%',
    pestPressure: 'Low to medium',
    moisture: '68% and stable',
    drainage: 'Moderate',
    slope: '2.5% gentle',
    lastSurvey: 'Feb 28, 2026',
  },
  statCards: [
    { label: 'Total Land Area', value: '4.8 ha', trend: '+0.3 ha leased this season', tone: 'blue', icon: 'land' },
    { label: 'Active Crop Fields', value: '7', trend: '2 fields nearing harvest', tone: 'green', icon: 'fields' },
    { label: 'Average Yield', value: '4.6 t/ha', trend: '+9% vs last season', tone: 'green', icon: 'yield' },
    { label: 'Water Efficiency', value: '82%', trend: 'Drip usage up 13%', tone: 'amber', icon: 'water' },
  ],
  activities: [
    {
      title: 'Irrigation completed in Block A',
      description: 'Early morning cycle finished. Moisture target reached for rice bed.',
      time: 'Today • 06:20 AM',
      level: 'good',
    },
    {
      title: 'Fertilizer applied to wheat field',
      description: 'Nitrogen top-dress completed across 1.1 ha as scheduled.',
      time: 'Yesterday • 04:10 PM',
      level: 'good',
    },
    {
      title: 'Soil moisture alert triggered',
      description: 'Block C dipped below 54%. Suggested irrigation in next 8 hours.',
      time: 'Yesterday • 11:40 AM',
      level: 'warn',
    },
    {
      title: 'Pest inspection completed',
      description: 'No major infestation found. Preventive spray advised in low-lying area.',
      time: '2 days ago • 09:35 AM',
      level: 'info',
    },
  ],
  crops: [
    { name: 'Rice', area: '2.1 ha', stage: 'Vegetative', health: '86% (good)' },
    { name: 'Mustard', area: '1.3 ha', stage: 'Flowering', health: '79% (stable)' },
    { name: 'Soybean', area: '1.4 ha', stage: 'Pod fill', health: '82% (improving)' },
  ],
  equipment: [
    { name: 'Tractor', status: 'Operational', usage: 'Used 4 hrs this week', icon: 'tractor' },
    { name: 'Drip Irrigation System', status: 'Operational', usage: 'Coverage: 68% of farm', icon: 'drip' },
    { name: 'Water Pump', status: 'Service due in 12 days', usage: 'Last run: 7 hrs', icon: 'pump' },
    { name: 'Storage Facility', status: '72% capacity used', usage: 'Temp stable at 16C', icon: 'storage' },
  ],
  supportContacts: [
    { label: 'Agri Officer', value: '+977-9800001234' },
    { label: 'Co-op Center', value: 'Bharatpur Ward 4' },
    { label: 'Emergency Pump Service', value: 'Open 24/7' },
  ],
  financials: [
    { label: 'Seasonal Revenue', value: 'NPR 1,240,000', trend: '+11% vs previous season', tone: 'green', icon: 'revenue' },
    { label: 'Input Costs', value: 'NPR 760,000', trend: '+4% fuel and labor cost', tone: 'amber', icon: 'cost' },
    { label: 'Profit Margin', value: '38.7%', trend: '+5.2% operational gain', tone: 'blue', icon: 'profit' },
  ],
};
