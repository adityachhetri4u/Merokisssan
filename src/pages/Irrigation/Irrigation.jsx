import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { irrigationData } from '../../data/mockData';

const Irrigation = () => {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Irrigation & Water Optimization</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Recommended Irrigation Timing" value={irrigationData.timing} />

        <DashboardCard title="Soil Moisture">
          <div className="mb-2 flex justify-between text-sm">
            <span>Moisture Level</span>
            <span>{irrigationData.soilMoisture}%</span>
          </div>
          <div className="h-3 rounded-full bg-leaf-100">
            <div
              className="h-3 rounded-full bg-leaf-600"
              style={{ width: `${irrigationData.soilMoisture}%` }}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Water Usage Statistics" value={irrigationData.weeklyWaterUse} subtitle="Last 7 days" />

        <DashboardCard title="Irrigation Tips">
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
            {irrigationData.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </DashboardCard>
      </div>
    </section>
  );
};

export default Irrigation;
