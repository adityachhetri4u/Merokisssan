import ClimateMetricCard from '../../components/Climate/ClimateMetricCard';
import ClimateForecastChart from '../../components/Climate/ClimateForecastChart';
import ClimateRiskCard from '../../components/Climate/ClimateRiskCard';
import AdvisoryCard from '../../components/Climate/AdvisoryCard';
import ClimateInsightCard from '../../components/Climate/ClimateInsightCard';
import { FiCloud, FiCpu, FiFlag } from 'react-icons/fi';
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
    description: 'Inspect low-drainage plots every 3 days and isolate hotspots early.',
    icon: 'pest',
  },
  {
    title: 'Fertilizer Timing',
    severity: 'low',
    description: 'Top-dress nitrogen 12-24 hours before moderate rainfall events.',
    icon: 'fertilizer',
  },
  {
    title: 'Disease Prevention',
    severity: 'high',
    description: 'Apply preventive fungicide in high-humidity windows for vulnerable fields.',
    icon: 'disease',
  },
];

const climateKeyInsights = [
  'Warmer-than-average daytime temperatures expected.',
  'Rainfall likely below seasonal average in key growth windows.',
  'Prefer drought-tolerant or short-duration crop varieties.',
];

const aiAdvisoryInsights = [
  'Prioritize irrigation for high-value plots during heat spikes.',
  'Shift spray and field operations to early morning or evening.',
  'Align harvest timing with forecasted dry breaks and demand windows.',
];

const Climate = () => {
  const riskItems = [
    { label: 'Heat Stress', value: climateData.riskLevels[0].value, level: 'High' },
    { label: 'Drought Risk', value: climateData.riskLevels[1].value, level: 'Medium' },
    { label: 'Pest Climate Risk', value: climateData.riskLevels[2].value, level: 'Low' },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Climate Intelligence</h2>
        <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Climate Overview • Forecast • Risk Analysis • Advisory
        </p>
      </div>

      {/* Climate Overview */}
      <div className="space-y-2">
        <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Climate Overview</h3>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ClimateMetricCard
          title="Yield Prediction"
          value={climateData.yieldPrediction}
          status="medium"
          progress={72}
          description="Seasonal output under current weather model."
          icon="yield"
          unit=""
          emphasis
        />
        <ClimateMetricCard
          title="Heat Stress Risk"
          value={`${climateData.riskLevels[0].value}%`}
          unit="next 10 days"
          status="high"
          progress={70}
          description="Threshold breach expected on 3 upcoming days."
          icon="heat"
          emphasis
        />
        <ClimateMetricCard
          title="Drought Risk"
          value={`${climateData.riskLevels[1].value}%`}
          unit="seasonal"
          status="medium"
          progress={55}
          description="Moisture deficit risk remains elevated this season."
          icon="drought"
          emphasis
        />
      </div>

      {/* Climate Forecast + Risk Analysis */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-2">
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Climate Forecast</h3>
          </div>
          <ClimateForecastChart data={forecastSeries} />

          <ClimateInsightCard
            title="Seasonal Climate Summary"
            icon={FiCloud}
            items={[climateData.seasonalForecast, ...climateKeyInsights]}
            tone="blue"
          />
        </div>

        <div className="space-y-6 lg:col-span-1">
          <div className="space-y-2">
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Risk Analysis</h3>
          </div>

          <ClimateRiskCard title="Climate Risk Alerts" risks={riskItems} />

          <ClimateInsightCard title="AI Crop Advisory" icon={FiCpu} items={[climateData.advisory, ...aiAdvisoryInsights]} tone="green" />
        </div>
      </div>

      {/* Advisory and Actions */}
      <div className="space-y-3">
        <h3 className="inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300">
          <FiFlag size={14} aria-hidden="true" />
          Climate Advisory & Actions
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {advisoryItems.map((item) => (
            <AdvisoryCard
              key={item.title}
              title={item.title}
              description={item.description}
              severity={item.severity}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Climate;
