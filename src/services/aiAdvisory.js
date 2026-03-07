// AI Advisory Service
// Uses Hugging Face Inference API when available, with smart local fallback
// that generates context-aware responses from live weather data

const HF_API = 'https://api-inference.huggingface.co/models';
const getToken = () => import.meta.env.VITE_HF_API_TOKEN;
const TEXT_MODEL = 'mistralai/Mistral-7B-Instruct-v0.3';
const FALLBACK_MODEL = 'HuggingFaceH4/zephyr-7b-beta';

function _isHFConfigured() {
  const token = getToken();
  return token && token !== 'your_huggingface_api_token';
}

// ── Shared weather store (set by components, read by chat) ───────
let _liveWeatherCache = null;
let _farmSettingsCache = { location: 'Chitwan, Nepal', crop: 'Mixed crops', landSize: '2.5 ha' };

export function setWeatherCache(weather) { _liveWeatherCache = weather; }
export function getWeatherCache() { return _liveWeatherCache; }
export function setFarmSettings(settings) { _farmSettingsCache = { ..._farmSettingsCache, ...settings }; }
export function getFarmSettings() { return _farmSettingsCache; }

// ── Public API ───────────────────────────────────────────────────

export async function generateAdvisory(context) {
  if (_isHFConfigured()) {
    try {
      return await _queryLLM(_buildAdvisoryPrompt(context));
    } catch (err) {
      console.warn('AI advisory failed, using smart fallback:', err.message);
    }
  }
  return _smartAdvisory(context);
}

export async function chatWithAI(userMessage, farmContext = {}) {
  if (_isHFConfigured()) {
    const prompt = `${_buildSystemPrompt(farmContext)}\n\nUser: ${userMessage}\nAssistant:`;
    try {
      return await _queryLLM(prompt);
    } catch (err) {
      console.warn('AI chat failed, using smart fallback:', err.message);
    }
  }
  // Smart local chat that uses real weather data
  return _smartChatResponse(userMessage, farmContext);
}

export async function analyzePestRisk(context) {
  if (_isHFConfigured()) {
    const prompt = `<s>[INST] You are an agricultural pest and disease expert. Based on these conditions, provide a brief risk assessment (3-4 bullet points, plain text, no markdown):

Weather: ${context.weather?.condition || 'Unknown'}, Temp: ${context.weather?.temp || 'N/A'}, Humidity: ${context.weather?.humidity || 'N/A'}
Crop: ${context.crop || 'Mixed crops'}
Location: ${context.location || 'Nepal'}

Provide risk level (Low/Medium/High) for each pest/disease and one actionable recommendation. Use plain text only. [/INST]`;
    try {
      return await _queryLLM(prompt);
    } catch {}
  }
  return _smartPestAnalysis(context);
}

export async function getIrrigationAdvice(context) {
  if (_isHFConfigured()) {
    const prompt = `<s>[INST] You are a smart irrigation advisor. Given:
Soil moisture: ${context.soilMoisture || 62}%, Weather: ${context.weather?.condition || 'Partly cloudy'}, Rain chance: ${context.weather?.rainChance || '35%'}
Crop stage: ${context.cropStage || 'Vegetative'}, Water source: ${context.waterSource || 'Tube well'}
Provide a brief recommendation (2-3 sentences): when to irrigate, how much, and water-saving tips. [/INST]`;
    try {
      return await _queryLLM(prompt);
    } catch {}
  }
  return _smartIrrigationAdvice(context);
}

export async function getMarketInsight(context) {
  if (_isHFConfigured()) {
    const prompt = `<s>[INST] You are an agricultural market analyst. Given:
Crop: ${context.crop || 'Mixed crops'}, Price: ${context.currentPrice || 'NPR 2850/quintal'}, Market: ${context.market || 'Kathmandu'}
Provide a brief insight (2-3 sentences): price trend, best selling time, one recommendation. [/INST]`;
    try {
      return await _queryLLM(prompt);
    } catch {}
  }
  return _smartMarketInsight(context);
}

// ── HF API query ─────────────────────────────────────────────────

