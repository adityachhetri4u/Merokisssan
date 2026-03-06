import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { storageData } from '../../data/mockData';

const Storage = () => {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Storage & Post-Harvest</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Nearby Storage Options">
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
            {storageData.storageOptions.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Spoilage Risk Indicator" value={storageData.spoilageRisk} />
        <DashboardCard title="Recommended Dispatch Timing" value={storageData.dispatchTiming} />
      </div>
    </section>
  );
};

export default Storage;
