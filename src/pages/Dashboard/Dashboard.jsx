import { useState, useEffect } from 'react';
import { dashboardData } from '../../data/mockData';
import {
  FiActivity,
  FiAlertTriangle,
  FiDollarSign,
  FiDroplet,
  FiFlag,
  FiShield,
  FiShoppingBag,
  FiTrendingUp,
} from 'react-icons/fi';
import AIInsightsCard from '../../components/Dashboard/AIInsightsCard';
import DashboardSection from '../../components/Dashboard/DashboardSection';
import FinancialChartCard from '../../components/Dashboard/FinancialChartCard';
import HealthStatusCard from '../../components/Dashboard/HealthStatusCard';
import MetricCard from '../../components/Dashboard/MetricCard';
import WeatherCard from '../../components/Dashboard/WeatherCard';
import { useWeather } from '../../hooks/useWeather';
import { useAIAdvisory } from '../../hooks/useAIAdvisory';
import { setWeatherCache, getFarmSettings } from '../../services/aiAdvisory';

const Dashboard = () => {
  const { weather, loading: weatherLoading, error: weatherError, refresh: refreshWeather } = useWeather();
  const { advisory, loading: aiLoading, fetchAdvisory } = useAIAdvisory();
  const [aiRecommendations, setAiRecommendations] = useState(dashboardData.recommendations);
  const farmSettings = getFarmSettings();

  // Push live weather to the AI cache so chatbot + advisory can use it
  useEffect(() => {
    if (weather) setWeatherCache(weather);
  }, [weather]);

  const liveWeather = weather?.current || null;
  const dailyForecast = weather?.daily || [];

  const displayWeather = {
    temp: liveWeather?.temp || dashboardData.weather.temp,
    humidity: liveWeather?.humidity || dashboardData.weather.humidity,
    rainChance: dailyForecast[0] ? `${dailyForecast[0].rainChance}%` : dashboardData.weather.rainChance,
    condition: liveWeather?.condition || dashboardData.weather.condition,
    wind: liveWeather?.wind || dashboardData.weather.wind,
    rainfall: liveWeather?.rainfall || dashboardData.weather.rainfall,
  };

  // Fetch AI advisory when weather data is available
  useEffect(() => {
    if (liveWeather && !advisory) {
      fetchAdvisory({
        weather: displayWeather,
        crop: farmSettings.crop || dashboardData.cropStatus.growthStage,
        soilMoisture: dashboardData.soil.moisture,
        soilPh: dashboardData.soil.ph,
        location: farmSettings.location || 'Chitwan, Nepal',
      }).then((result) => {
        if (result) {
          const lines = result.split('\n').filter((l) => l.trim());
          setAiRecommendations(lines.slice(0, 4));
        }
      });
    }
  }, [liveWeather]);

  const readiness = dashboardData.operationalReadiness;
  const topMetrics = [
    { label: 'Farm Health', value: `${dashboardData.cropStatus.health}%`, trend: '+3%', icon: FiActivity, tone: 'green' },
    { label: 'Income', value: dashboardData.financePanel.income, trend: '+6%', icon: FiDollarSign, tone: 'blue' },
    { label: 'Expenses', value: dashboardData.financePanel.expenses, trend: '-2%', icon: FiShield, tone: 'red' },
    { label: 'Profit', value: dashboardData.financePanel.profitPerMin, trend: '+8%', icon: FiTrendingUp, tone: 'green' },
    {
      label: 'Market Price',
      value: `${dashboardData.marketSnapshot.price}`,
      trend: dashboardData.marketSnapshot.trend,
      icon: FiShoppingBag,
      tone: 'amber',
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Dashboard Overview</h2>
        <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/85 sm:block">
          Farm Overview • Operations • Weather • Finance • AI Insights
        </p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {topMetrics.map((metric) => (
          <MetricCard
            key={metric.label}
            icon={metric.icon}
            label={metric.label}
            value={metric.value}
            trend={metric.trend}
            tone={metric.tone}
          />
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Farm Overview</p>
            <HealthStatusCard data={dashboardData.cropStatus} readiness={readiness} />
          </div>

          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Weather</p>
            <WeatherCard weather={displayWeather} />
          </div>

          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Finance</p>
            <FinancialChartCard
              financePanel={dashboardData.financePanel}
              marketTrend={dashboardData.marketSnapshot.trend}
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">AI Insights</p>
            <AIInsightsCard tips={aiRecommendations} loading={aiLoading} />
          </div>

          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Operations</p>
            <DashboardSection icon={FiDroplet} title="Reservoir and Irrigation" subtitle="Water status at a glance">
              <div className="space-y-3 text-[14px] text-leaf-100">
                <div className="flex items-center justify-between">
                  <span>Soil Moisture</span>
                  <span className="font-semibold">{dashboardData.soil.moisture}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded bg-[#0a3556]">
                  <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${dashboardData.soil.moisture}%` }} />
                </div>
                <div className="grid grid-cols-2 gap-2 border-t border-leaf-500/30 pt-2 text-[14px] text-leaf-100/90">
                  <p>pH: {dashboardData.soil.ph}</p>
                  <p>{dashboardData.soil.irrigationStatus}</p>
                </div>
              </div>
            </DashboardSection>

            <DashboardSection icon={FiFlag} title="Missions and Contracts" subtitle="Progress and reputation">
              <div className="space-y-2 text-[14px] text-leaf-100">
                <p>
                  Missions: <span className="font-semibold">{dashboardData.missionSummary.completed}/{dashboardData.missionSummary.total}</span>
                </p>
                <p>
                  Active Contracts: <span className="font-semibold">{dashboardData.missionSummary.contracts}</span>
                </p>
                <p>
                  Reputation: <span className="font-semibold">{dashboardData.missionSummary.reputation}%</span>
                </p>
              </div>
            </DashboardSection>
          </div>

          <div className="space-y-2">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Alerts</p>
            <DashboardSection icon={FiAlertTriangle} title="Risk Alerts" subtitle="Action required soon">
              <div className="space-y-2">
                {dashboardData.riskAlerts.map((alert) => (
                  <div
                    key={alert.text}
                    className={`rounded-lg border px-2.5 py-2 text-[14px] ${
                      alert.level === 'warning'
                        ? 'border-earth-300/60 bg-earth-700/15 text-earth-200'
                        : 'border-leaf-400/50 bg-leaf-700/15 text-leaf-100'
                    }`}
                  >
                    {alert.text}
                  </div>
                ))}
              </div>
            </DashboardSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