async function _queryLLM(prompt, model = TEXT_MODEL) {
  const token = getToken();
  if (!token || token === 'your_huggingface_api_token') {
    throw new Error('HF token not configured');
  }

  const res = await fetch(`${HF_API}/${model}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { max_new_tokens: 300, temperature: 0.7, top_p: 0.9, return_full_text: false },
    }),
  });

  if (res.status === 503) {
    const fallbackRes = await fetch(`${HF_API}/${FALLBACK_MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 300, temperature: 0.7, return_full_text: false } }),
    });
    if (!fallbackRes.ok) throw new Error(`HF API ${fallbackRes.status}`);
    return _extractText(await fallbackRes.json());
  }

  if (!res.ok) throw new Error(`HF API ${res.status}`);
  return _extractText(await res.json());
}

function _extractText(data) {
  if (Array.isArray(data) && data[0]?.generated_text) return data[0].generated_text.trim();
  if (data?.generated_text) return data.generated_text.trim();
  return typeof data === 'string' ? data.trim() : JSON.stringify(data);
}

// ── Prompt builders ──────────────────────────────────────────────

function _buildAdvisoryPrompt(ctx) {
  return `<s>[INST] You are MeroKissan AI, an expert agricultural advisor for farmers in Nepal. Based on the following farm data, provide 3-4 actionable recommendations in plain text (no markdown):

Weather: ${ctx.weather?.condition || 'Unknown'}, Temperature: ${ctx.weather?.temp || 'N/A'}, Humidity: ${ctx.weather?.humidity || 'N/A'}, Rain: ${ctx.weather?.rainfall || 'N/A'}
Crop: ${ctx.crop || 'Mixed crops'}, Stage: ${ctx.cropStage || 'Vegetative'}
Soil: Moisture ${ctx.soilMoisture || 62}%, pH ${ctx.soilPh || '6.4'}
Location: ${ctx.location || 'Chitwan, Nepal'}

Keep recommendations practical and farmer-friendly. Use plain text only, no markdown. [/INST]`;
}

function _buildSystemPrompt(ctx) {
  return `<s>[INST] You are MeroKissan AI Assistant, a helpful farming advisor for Nepali farmers. You provide practical advice on crops, weather, irrigation, pest management, market prices, and farm finance. Keep responses concise (2-4 sentences). Be friendly and use simple language. Use plain text only, no markdown formatting.

Farm context: Location: ${ctx.location || 'Chitwan, Nepal'}, Crops: ${ctx.crops || 'Mixed'}, Season: ${ctx.season || 'Current'}.`;
}

// ── Smart local fallbacks (use real weather data) ────────────────

function _smartAdvisory(ctx) {
  const w = ctx.weather || _liveWeatherCache?.current || {};
  const temp = parseFloat(w.tempRaw || w.temp) || 28;
  const humidity = parseFloat(w.humidityRaw || w.humidity) || 65;
  const condition = w.condition || 'Unknown';
  const moisture = ctx.soilMoisture || 62;
  const crop = ctx.crop || _farmSettingsCache.crop;

  const tips = [];

  // Temperature-based advice
  if (temp > 35) {
    tips.push(`Temperature is high at ${Math.round(temp)}°C. Provide shade for sensitive crops and increase irrigation frequency. Water early morning (before 7 AM) or evening (after 5 PM) to reduce heat stress.`);
  } else if (temp > 30) {
    tips.push(`Temperature is ${Math.round(temp)}°C. Monitor crops for heat stress. Ensure adequate soil moisture and consider mulching to keep root zones cool.`);
  } else if (temp < 15) {
    tips.push(`Temperature is low at ${Math.round(temp)}°C. Protect frost-sensitive crops with covers. Delay irrigation until midday when soil warms.`);
  } else {
    tips.push(`Current temperature of ${Math.round(temp)}°C is favorable for ${crop}. Maintain regular farm operations and monitor growth progress.`);
  }

  // Humidity-based advice
  if (humidity > 80) {
    tips.push(`Humidity is high at ${humidity}%. Watch for fungal diseases like leaf blight and mildew. Ensure good air circulation between crop rows and avoid overhead irrigation.`);
  } else if (humidity < 40) {
    tips.push(`Humidity is low at ${humidity}%. Increase irrigation to compensate for higher evapotranspiration. Mulch around plants to conserve soil moisture.`);
  }

  // Moisture-based advice
  if (moisture < 40) {
    tips.push(`Soil moisture is critically low at ${moisture}%. Irrigate immediately. Deep watering recommended to reach root zone. Consider drip irrigation for efficiency.`);
  } else if (moisture > 80) {
    tips.push(`Soil moisture is high at ${moisture}%. Reduce irrigation. Ensure drainage channels are clear to prevent waterlogging and root rot.`);
  } else {
    tips.push(`Soil moisture is at ${moisture}%. Maintain current irrigation schedule. Next irrigation recommended in ${moisture > 60 ? '12-24' : '6-12'} hours.`);
  }

  // Weather-condition advice
  if (condition.toLowerCase().includes('rain') || condition.toLowerCase().includes('shower')) {
    tips.push('Rain is expected. Delay any planned irrigation and postpone fertilizer application to prevent runoff. Ensure drainage channels are clear.');
  } else if (condition.toLowerCase().includes('clear') || condition.toLowerCase().includes('sunny')) {
    tips.push('Clear skies today. Good conditions for field work, spraying, and harvest operations. Ensure crops have adequate water as evaporation will be higher.');
  }

  return tips.slice(0, 4).join('\n\n');
}

