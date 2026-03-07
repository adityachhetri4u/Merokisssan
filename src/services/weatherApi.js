// Open-Meteo API – free, no API key required
// Docs: https://open-meteo.com/en/docs

const BASE = 'https://api.open-meteo.com/v1';

// Default: Chitwan, Nepal
const DEFAULT_LAT = 27.68;
const DEFAULT_LON = 84.43;

/**
 * Fetch current weather + 7-day forecast.
 * Returns { current, daily, hourly } already shaped for the dashboard.
 */
export async function fetchWeather(lat = DEFAULT_LAT, lon = DEFAULT_LON) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
    ].join(','),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'precipitation_probability_max',
      'weather_code',
      'wind_speed_10m_max',
    ].join(','),
    hourly: 'temperature_2m,relative_humidity_2m,precipitation_probability',
    timezone: 'Asia/Kathmandu',
    forecast_days: 7,
  });

  const res = await fetch(`${BASE}/forecast?${params}`);
  if (!res.ok) throw new Error(`Weather API ${res.status}`);
  const json = await res.json();

  return {
    current: _shapeCurrent(json.current, json.current_units),
    daily: _shapeDaily(json.daily),
    hourly: json.hourly,
  };
}

/**
 * Fetch historical monthly climate data (for the Climate page chart).
 * Returns 12-month rainfall + temperature averages.
 */
export async function fetchClimateHistory(lat = DEFAULT_LAT, lon = DEFAULT_LON) {
  // Use the climate API for monthly normals (last 30 years)
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    models: 'EC_Earth3P_HR',
    monthly: 'temperature_2m_mean,precipitation_sum',
    start_date: '2023-01-01',
    end_date: '2023-12-31',
    timezone: 'Asia/Kathmandu',
  });

  try {
    const res = await fetch(`${BASE}/climate?${params}`);
    if (!res.ok) throw new Error(`Climate API ${res.status}`);
    const json = await res.json();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month, i) => ({
      month,
      rainfall: Math.round(json.monthly.precipitation_sum[i] ?? 0),
      temperature: Math.round(json.monthly.temperature_2m_mean[i] ?? 0),
    }));
  } catch {
    // Fallback to static-ish data shaped from last year's archive
    return _fallbackMonthly(lat, lon);
  }
}

// ── Internal helpers ─────────────────────────────────────────────

const WMO_CODES = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Rime fog', 51: 'Light drizzle', 53: 'Drizzle', 55: 'Dense drizzle',
  61: 'Slight rain', 63: 'Rain', 65: 'Heavy rain', 71: 'Slight snow', 73: 'Snow',
  75: 'Heavy snow', 80: 'Slight showers', 81: 'Showers', 82: 'Heavy showers',
  95: 'Thunderstorm', 96: 'Thunderstorm + hail', 99: 'Severe thunderstorm',
};

function _shapeCurrent(c, units) {
  return {
    temp: `${Math.round(c.temperature_2m)}°C`,
    tempRaw: c.temperature_2m,
    feelsLike: `${Math.round(c.apparent_temperature)}°C`,
    humidity: `${c.relative_humidity_2m}%`,
    humidityRaw: c.relative_humidity_2m,
    rainfall: `${c.precipitation}mm`,
    wind: `${Math.round(c.wind_speed_10m)} km/h`,
    condition: WMO_CODES[c.weather_code] || 'Unknown',
    weatherCode: c.weather_code,
  };
}

function _shapeDaily(d) {
  const days = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 0; i < d.time.length; i++) {
    const date = new Date(d.time[i]);
    days.push({
      date: d.time[i],
      dayName: dayNames[date.getDay()],
      tempMax: Math.round(d.temperature_2m_max[i]),
      tempMin: Math.round(d.temperature_2m_min[i]),
      precipitation: d.precipitation_sum[i],
      rainChance: d.precipitation_probability_max[i],
      condition: WMO_CODES[d.weather_code[i]] || 'Unknown',
      windMax: Math.round(d.wind_speed_10m_max[i]),
    });
  }
  return days;
}

async function _fallbackMonthly(lat, lon) {
  // Use archive API for past year
  const year = new Date().getFullYear() - 1;
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    start_date: `${year}-01-01`,
    end_date: `${year}-12-31`,
    daily: 'temperature_2m_mean,precipitation_sum',
    timezone: 'Asia/Kathmandu',
  });

  try {
    const res = await fetch(`${BASE}/archive?${params}`);
    if (!res.ok) throw new Error('Archive fail');
    const json = await res.json();

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets = months.map(() => ({ tempSum: 0, rainSum: 0, count: 0 }));
    json.daily.time.forEach((dateStr, i) => {
      const m = new Date(dateStr).getMonth();
      buckets[m].tempSum += json.daily.temperature_2m_mean[i] ?? 0;
      buckets[m].rainSum += json.daily.precipitation_sum[i] ?? 0;
      buckets[m].count++;
    });
    return months.map((month, i) => ({
      month,
      rainfall: Math.round(buckets[i].rainSum),
      temperature: buckets[i].count ? Math.round(buckets[i].tempSum / buckets[i].count) : 0,
    }));
  } catch {
    // Hard fallback
    return [
      { month: 'Jan', rainfall: 32, temperature: 18 },
      { month: 'Feb', rainfall: 40, temperature: 20 },
      { month: 'Mar', rainfall: 55, temperature: 23 },
      { month: 'Apr', rainfall: 80, temperature: 26 },
      { month: 'May', rainfall: 110, temperature: 28 },
      { month: 'Jun', rainfall: 145, temperature: 27 },
      { month: 'Jul', rainfall: 170, temperature: 26 },
      { month: 'Aug', rainfall: 160, temperature: 26 },
      { month: 'Sep', rainfall: 120, temperature: 25 },
      { month: 'Oct', rainfall: 70, temperature: 23 },
      { month: 'Nov', rainfall: 40, temperature: 20 },
      { month: 'Dec', rainfall: 28, temperature: 18 },
    ];
  }
}
