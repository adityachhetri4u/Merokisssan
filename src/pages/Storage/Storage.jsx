import {
  FiActivity,
  FiAlertTriangle,
  FiArchive,
  FiClock,
  FiCloud,
  FiDroplet,
  FiPackage,
  FiShield,
  FiThermometer,
  FiTruck,
} from 'react-icons/fi';
import CapacityBar from '../../components/Storage/CapacityBar';
import InventoryItemCard from '../../components/Storage/InventoryItemCard';
import QuickActionButton from '../../components/Storage/QuickActionButton';
import StorageAlertCard from '../../components/Storage/StorageAlertCard';
import StorageConditionCard from '../../components/Storage/StorageConditionCard';
import StorageMetricCard from '../../components/Storage/StorageMetricCard';
import { storageData } from '../../data/mockData';

const Storage = () => {
  const topMetrics = [
    {
      label: 'Spoilage Risk',
      value: storageData.spoilageRisk,
      description: 'Current post-harvest quality risk',
      badge: 'Medium',
      icon: FiAlertTriangle,
      tone: 'amber',
    },
    {
      label: 'Dispatch Timing',
      value: storageData.dispatchTiming,
      description: 'Recommended release window',
      icon: FiClock,
      tone: 'blue',
    },
    {
      label: 'Storage Fee',
      value: storageData.costAnalysis.monthlyStorageFee,
      description: 'Monthly fixed facility fee',
      icon: FiArchive,
      tone: 'blue',
    },
    {
      label: 'Total Cost',
      value: storageData.costAnalysis.totalMonthly,
      description: 'Storage + logistics monthly',
      icon: FiTruck,
      tone: 'green',
    },
  ];

  const capacityData = [
    { label: 'District Warehouse', percent: 65 },
    { label: 'Co-op Cold Storage', percent: 80 },
    { label: 'Private Silo', percent: 45 },
  ];

  const storageAlerts = [
    { title: 'Inspection Due', message: 'District Warehouse inspection on March 10.', tone: 'warning' },
    { title: 'Condition Good', message: 'Wheat storage condition remains optimal.', tone: 'success' },
    { title: 'Rotation Reminder', message: 'Rotate maize stock this week to reduce spoilage.', tone: 'info' },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Storage & Post-Harvest Management</h2>
        <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/85 sm:block">
          Storage Overview • Inventory • Quality Monitoring
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Storage Overview</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {topMetrics.map((metric) => (
          <StorageMetricCard
            key={metric.label}
            icon={metric.icon}
            label={metric.label}
            value={metric.value}
            description={metric.description}
            badge={metric.badge}
            tone={metric.tone}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Inventory Management</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiPackage size={14} aria-hidden="true" /> Current Inventory
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {storageData.inventory.map((item) => (
                  <InventoryItemCard key={item.crop} item={item} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiArchive size={14} aria-hidden="true" /> Storage Cost Overview
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-3 text-[14px] text-leaf-100">
                  <p>Monthly Storage Fee</p>
                  <p className="mt-1 text-xl font-semibold text-white">{storageData.costAnalysis.monthlyStorageFee}</p>
                </div>
                <div className="rounded-lg border border-sky-300/25 bg-sky-500/10 p-3 text-[14px] text-sky-100">
                  <p>Transport Cost</p>
                  <p className="mt-1 text-xl font-semibold">{storageData.costAnalysis.transportCost}</p>
                </div>
              </div>
              <div className="mt-3 rounded-lg border border-emerald-300/25 bg-emerald-500/10 p-3 text-[14px] text-emerald-100">
                <p>Total Monthly Cost</p>
                <p className="mt-1 text-2xl font-semibold">{storageData.costAnalysis.totalMonthly}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Quality Monitoring</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiThermometer size={14} aria-hidden="true" /> Storage Conditions
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <StorageConditionCard icon={FiThermometer} label="Temperature" value={storageData.storageConditions.temperature} tone="blue" />
                <StorageConditionCard icon={FiDroplet} label="Humidity" value={storageData.storageConditions.humidity} tone="green" />
                <StorageConditionCard icon={FiShield} label="Overall Status" value={storageData.storageConditions.status} tone="amber" />
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiActivity size={14} aria-hidden="true" /> Quality Metrics
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {storageData.qualityMetrics.map((item) => (
                  <StorageConditionCard key={item.metric} icon={FiActivity} label={item.metric} value={`${item.value}%`} tone="blue" />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiPackage size={14} aria-hidden="true" /> Post-Harvest Guidelines
              </h3>
              <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 text-[14px] text-leaf-100">
                {storageData.postHarvestTips.map((tip) => (
                  <li key={tip} className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Operational Alerts</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiAlertTriangle size={14} aria-hidden="true" /> Storage Alerts
              </h3>
              <div className="space-y-2">
                {storageAlerts.map((alert) => (
                  <StorageAlertCard key={alert.title} title={alert.title} message={alert.message} tone={alert.tone} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiClock size={14} aria-hidden="true" /> Maintenance Schedule
              </h3>
              <ul className="space-y-2 text-[14px] text-leaf-100">
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">This Week: Pest control inspection - March 9</li>
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">Next Week: Ventilation system check - March 15</li>
                <li className="rounded-lg border border-amber-300/30 bg-amber-500/10 px-2.5 py-2">Monthly: Full facility audit - March 25</li>
              </ul>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiCloud size={14} aria-hidden="true" /> Storage Capacity
              </h3>
              <div className="space-y-2.5">
                {capacityData.map((item) => (
                  <CapacityBar key={item.label} label={item.label} percent={item.percent} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Actions & Activities</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiTruck size={14} aria-hidden="true" /> Quick Actions
              </h3>
              <div className="space-y-2">
                <QuickActionButton label="Request Storage Space" tone="green" />
                <QuickActionButton label="Schedule Pickup" tone="blue" />
                <QuickActionButton label="Check Quality Report" tone="amber" />
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiActivity size={14} aria-hidden="true" /> Recent Activities
              </h3>
              <ul className="space-y-2 text-[14px] text-leaf-100">
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">Soybean stored - 850 kg (March 5)</li>
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">Wheat dispatched - 400 kg (March 3)</li>
                <li className="rounded-lg border border-emerald-300/30 bg-emerald-500/10 px-2.5 py-2">Quality inspection passed (March 1)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Storage;