function _smartChatResponse(userMessage, farmContext) {
  const msg = userMessage.toLowerCase();
  const w = _liveWeatherCache?.current || {};
  const daily = _liveWeatherCache?.daily || [];
  const settings = _farmSettingsCache;
  const temp = w.temp || '28°C';
  const humidity = w.humidity || '65%';
  const condition = w.condition || 'Partly cloudy';
  const wind = w.wind || '14 km/h';
  const rainfall = w.rainfall || '0mm';

  // Irrigation questions
  if (msg.includes('irrigat') || msg.includes('water') || msg.includes('moisture')) {
    const rainToday = daily[0]?.rainChance || 0;
    const tempRaw = w.tempRaw || 28;
    if (rainToday > 60) {
      return `Based on current weather in ${settings.location}: rain probability is ${rainToday}% today (${condition}). I recommend skipping irrigation today and saving water. Check soil moisture tomorrow morning and irrigate if needed.`;
    } else if (tempRaw > 33) {
      return `It's hot today (${temp}) in ${settings.location}. Irrigate early morning (before 7 AM) or evening (after 5 PM) to minimize evaporation. For ${settings.crop}, apply 25-30mm of water. Current humidity is ${humidity}, so evapotranspiration is ${parseInt(humidity) < 50 ? 'high' : 'moderate'}.`;
    } else {
      return `Current conditions in ${settings.location}: ${temp}, ${humidity} humidity, ${condition}. Best time to irrigate ${settings.crop} is early morning (5-7 AM). Apply 20-25mm of water. ${rainToday > 30 ? `Note: ${rainToday}% rain chance today – you may be able to skip or reduce irrigation.` : 'No significant rainfall expected today.'}`;
    }
  }

  // Pest questions
  if (msg.includes('pest') || msg.includes('disease') || msg.includes('blight') || msg.includes('insect')) {
    const humidityRaw = w.humidityRaw || 65;
    const tempRaw = w.tempRaw || 28;
    let risk = 'Low';
    let advice = '';
    if (humidityRaw > 75 && tempRaw > 25) {
      risk = 'High';
      advice = `High humidity (${humidity}) and warm temperature (${temp}) create ideal conditions for fungal diseases. Inspect crops daily, especially leaf undersides. Apply preventive fungicide within the next 2 days. Ensure good air circulation between rows.`;
    } else if (humidityRaw > 60) {
      risk = 'Medium';
      advice = `Moderate humidity (${humidity}) at ${temp}. Watch for early signs of leaf blight and aphids. Check new growth tips and low-drainage areas. A preventive neem-based spray is recommended this week.`;
    } else {
      advice = `Current conditions (${humidity} humidity, ${temp}) are not ideal for most pests. Low risk overall. Continue routine inspections weekly and maintain crop hygiene.`;
    }
    return `Pest Risk Assessment for ${settings.location}: ${risk}\n\n${advice}`;
  }

  // Weather questions
  if (msg.includes('weather') || msg.includes('forecast') || msg.includes('rain') || msg.includes('temperature') || msg.includes('climate')) {
    let response = `Current weather in ${settings.location}: ${condition}, ${temp}, humidity ${humidity}, wind ${wind}, rainfall ${rainfall}.`;
    if (daily.length > 0) {
      response += '\n\n7-day outlook:';
      daily.forEach(day => {
        response += `\n• ${day.dayName}: ${day.tempMax}°/${day.tempMin}°C, ${day.condition}, ${day.rainChance}% rain`;
      });
    }
    return response;
  }

  // Market questions
  if (msg.includes('market') || msg.includes('price') || msg.includes('sell') || msg.includes('harvest')) {
    return `Market insight for ${settings.crop} in ${settings.location}:\n\nCurrent conditions suggest stable demand. Best markets: Kathmandu (highest price), Bharatpur (nearest), Pokhara (growing demand). For optimal returns, sell within 3-5 days of harvest when quality is peak. ${daily.some(d => d.rainChance > 60) ? 'Rain expected this week – harvest before wet weather to maintain quality.' : 'Dry conditions ahead – good window for harvesting and transport.'}`;
  }

  // Crop questions
  if (msg.includes('crop') || msg.includes('plant') || msg.includes('grow') || msg.includes('seed') || msg.includes('fertiliz')) {
    const tempRaw = w.tempRaw || 28;
    return `Crop advisory for ${settings.crop} in ${settings.location}:\n\nCurrent temperature (${temp}) is ${tempRaw > 35 ? 'too hot – provide shade and extra water' : tempRaw > 20 ? 'good for active growth' : 'cool – growth may slow'}. Humidity at ${humidity} ${parseInt(humidity) > 70 ? 'is high – watch for fungal diseases' : 'is in a healthy range'}. ${parseInt(w.humidityRaw || 65) < 50 ? 'Consider applying mulch and increasing irrigation.' : 'Maintain regular fertilizer schedule and monitor growth.'} Next recommended action: conduct a field inspection and check growth stage progression.`;
  }

  // Soil questions
  if (msg.includes('soil') || msg.includes('ph') || msg.includes('nutrient')) {
    return `Soil management for ${settings.crop} in ${settings.location}:\n\nMaintain soil pH between 6.0-7.0 for optimal nutrient uptake. Current moisture indicator: ${parseInt(humidity) > 60 ? 'adequate humidity supports soil moisture retention' : 'low humidity means faster soil drying – increase irrigation frequency'}. Tips: Add compost to improve water retention, test soil pH monthly, and rotate crops to maintain nutrient balance.`;
  }

  // Finance questions
  if (msg.includes('loan') || msg.includes('finance') || msg.includes('insurance') || msg.includes('subsidy') || msg.includes('money')) {
    return `Financial guidance for farmers in ${settings.location}:\n\n• Loan eligibility: Up to NPR 150,000 for crop production loans at 8-10% interest\n• Insurance: Weather-index crop insurance covers drought and flood damage (premium ~NPR 4,200/year)\n• Subsidies: Organic farming subsidy (NPR 15,000), drip irrigation grant (NPR 25,000)\n• Tip: Bundle insurance with a seasonal loan to reduce overall risk exposure.`;
  }

  // General/default
  return `I'm analyzing conditions for your farm in ${settings.location}.\n\nCurrent weather: ${condition}, ${temp}, ${humidity} humidity.\n\nI can help with:\n• Irrigation timing and water management\n• Pest and disease risk assessment\n• Weather forecasts (7-day outlook available)\n• Market prices and selling strategies\n• Crop management and fertilizer advice\n• Soil health tips\n• Financial guidance (loans, insurance, subsidies)\n\nJust ask me a specific question about any of these topics!`;
}

