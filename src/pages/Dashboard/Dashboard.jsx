import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { dashboardData } from '../../data/mockData';

const Dashboard = () => {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Dashboard Overview</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardCard
          title="Weather Forecast"
          value={dashboardData.weather.temp}
          subtitle={`${dashboardData.weather.condition} • Rain: ${dashboardData.weather.rainChance}`}
        />
        <DashboardCard title="Climate Risk Alerts" value={dashboardData.riskAlert} />
        <DashboardCard title="Current Crop Status" value={dashboardData.cropStatus} />
        <DashboardCard title="Market Price Snapshot" value={dashboardData.marketSnapshot} />
        <DashboardCard title="Quick Recommendations" value={dashboardData.recommendation} />
      </div>
    </section>
  );
};

export default Dashboard;
