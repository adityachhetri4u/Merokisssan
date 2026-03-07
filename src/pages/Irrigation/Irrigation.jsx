import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { irrigationData } from '../../data/mockData';

const Irrigation = () => {
  return (
    <section className="space-y-4">
      <h2 className="page-title">Irrigation & Water Optimization</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Recommended Irrigation Timing" value={irrigationData.timing} delay={0.04} />

        <DashboardCard title="Soil Moisture" delay={0.08}>
          <div className="mb-2 flex justify-between text-sm text-leaf-100">
            <span>Moisture Level</span>
            <span>{irrigationData.soilMoisture}%</span>
          </div>
          <div className="h-3 rounded-full bg-leaf-900/60">
            <div
              className="h-3 rounded-full bg-leaf-400"
              style={{ width: `${irrigationData.soilMoisture}%` }}
            />
          </div>
        </DashboardCard>

        <DashboardCard
          title="Water Usage Statistics"
          value={irrigationData.weeklyWaterUse}
          subtitle="Last 7 days"
          delay={0.12}
        />

        <DashboardCard title="Irrigation Tips" delay={0.16}>
          <ul className="list-disc space-y-1 pl-5 text-sm text-leaf-100">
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
