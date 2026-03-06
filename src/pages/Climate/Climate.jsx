import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { climateData } from '../../data/mockData';

const Climate = () => {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Climate Intelligence</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Yield Prediction" value={climateData.yieldPrediction} />

        <DashboardCard title="Heat / Drought Risk Alerts">
          <div className="space-y-2">
            {climateData.riskLevels.map((risk) => (
              <div key={risk.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{risk.label}</span>
                  <span>{risk.value}%</span>
                </div>
                <div className="h-2 rounded bg-leaf-100">
                  <div className="h-2 rounded bg-leaf-500" style={{ width: `${risk.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Seasonal Climate Forecast" value={climateData.seasonalForecast} />
        <DashboardCard title="Crop Advisory Suggestions" value={climateData.advisory} />
      </div>
    </section>
  );
};

export default Climate;
