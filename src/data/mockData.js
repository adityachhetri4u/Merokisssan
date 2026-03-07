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
};

export const financeData = {
  loanEligibility: 'Eligible up to NPR 150,000 (indicative)',
  microInsurance: ['Weather-index crop cover', 'Livestock health micro-plan'],
  advisory: 'Bundle insurance with seasonal loan to reduce risk exposure.',
};
