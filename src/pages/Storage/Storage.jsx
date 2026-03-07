import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { storageData } from '../../data/mockData';

const Storage = () => {
  const maxQuality = Math.max(...storageData.qualityMetrics.map((item) => item.value));

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Storage & Post-Harvest Management</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Inventory • Conditions • Quality
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main content */}
        <div className="space-y-4 xl:col-span-7">
          <div className="grid gap-4 lg:grid-cols-3">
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

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Current Inventory" delay={0.16}>
              <div className="space-y-3">
                {storageData.inventory.map((item) => (
                  <div key={item.crop} className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="font-medium text-leaf-50">{item.crop}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs ${
                        item.status === 'Excellent' ? 'bg-earth-500/20 text-earth-300' :
                        item.status === 'Good' ? 'bg-leaf-500/20 text-leaf-300' :
                        'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-leaf-200">
                      <span>Quantity: {item.quantity}</span>
                      <span className="text-xs text-leaf-300">{item.storage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Storage Conditions" delay={0.20}>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Temperature</span>
                  <span className="font-medium text-leaf-50">{storageData.storageConditions.temperature}</span>
                </div>
                <div className="flex items-center justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Humidity</span>
                  <span className="font-medium text-leaf-50">{storageData.storageConditions.humidity}</span>
                </div>
                <div className="flex items-center justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                  <span className="text-sm text-leaf-100">Overall Status</span>
                  <span className="font-medium text-earth-300">{storageData.storageConditions.status}</span>
                </div>
              </div>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Quality Metrics" delay={0.24}>
              <div className="space-y-3">
                {storageData.qualityMetrics.map((item) => (
                  <div key={item.metric}>
                    <div className="mb-1 flex justify-between text-sm text-leaf-100">
                      <span>{item.metric}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="h-2 rounded bg-earth-200/20">
                      <div
                        className={`h-2 rounded ${
                          item.value >= 80 ? 'bg-earth-500' :
                          item.value >= 50 ? 'bg-leaf-400' :
                          'bg-yellow-400'
                        }`}
                        style={{ width: `${(item.value / maxQuality) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Post-Harvest Guidelines" delay={0.28}>
              <ul className="list-disc space-y-2 pl-5 text-sm text-leaf-100">
                {storageData.postHarvestTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </DashboardCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <DashboardCard title="Monthly Storage Fee" value={storageData.costAnalysis.monthlyStorageFee} delay={0.32} />
            <DashboardCard title="Transport Cost" value={storageData.costAnalysis.transportCost} delay={0.36} />
            <DashboardCard title="Total Monthly Cost" value={storageData.costAnalysis.totalMonthly} delay={0.40} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 xl:col-span-5">
          <DashboardCard title="Storage Alerts" delay={0.44}>
            <ul className="space-y-2 text-[11px] text-leaf-100">
              <li className="rounded border border-yellow-500/40 bg-yellow-900/30 px-2.5 py-2">
                <span className="font-semibold text-yellow-300">Inspection Due:</span> District Warehouse - March 10
              </li>
              <li className="rounded border border-earth-500/40 bg-earth-900/35 px-2.5 py-2">
                <span className="font-semibold text-earth-300">Good:</span> Wheat storage conditions optimal
              </li>
              <li className="rounded border border-leaf-500/30 bg-leaf-900/35 px-2.5 py-2">
                <span className="font-semibold text-leaf-300">Reminder:</span> Rotate maize stock this week
              </li>
            </ul>
          </DashboardCard>

          <DashboardCard title="Maintenance Schedule" delay={0.48}>
            <div className="space-y-2 text-xs text-leaf-100">
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">This Week</p>
                <p className="mt-1 text-leaf-200">Pest control inspection - March 9</p>
              </div>
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">Next Week</p>
                <p className="mt-1 text-leaf-200">Ventilation system check - March 15</p>
              </div>
              <div className="rounded bg-earth-900/40 p-2">
                <p className="font-medium text-earth-300">Monthly</p>
                <p className="mt-1 text-leaf-200">Full facility audit - March 25</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Storage Capacity" delay={0.52}>
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-sm text-leaf-100">
                  <span>District Warehouse</span>
                  <span>65%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-leaf-400" style={{ width: '65%' }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm text-leaf-100">
                  <span>Co-op Cold Store</span>
                  <span>80%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-yellow-400" style={{ width: '80%' }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm text-leaf-100">
                  <span>Private Silo</span>
                  <span>45%</span>
                </div>
                <div className="h-2 rounded bg-leaf-900/60">
                  <div className="h-2 rounded bg-earth-500" style={{ width: '45%' }} />
                </div>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Quick Actions" delay={0.56}>
            <div className="space-y-2">
              <button className="w-full rounded border border-earth-500/70 bg-earth-500/20 px-3 py-2 text-left text-xs font-medium text-earth-300 transition hover:bg-earth-500/30">
                Request Storage Space
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Schedule Pickup
              </button>
              <button className="w-full rounded border border-leaf-500/70 bg-leaf-500/20 px-3 py-2 text-left text-xs font-medium text-leaf-300 transition hover:bg-leaf-500/30">
                Check Quality Report
              </button>
            </div>
          </DashboardCard>

          <DashboardCard title="Recent Activities" delay={0.60}>
            <div className="space-y-2 text-[11px] text-leaf-200">
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Soybean stored • 850 kg</p>
                <p className="mt-1 text-leaf-300">March 5, 2026</p>
              </div>
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Wheat dispatched • 400 kg</p>
                <p className="mt-1 text-leaf-300">March 3, 2026</p>
              </div>
              <div className="rounded border border-leaf-500/20 bg-leaf-900/30 p-2">
                <p className="text-leaf-100">Quality inspection • Passed</p>
                <p className="mt-1 text-leaf-300">March 1, 2026</p>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
};

export default Storage;
