import { useState, useEffect } from 'react';
import {
  FiActivity,
  FiAlertTriangle,
  FiCalendar,
  FiCloud,
  FiCpu,
  FiDroplet,
  FiPlayCircle,
  FiSettings,
  FiTool,
  FiTrendingUp,
} from 'react-icons/fi';
import EfficiencyMetricCard from '../../components/Irrigation/EfficiencyMetricCard';
import IrrigationMetricCard from '../../components/Irrigation/IrrigationMetricCard';
import IrrigationScheduleCard from '../../components/Irrigation/IrrigationScheduleCard';
import QuickActionButton from '../../components/Irrigation/QuickActionButton';
import StatusIndicatorRow from '../../components/Irrigation/StatusIndicatorRow';
import WaterSourceCard from '../../components/Irrigation/WaterSourceCard';
import { irrigationData } from '../../data/mockData';
import { useWeather } from '../../hooks/useWeather';
import { useAIAdvisory } from '../../hooks/useAIAdvisory';
import { setWeatherCache, getFarmSettings } from '../../services/aiAdvisory';

const Irrigation = () => {
  const { weather } = useWeather();
  const { fetchIrrigationAdvice, loading: aiLoading } = useAIAdvisory();
  const [aiAdvice, setAiAdvice] = useState(null);
  const farmSettings = getFarmSettings();

  useEffect(() => {
    if (weather) setWeatherCache(weather);
  }, [weather]);

  // Get AI irrigation advice when weather loads
  useEffect(() => {
    if (weather?.current) {
      fetchIrrigationAdvice({
        soilMoisture: irrigationData.soilMoisture,
        weather: weather.current,
        cropStage: 'Vegetative',
        waterSource: farmSettings.irrigationType || 'Tube well',
      }).then((result) => {
        if (result) setAiAdvice(result);
      });
    }
  }, [weather]);

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Irrigation & Water Optimization</h2>
        <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/85 sm:block">
          Irrigation Overview • Water Management • System Monitoring
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Irrigation Overview</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <IrrigationMetricCard
          icon={FiCalendar}
          label="Next Irrigation"
          value={irrigationData.timing}
          description="Recommended cycle"
          tone="blue"
        />
        <IrrigationMetricCard
          icon={FiDroplet}
          label="Soil Moisture"
          value={`${irrigationData.soilMoisture}%`}
          description="Current root-zone level"
          progress={irrigationData.soilMoisture}
          tone="green"
        />
        <IrrigationMetricCard
          icon={FiTrendingUp}
          label="Weekly Water Usage"
          value={irrigationData.weeklyWaterUse}
          description="Last 7 days"
          tone="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Water Management</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiDroplet size={14} aria-hidden="true" /> Water Sources
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {irrigationData.waterSources.map((source) => (
                  <WaterSourceCard key={source.source} source={source} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiCalendar size={14} aria-hidden="true" /> Irrigation Schedule
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {irrigationData.irrigationSchedule.map((schedule) => (
                  <IrrigationScheduleCard key={schedule.zone} schedule={schedule} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Operational Insights</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiActivity size={14} aria-hidden="true" /> System Efficiency Metrics
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {irrigationData.efficiencyMetrics.map((item) => (
                  <EfficiencyMetricCard key={item.metric} metric={item.metric} value={item.value} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiTrendingUp size={14} aria-hidden="true" /> Cost Savings Analysis
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-3 text-[14px] text-leaf-100">
                  <p>Monthly Cost</p>
                  <p className="mt-1 text-xl font-semibold text-white">{irrigationData.costSavings.monthlyWaterCost}</p>
                </div>
                <div className="rounded-lg border border-emerald-300/30 bg-emerald-500/10 p-3 text-[14px] text-emerald-100">
                  <p>Potential Savings</p>
                  <p className="mt-1 text-xl font-semibold">{irrigationData.costSavings.potentialSavings}</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between text-[14px] text-leaf-100">
                  <span>Savings Efficiency</span>
                  <span>{irrigationData.costSavings.savingsPercentage}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded bg-[#0a3556]">
                  <div className="h-2.5 rounded bg-emerald-400" style={{ width: irrigationData.costSavings.savingsPercentage }} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiTool size={14} aria-hidden="true" /> Irrigation Best Practices
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {irrigationData.tips.map((tip) => (
                  <div key={tip} className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-3 text-[14px] text-leaf-100">
                    <p className="inline-flex items-start gap-2">
                      <span className="mt-0.5 text-emerald-300">•</span>
                      <span>{tip}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">System Monitoring</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiAlertTriangle size={14} aria-hidden="true" /> Irrigation Alerts
              </h3>
              <ul className="space-y-2 text-[14px] text-leaf-100">
                <li className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-2">Optimal: Soil moisture within target range.</li>
                <li className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-2">Notice: Zone C needs irrigation tomorrow.</li>
                <li className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-2">Info: Rain expected in 3 days, review schedule.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiCloud size={14} aria-hidden="true" /> Weather Impact
              </h3>
              <div className="space-y-2 text-[14px] text-leaf-100">
                <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-3">
                  <p className="font-semibold text-white">Today</p>
                  <p className="mt-1">☀ 28°C</p>
                  <p>Evaporation Risk: Low</p>
                </div>
                <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-3">
                  <p className="font-semibold text-white">Next 3 Days</p>
                  <p className="mt-1">⛅ Partly Cloudy</p>
                  <p>Irrigation Plan: Normal</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiSettings size={14} aria-hidden="true" /> System Status
              </h3>
              <div className="space-y-2">
                <StatusIndicatorRow label="Pump Status" value="Active" status="good" />
                <StatusIndicatorRow label="Drip System" value="Operational" status="good" />
                <StatusIndicatorRow label="Valves" value="All Clear" status="good" />
                <StatusIndicatorRow label="Filter" value="Clean in 5 days" status="warning" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Operational Insights</p>
            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiPlayCircle size={14} aria-hidden="true" /> Quick Actions
              </h3>
              <div className="space-y-2">
                <QuickActionButton label="Start Manual Irrigation" tone="green" />
                <QuickActionButton label="Adjust Schedule" tone="blue" />
                <QuickActionButton label="View Water Report" tone="blue" />
                <QuickActionButton label="System Diagnostics" tone="amber" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Irrigation;
