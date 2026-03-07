import {
  FiActivity,
  FiAlertTriangle,
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiMapPin,
  FiPackage,
  FiTruck,
  FiTrendingUp,
} from 'react-icons/fi';
import DemandInsightCard from '../../components/Market/DemandInsightCard';
import MarketAlertCard from '../../components/Market/MarketAlertCard';
import MarketMetricCard from '../../components/Market/MarketMetricCard';
import MarketTrendCard from '../../components/Market/MarketTrendCard';
import PriceCard from '../../components/Market/PriceCard';
import TransportOptionCard from '../../components/Market/TransportOptionCard';
import { marketData } from '../../data/mockData';

const Market = () => {
  const bestPriceEntry = marketData.predictedPrices.reduce((best, current) => (current.price > best.price ? current : best), marketData.predictedPrices[0]);
  const averagePrice = Math.round(marketData.predictedPrices.reduce((sum, item) => sum + item.price, 0) / marketData.predictedPrices.length);

  const priceCards = [
    { market: 'Kathmandu', price: 52, trend: '+4%' },
    { market: 'Bharatpur', price: 47, trend: '-2%' },
    { market: 'Pokhara', price: 50, trend: '+1%' },
  ];

  const demandInsights = [
    { title: 'Fresh Vegetables', window: '3-5 days', tone: 'green' },
    { title: 'Grains', window: '7-10 days', tone: 'blue' },
    { title: 'Fruits', window: 'Immediate', tone: 'amber' },
  ];

  const marketAlerts = [
    { title: 'Price Drop', message: 'Tomato prices down 12% in Pokhara.', tone: 'warning' },
    { title: 'Opportunity', message: 'Organic produce demand high in Kathmandu.', tone: 'opportunity' },
    { title: 'Update', message: 'New market opening in Bharatpur next week.', tone: 'info' },
  ];

  const transportOptions = [
    { name: 'Local Truck', cost: 'Cost: NPR 15/km', detail: 'Capacity: 2 tons', status: 'Available' },
    { name: 'Co-op Transport', cost: 'Flat Rate: NPR 800', detail: 'Schedule: Tuesday', status: 'Scheduled' },
    { name: 'Cold Chain', cost: 'Cost: NPR 25/km', detail: 'Type: Refrigerated', status: 'Premium' },
  ];

  const priceTrends = [
    { crop: 'Soybean', trend: '↑ 8%' },
    { crop: 'Wheat', trend: '↑ 5%' },
    { crop: 'Maize', trend: '↓ 3%' },
    { crop: 'Rice', trend: '→ Stable' },
  ];

  const topMetrics = [
    {
      label: 'Best Market Price',
      value: `NPR ${bestPriceEntry.price}/kg`,
      description: `${bestPriceEntry.market} leads current outlook`,
      trend: '+4%',
      tone: 'green',
      icon: FiDollarSign,
    },
    {
      label: 'Demand Window',
      value: '3-5 days',
      description: 'Fresh vegetables peak demand',
      trend: 'High',
      tone: 'amber',
      icon: FiClock,
    },
    {
      label: 'Estimated Net Profit',
      value: 'NPR 12,800',
      description: 'After transport and handling',
      trend: '+8%',
      tone: 'blue',
      icon: FiTrendingUp,
    },
    {
      label: 'Average Market Price',
      value: `NPR ${averagePrice}/kg`,
      description: 'Across nearby hubs',
      trend: '+2%',
      tone: 'blue',
      icon: FiPackage,
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Market & Price Prediction</h2>
        <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/85 sm:block">
          Market Overview • Demand & Pricing • Logistics & Transport
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Market Overview</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {topMetrics.map((metric) => (
          <MarketMetricCard
            key={metric.label}
            icon={metric.icon}
            label={metric.label}
            value={metric.value}
            description={metric.description}
            trend={metric.trend}
            tone={metric.tone}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Demand & Pricing</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiDollarSign size={14} aria-hidden="true" /> Predicted Crop Prices
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {priceCards.map((item) => (
                  <PriceCard key={item.market} market={item.market} price={item.price} trend={item.trend} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiActivity size={14} aria-hidden="true" /> Demand Forecast
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {demandInsights.map((item) => (
                  <DemandInsightCard key={item.title} title={item.title} window={item.window} tone={item.tone} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Selling Recommendation</p>

            <div className="rounded-xl border border-emerald-300/35 bg-emerald-500/10 p-4">
              <h3 className="mb-2 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-emerald-100">
                <FiMapPin size={14} aria-hidden="true" /> Best Market Opportunity
              </h3>
              <p className="text-xl font-semibold text-white">Kathmandu</p>
              <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3">
                <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-2.5 text-[14px] text-leaf-100">
                  <p className="text-[14px] text-leaf-200">Distance</p>
                  <p className="mt-1 font-semibold text-white">32 km</p>
                </div>
                <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-2.5 text-[14px] text-leaf-100">
                  <p className="text-[14px] text-leaf-200">Transport Cost</p>
                  <p className="mt-1 font-semibold text-white">NPR 1,200</p>
                </div>
                <div className="rounded-lg border border-emerald-300/30 bg-emerald-500/15 p-2.5 text-[14px] text-emerald-100">
                  <p className="text-[14px]">Estimated Net Profit</p>
                  <p className="mt-1 text-[20px] font-semibold">NPR 12,800</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <div className="space-y-3">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-leaf-300/85">Logistics & Transport</p>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiAlertTriangle size={14} aria-hidden="true" /> Market Alerts
              </h3>
              <div className="space-y-2">
                {marketAlerts.map((alert) => (
                  <MarketAlertCard key={alert.title} title={alert.title} message={alert.message} tone={alert.tone} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiTruck size={14} aria-hidden="true" /> Transport Options
              </h3>
              <div className="space-y-2">
                {transportOptions.map((option) => (
                  <TransportOptionCard key={option.name} option={option} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiCalendar size={14} aria-hidden="true" /> Market Calendar
              </h3>
              <ul className="space-y-2 text-[14px] text-leaf-100">
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">This Week: Kalimati (Daily, 5 AM - 10 AM)</li>
                <li className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 px-2.5 py-2">Weekend: Chitwan Bazaar (Sat and Sun)</li>
                <li className="rounded-lg border border-amber-300/30 bg-amber-500/10 px-2.5 py-2">Special Event: Organic Fair (March 15-17)</li>
              </ul>
            </div>

            <div className="rounded-xl border border-leaf-300/30 bg-[#06213f]/80 p-4">
              <h3 className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.1em] text-leaf-200">
                <FiTrendingUp size={14} aria-hidden="true" /> Price Trends
              </h3>
              <div className="space-y-2">
                {priceTrends.map((item) => (
                  <MarketTrendCard key={item.crop} crop={item.crop} trend={item.trend} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Market;
