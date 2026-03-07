import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { irrigationData } from '../../data/mockData';

const Irrigation = () => {
  const maxEfficiency = Math.max(...irrigationData.efficiencyMetrics.map((item) => item.value));

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Irrigation & Water Optimization</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Schedule • Moisture • Efficiency
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main content */}
        <div className="space-y-4 xl:col-span-7">
          <div className="grid gap-4 lg:grid-cols-3">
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
              title="Weekly Water Usage"
              value={irrigationData.weeklyWaterUse}
              subtitle="Last 7 days"
              delay={0.12}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Water Sources" delay={0.16}>
              <div className="space-y-3">
                {irrigationData.waterSources.map((source) => (
                  <div key={source.source} className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-leaf-50">{source.source}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${
                        source.status === 'Active' ? 'bg-earth-500/20 text-earth-300' :
                        source.status === 'Available' ? 'bg-leaf-500/20 text-leaf-300' :
                        'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {source.status}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-leaf-200">
                      Capacity: {source.capacity}
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Irrigation Schedule" delay={0.20}>
              <div className="space-y-3">
                {irrigationData.irrigationSchedule.map((schedule) => (
                  <div key={schedule.zone} className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                    <div className="font-medium text-leaf-50">{schedule.zone}</div>
                    <div className="mt-2 flex justify-between text-sm text-leaf-200">
                      <span>{schedule.nextIrrigation}</span>
                      <span className="text-earth-300">{schedule.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <DashboardCard title="Water Quality" delay={0.24}>
              <div className="space-y-3">
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">pH Level</span>
                  <span className="font-medium text-leaf-50">{irrigationData.waterQuality.ph}</span>
                </div>
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Salinity</span>
                  <span className="font-medium text-leaf-50">{irrigationData.waterQuality.salinity}</span>
                </div>
                <div className="rounded border border-earth-500/40 bg-earth-900/40 p-3">
                  <p className="text-sm font-medium text-earth-300">{irrigationData.waterQuality.status}</p>
                </div>
              </div>
            </DashboardCard>

            <DashboardCard title="System Efficiency Metrics" delay={0.28}>
              <div className="space-y-3">
                {irrigationData.efficiencyMetrics.map((item) => (
                  <div key={item.metric}>
                    <div className="mb-1 flex justify-between text-sm text-leaf-100">
                      <span>{item.metric}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="h-2 rounded bg-earth-200/20">
                      <div
                        className={`h-2 rounded ${
                          item.value >= 85 ? 'bg-earth-500' :
                          item.value >= 70 ? 'bg-leaf-400' :
                          'bg-yellow-400'
                        }`}
                        style={{ width: `${(item.value / maxEfficiency) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Cost Savings Analysis" delay={0.32}>
              <div className="space-y-3">
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Monthly Cost</span>
                  <span className="font-medium text-leaf-50">{irrigationData.costSavings.monthlyWaterCost}</span>
                </div>
                <div className="flex justify-between rounded border border-earth-500/40 bg-earth-900/40 p-3">
                  <span className="text-sm text-leaf-100">Potential Savings</span>
                  <span className="font-medium text-earth-300">{irrigationData.costSavings.potentialSavings}</span>
                </div>
                <div className="rounded bg-leaf-900/60 p-3 text-center">
                  <p className="text-xs text-leaf-200">Savings Percentage</p>
                  <p className="mt-1 text-2xl font-bold text-earth-300">{irrigationData.costSavings.savingsPercentage}</p>
                </div>
              </div>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-1">
            <DashboardCard title="Irrigation Best Practices" delay={0.36}>
              <ul className="grid gap-2 text-sm text-leaf-100 md:grid-cols-3">
                {irrigationData.tips.map((tip) => (
                  <li key={tip} className="flex items-start rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                    <span className="mr-2 mt-0.5 text-earth-400">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </DashboardCard>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 xl:col-span-5">
          <DashboardCard title="Irrigation Alerts" delay={0.40}>
            <ul className="space-y-2 text-[11px] text-leaf-100">
              <li className="rounded border border-earth-500/40 bg-earth-900/35 px-2.5 py-2">
                <span className="font-semibold text-earth-300">Optimal:</span> Soil moisture levels are ideal
              </li>
              <li className="rounded border border-yellow-500/40 bg-yellow-900/30 px-2.5 py-2">
                <span className="font-semibold text-yellow-300">Notice:</span> Zone C needs irrigation tomorrow
              </li>
              <li className="rounded border border-leaf-500/30 bg-leaf-900/35 px-2.5 py-2">
                <span className="font-semibold text-leaf-300">Info:</span> Rain expected in 3 days - adjust schedule
              </li>
            </ul>
          </DashboardCard>

          <DashboardCard title="Weather Impact" delay={0.44}>
            <div className="space-y-2 text-xs text-leaf-100">
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">Today</p>
                <p className="mt-1 text-leaf-200">Sunny, 28°C • Low evaporation risk</p>
              </div>
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">Next 3 Days</p>
                <p className="mt-1 text-leaf-200">Partly cloudy • Normal irrigation schedule</p>
              </div>
              <div className="rounded bg-earth-900/40 p-2">
                <p className="font-medium text-earth-300">Week Forecast</p>
                <p className="mt-1 text-leaf-200">35% chance of rain on March 10</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="System Status" delay={0.48}>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                <span className="text-leaf-200">Pump Status</span>
                <span className="text-earth-300">Active</span>
              </div>
              <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                <span className="text-leaf-200">Drip System</span>
                <span className="text-earth-300">Operational</span>
              </div>
              <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                <span className="text-leaf-200">Valves</span>
                <span className="text-leaf-300">All Clear</span>
              </div>
              <div className="flex justify-between rounded border border-yellow-500/30 bg-yellow-900/30 p-2">
                <span className="text-leaf-200">Filter</span>
                <span className="text-yellow-300">Clean in 5 days</span>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Quick Actions" delay={0.52}>
            <div className="space-y-2">
              <button className="w-full rounded border border-earth-500/70 bg-earth-500/20 px-3 py-2 text-left text-xs font-medium text-earth-300 transition hover:bg-earth-500/30">
                Start Manual Irrigation
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Adjust Schedule
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                View Water Report
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                System Diagnostics
              </button>
            </div>
          </DashboardCard>

          <DashboardCard title="Zone Moisture Levels" delay={0.56}>
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs text-leaf-100">
                  <span>Zone A - Vegetables</span>
                  <span>68%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-earth-500" style={{ width: '68%' }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-leaf-100">
                  <span>Zone B - Cereals</span>
                  <span>55%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-leaf-400" style={{ width: '55%' }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-leaf-100">
                  <span>Zone C - Fruits</span>
                  <span>72%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-earth-500" style={{ width: '72%' }} />
                </div>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Maintenance Log" delay={0.60}>
            <div className="space-y-2 text-[11px] text-leaf-200">
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Filter cleaned</p>
                <p className="mt-1 text-leaf-300">March 1, 2026</p>
              </div>
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Pump inspection</p>
                <p className="mt-1 text-leaf-300">February 25, 2026</p>
              </div>
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Drip line repair - Zone B</p>
                <p className="mt-1 text-leaf-300">February 20, 2026</p>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
};

export default Irrigation;