function _smartPestAnalysis(context) {
  const w = context.weather || _liveWeatherCache?.current || {};
  const tempRaw = w.tempRaw || parseFloat(w.temp) || 28;
  const humidityRaw = w.humidityRaw || parseFloat(w.humidity) || 65;
  const crop = context.crop || _farmSettingsCache.crop;

  const items = [];

  // Leaf blight
  if (humidityRaw > 75) {
    items.push(`Leaf Blight – Risk: High. Humidity is ${humidityRaw}%, well above the 70% threshold. Monitor low-drainage plots daily and apply preventive fungicide within 2 days.`);
  } else if (humidityRaw > 55) {
    items.push(`Leaf Blight – Risk: Medium. Humidity at ${humidityRaw}% is approaching risk levels. Inspect low-drainage plots twice weekly and prepare fungicide if humidity rises.`);
  } else {
    items.push(`Leaf Blight – Risk: Low. Current humidity (${humidityRaw}%) is below the risk threshold. Continue routine monitoring weekly.`);
  }

  // Stem borer
  if (tempRaw > 30) {
    items.push(`Stem Borer – Risk: Medium. Temperature (${Math.round(tempRaw)}°C) is in the active range. Check ${crop} stems for bore holes and frass. Biological control (Trichogramma) recommended.`);
  } else {
    items.push(`Stem Borer – Risk: Low. Current temperature (${Math.round(tempRaw)}°C) is below peak activity threshold. Maintain routine inspections.`);
  }

  // Aphids
  if (tempRaw > 20 && tempRaw < 30 && humidityRaw > 50) {
    items.push(`Aphids – Risk: Medium. Conditions (${Math.round(tempRaw)}°C, ${humidityRaw}% humidity) favor aphid reproduction. Check new growth tips on ${crop}. Apply neem-based spray if populations are spotted.`);
  } else {
    items.push(`Aphids – Risk: Low. Current conditions are not optimal for aphid outbreaks. Continue weekly scouting as a precaution.`);
  }

  // Action
  items.push(`Recommended Action: Schedule a field inspection within ${humidityRaw > 70 ? '1-2' : '3-5'} days, focusing on crop edges and low-drainage zones for ${crop}.`);

  return items.map(item => '• ' + item).join('\n');
}

