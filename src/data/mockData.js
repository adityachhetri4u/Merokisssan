export const dashboardData = {
  weather: { temp: '28°C', condition: 'Partly Cloudy', rainChance: '35%' },
  riskAlert: 'Moderate drought risk in next 5 days',
  cropStatus: 'Maize at flowering stage - healthy',
  marketSnapshot: 'Tomato NPR 48/kg (+6%)',
  recommendation: 'Irrigate early morning and apply mulch this week',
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
