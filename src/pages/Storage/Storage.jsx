import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { storageData } from '../../data/mockData';

const Storage = () => {
  return (
    <section className="space-y-4">
      <h2 className="page-title">Storage & Post-Harvest</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Nearby Storage Options" delay={0.04}>
          <ul className="list-disc space-y-1 pl-5 text-sm text-leaf-100">
            {storageData.storageOptions.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Spoilage Risk Indicator" value={storageData.spoilageRisk} delay={0.08} />
        <DashboardCard title="Recommended Dispatch Timing" value={storageData.dispatchTiming} delay={0.12} />
      </div>
    </section>
  );
};

export default Storage;