function _smartIrrigationAdvice(context) {
  const w = context.weather || _liveWeatherCache?.current || {};
  const daily = _liveWeatherCache?.daily || [];
  const moisture = context.soilMoisture || 62;
  const tempRaw = w.tempRaw || 28;
  const rainChance = daily[0]?.rainChance || 0;
  const condition = w.condition || 'Partly cloudy';

  if (rainChance > 60) {
    return `Rain probability is high today (${rainChance}%, ${condition}). Skip irrigation and wait to check soil moisture after rainfall. This could save significant water. Resume irrigation if less than 10mm falls.`;
  }

  if (moisture < 40) {
    return `Soil moisture is critically low at ${moisture}%. Irrigate immediately with 30-35mm of water through drip lines. Best time: early morning before 7 AM. At ${Math.round(tempRaw)}°C, evaporation is ${tempRaw > 30 ? 'high' : 'moderate'} – mulch around root zones after watering.`;
  }

  if (moisture > 75) {
    return `Soil moisture is already high at ${moisture}%. No irrigation needed for the next 24 hours. Ensure drainage is functioning to prevent waterlogging. Next check recommended tomorrow morning.`;
  }

  const nextTime = tempRaw > 30 ? 'early morning (5-6 AM)' : 'morning (6-8 AM)';
  const amount = tempRaw > 30 ? '25-30mm' : '20-25mm';
  return `Current conditions: ${Math.round(tempRaw)}°C, ${condition}, soil moisture at ${moisture}%. Recommended irrigation: ${nextTime}, apply ${amount} of water. ${rainChance > 30 ? `Note: ${rainChance}% rain chance – consider reducing the amount by half.` : 'No significant rainfall expected – follow the full schedule.'}`;
}

function _smartMarketInsight(context) {
  const daily = _liveWeatherCache?.daily || [];
  const crop = context.crop || _farmSettingsCache.crop;
  const wetDays = daily.filter(d => d.rainChance > 50).length;

  let weatherImpact = '';
  if (wetDays >= 3) {
    weatherImpact = 'Wet weather ahead may disrupt transport and reduce supply at markets, potentially increasing prices. Harvest before rain if possible.';
  } else {
    weatherImpact = 'Dry conditions ahead are favorable for harvest and transport. Market supply may increase, so sell promptly for best prices.';
  }

  return `Market insight for ${crop}:\n\nBest markets: Kathmandu (highest projected return), Bharatpur (closest), Pokhara (growing demand). ${weatherImpact} Tip: Dispatch within 3 days of harvest for premium quality pricing. Monitor price boards daily for sudden shifts.`;
}
