import ClimateMetricCard from '../../components/Climate/ClimateMetricCard';
import ClimateForecastChart from '../../components/Climate/ClimateForecastChart';
import ClimateRiskCard from '../../components/Climate/ClimateRiskCard';
import AdvisoryCard from '../../components/Climate/AdvisoryCard';
import { climateData } from '../../data/mockData';

const forecastSeries = [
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

const advisoryItems = [
  {
    title: 'Pest Management',
    severity: 'medium',
    description: 'Monitor for leaf blight and stem borer in low-drainage plots over the next 10–14 days.',
  },
  {
    title: 'Fertilizer Timing',
    severity: 'low',
    description: 'Apply nitrogen top-dressing before forecasted rainfall to improve uptake and reduce volatilization.',
  },
  {
    title: 'Disease Prevention',
    severity: 'high',
    description: 'High humidity window ahead – schedule a preventive fungicide spray for susceptible crops.',
  },
];

const Climate = () => {
  return (
    <section className="space-y-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Climate Intelligence</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Yield • Climate Risk • Advisory
        </p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <ClimateMetricCard
          title="Yield Prediction"
          value={climateData.yieldPrediction}
          status="medium"
          progress={72}
          description="Modelled yield under current climate and management assumptions."
          icon="yield"
          unit=""
        />
        <ClimateMetricCard
          title="Heat Stress Risk"
          value="Medium"
          unit="next 10 days"
          status="medium"
          progress={70}
          description="Heat index crosses crop threshold on 3 of the next 10 days."
          icon="heat"
        />
        <ClimateMetricCard
          title="Drought Risk"
          value="35%"
          unit="seasonal"
          status="high"
          progress={65}
          description="Below-normal rainfall and medium soil moisture indicate rising drought risk."
          icon="drought"
        />
      </div>

      {/* Main analytics grid */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left: forecast chart + seasonal summary */}
        <div className="space-y-4 xl:col-span-7">
          <ClimateForecastChart data={forecastSeries} />

          <div className="holo-card">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">
              Seasonal Climate Summary
            </h3>
            <p className="mt-2 text-[11px] leading-relaxed text-leaf-100">
              {climateData.seasonalForecast}
            </p>
            <p className="mt-2 text-[11px] text-leaf-200">
              Current projections indicate slightly warmer daytime temperatures with below-normal rainfall during key growth
              stages. Consider switching to short-duration or drought-tolerant varieties and adjust sowing windows where
              possible.
            </p>
          </div>
        </div>

        {/* Right: climate risk + AI advisory */}
        <div className="space-y-4 xl:col-span-5">
          <ClimateRiskCard
            title="Climate Risk Alerts"
            risks={[
              { label: 'Heat Stress', value: climateData.riskLevels[0].value, level: 'High' },
              { label: 'Drought Risk', value: climateData.riskLevels[1].value, level: 'Medium' },
              { label: 'Pest Climate Risk', value: climateData.riskLevels[2].value, level: 'Medium' },
            ]}
          />

          <div className="holo-card">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">AI Crop Advisory</h3>
            <p className="mt-2 text-[11px] text-leaf-100">
              {climateData.advisory}
            </p>
            <ul className="mt-3 space-y-1.5 text-[11px] text-leaf-200">
              <li>• Prioritize irrigation for high-value plots during heat spikes.</li>
              <li>• Shift spraying and field operations to early morning or late evening where possible.</li>
              <li>• Coordinate harvest windows with local market demand and weather breaks.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Advisory grid */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">
          Climate Advisory & Actions
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {advisoryItems.map((item) => (
            <AdvisoryCard
              key={item.title}
              title={item.title}
              description={item.description}
              severity={item.severity}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Climate;
