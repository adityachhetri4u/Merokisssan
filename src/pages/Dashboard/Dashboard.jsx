import DashboardCard from '../../components/DashboardCard/DashboardCard';
import MetricTile from '../../components/MetricTile/MetricTile';
import { dashboardData } from '../../data/mockData';
import { FiActivity, FiCloudRain, FiDollarSign, FiDroplet, FiShield, FiTrendingUp } from 'react-icons/fi';

const Dashboard = () => {
  const readiness = dashboardData.operationalReadiness;
  const readinessGaugeStyle = {
    background: `conic-gradient(rgba(102, 247, 188, 0.95) 0% ${readiness}%, rgba(25, 69, 109, 0.75) ${readiness}% 100%)`,
  };

  return (
    <section className="space-y-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Dashboard Overview</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Farm health • Weather • Finance • Alerts
        </p>
      </div>

      {/* Hero + KPI row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <DashboardCard
          title="Farm Health Overview"
          delay={0.05}
          className="xl:col-span-7"
          contentClassName="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-20 w-20 rounded-full p-1.5" style={readinessGaugeStyle}>
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#042040] text-base font-semibold text-leaf-100">
                {readiness}%
              </div>
            </div>
            <div className="min-w-0 space-y-2">
              <p className="text-xs text-leaf-100/90">Operational readiness index</p>
              <div className="h-2 overflow-hidden rounded bg-leaf-900/60">
                <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${readiness}%` }} />
              </div>
              <p className="text-[11px] text-leaf-200">{dashboardData.islandRating.unlockText}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[11px] text-leaf-200 sm:max-w-xs sm:text-[12px]">
            <p>
              <span className="font-semibold text-leaf-100">Crop health:</span> {dashboardData.cropStatus.health}% •{' '}
              {dashboardData.cropStatus.growthStage}
            </p>
            <p>
              <span className="font-semibold text-leaf-100">Soil moisture:</span> {dashboardData.soil.moisture}% • pH {dashboardData.soil.ph}
            </p>
          </div>
        </DashboardCard>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:col-span-5">
          <DashboardCard title="Income" value={dashboardData.financePanel.income} delay={0.06} className="h-full" />
          <DashboardCard title="Expenses" value={dashboardData.financePanel.expenses} delay={0.08} className="h-full" />
          <DashboardCard title="Profit" value={dashboardData.financePanel.profitPerMin} delay={0.1} className="h-full" />
          <DashboardCard
            title="Market Price"
            value={dashboardData.marketSnapshot.price}
            subtitle={dashboardData.marketSnapshot.unit}
            delay={0.12}
            className="h-full"
          />
        </div>
      </div>

      {/* Main analytics grid */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left column: crop, weather, finance */}
        <div className="space-y-4 xl:col-span-8">
          <DashboardCard title="Crop Health Status" delay={0.16}>
            <div className="space-y-3 text-xs text-leaf-100">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1">
                  <FiActivity size={12} /> Health score
                </span>
                <span>{dashboardData.cropStatus.health}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded bg-leaf-900/60">
                <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${dashboardData.cropStatus.health}%` }} />
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-leaf-500/30 pt-2 text-[11px]">
                <p>Stage: {dashboardData.cropStatus.growthStage}</p>
                <p>Harvest in: {dashboardData.cropStatus.harvestIn}</p>
              </div>
              <p className="text-[11px] text-leaf-200">Pest risk: {dashboardData.cropStatus.pestRisk}</p>
            </div>
          </DashboardCard>

          <DashboardCard title="Weather Intelligence" delay={0.18}>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <MetricTile label="Temperature" value={dashboardData.weather.temp} icon={FiCloudRain} tone="blue" />
              <MetricTile label="Humidity" value={dashboardData.weather.humidity} icon={FiDroplet} tone="green" />
              <MetricTile label="Rain Chance" value={dashboardData.weather.rainChance} icon={FiCloudRain} tone="blue" />
            </div>
            <p className="mt-2 text-[11px] text-leaf-200">
              {dashboardData.weather.condition}, wind {dashboardData.weather.wind}, rainfall {dashboardData.weather.rainfall}
            </p>
          </DashboardCard>

          <DashboardCard title="Financial Performance" delay={0.2}>
            <div className="space-y-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <MetricTile label="Income" value={dashboardData.financePanel.income} icon={FiDollarSign} tone="blue" />
                <MetricTile label="Expenses" value={dashboardData.financePanel.expenses} icon={FiShield} tone="red" />
                <MetricTile label="Profit" value={dashboardData.financePanel.profitPerMin} icon={FiTrendingUp} tone="green" />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-leaf-200">
                  <span>7-day financial trend</span>
                  <span className="text-[#66f7bc]">{dashboardData.marketSnapshot.trend}</span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {dashboardData.financePanel.trend.map((point, index) => (
                    <div key={`trend-${index}`} className="rounded bg-leaf-900/45 p-0.5">
                      <div className="h-8 rounded bg-[#1f8f69]/35">
                        <div className="w-full rounded bg-[#66f7bc]" style={{ height: `${point}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Right column: AI, irrigation, missions */}
        <div className="space-y-4 xl:col-span-4">
          <DashboardCard title="AI Smart Actions" delay={0.22}>
            <ul className="space-y-1.5 text-[11px] text-leaf-100">
              {dashboardData.recommendations.map((tip) => (
                <li key={tip} className="rounded border border-leaf-500/30 bg-leaf-900/35 px-2.5 py-1.5">
                  {tip}
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard title="Reservoir & Irrigation Status" delay={0.24}>
            <div className="space-y-2 text-xs text-leaf-100">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1">
                  <FiDroplet size={12} /> Moisture
                </span>
                <span>{dashboardData.soil.moisture}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded bg-leaf-900/60">
                <div className="h-2 rounded bg-[#66f7bc]" style={{ width: `${dashboardData.soil.moisture}%` }} />
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-leaf-500/30 pt-2 text-[11px]">
                <p>Soil pH: {dashboardData.soil.ph}</p>
                <p>{dashboardData.soil.irrigationStatus}</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Missions & Contracts" delay={0.26}>
            <p className="text-[11px] text-leaf-100">
              Missions {dashboardData.missionSummary.completed}/{dashboardData.missionSummary.total} complete, contracts in progress{' '}
              {dashboardData.missionSummary.contracts}. Reputation score {dashboardData.missionSummary.reputation}%.
            </p>
          </DashboardCard>
        </div>
      </div>

      {/* Bottom alerts section */}
      <div>
        <DashboardCard title="Alerts & Actions" delay={0.3}>
          <div className="space-y-1.5">
            {dashboardData.riskAlerts.map((alert) => (
              <div
                key={alert.text}
                className={`rounded border px-2.5 py-1.5 text-[11px] ${
                  alert.level === 'warning'
                    ? 'border-earth-300/60 bg-earth-700/15 text-earth-200'
                    : 'border-leaf-400/50 bg-leaf-700/15 text-leaf-100'
                }`}
              >
                {alert.text}
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </section>
  );
};

export default Dashboard;
