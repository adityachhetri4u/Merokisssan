import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { marketData } from '../../data/mockData';

const Market = () => {
  const maxPrice = Math.max(...marketData.predictedPrices.map((item) => item.price));

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Market & Price Prediction</h2>
        <p className="hidden text-[11px] uppercase tracking-[0.12em] text-leaf-300/80 sm:block">
          Prices • Demand • Transport
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Main content */}
        <div className="space-y-4 xl:col-span-7">
          <div className="grid gap-4 lg:grid-cols-2">
            <DashboardCard title="Predicted Crop Prices" delay={0.04}>
              <div className="space-y-2">
                {marketData.predictedPrices.map((item) => (
                  <div key={item.market}>
                    <div className="mb-1 flex justify-between text-sm text-leaf-100">
                      <span>{item.market}</span>
                      <span>NPR {item.price}/kg</span>
                    </div>
                    <div className="h-2 rounded bg-earth-200/20">
                      <div
                        className="h-2 rounded bg-earth-700"
                        style={{ width: `${(item.price / maxPrice) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Nearby Market Prices" delay={0.08}>
              <ul className="space-y-2 text-sm text-leaf-100">
                {marketData.nearbyPrices.map((item) => (
                  <li key={item.market} className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 px-3 py-2">
                    <span>{item.market}</span>
                    <span className="font-medium">{item.price}</span>
                  </li>
                ))}
              </ul>
            </DashboardCard>
          </div>

          <DashboardCard title="Demand Forecast" delay={0.12}>
            <div className="space-y-3">
              <p className="text-leaf-100">{marketData.demandForecast}</p>
              <div className="rounded border border-earth-500/40 bg-earth-900/40 p-3">
                <p className="text-xs text-leaf-200">Peak demand expected for:</p>
                <ul className="mt-2 space-y-1 text-sm text-leaf-100">
                  <li>• Fresh vegetables: Next 3-5 days</li>
                  <li>• Grains: 7-10 days</li>
                  <li>• Fruits: Immediate to 2 days</li>
                </ul>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Best Market Recommendation" delay={0.16}>
            <div className="space-y-3">
              <p className="text-lg font-medium text-earth-300">{marketData.bestMarket}</p>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                  <span className="text-leaf-200">Distance</span>
                  <span className="text-leaf-50">32 km</span>
                </div>
                <div className="flex justify-between rounded border border-leaf-500/30 bg-leaf-900/40 p-2">
                  <span className="text-leaf-200">Est. Transport Cost</span>
                  <span className="text-leaf-50">NPR 1,200</span>
                </div>
                <div className="flex justify-between rounded border border-earth-500/40 bg-earth-900/40 p-2">
                  <span className="text-leaf-200">Net Profit (est.)</span>
                  <span className="font-medium text-earth-300">NPR 12,800</span>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 xl:col-span-5">
          <DashboardCard title="Market Alerts" delay={0.20}>
            <ul className="space-y-2 text-[11px] text-leaf-100">
              <li className="rounded border border-yellow-500/40 bg-yellow-900/30 px-2.5 py-2">
                <span className="font-semibold text-yellow-300">Price Drop:</span> Tomato prices down 12% in Pokhara market
              </li>
              <li className="rounded border border-earth-500/40 bg-earth-900/35 px-2.5 py-2">
                <span className="font-semibold text-earth-300">Opportunity:</span> High demand for organic produce in Kathmandu
              </li>
              <li className="rounded border border-leaf-500/30 bg-leaf-900/35 px-2.5 py-2">
                <span className="font-semibold text-leaf-300">Update:</span> New market opening in Bharatpur next week
              </li>
            </ul>
          </DashboardCard>

          <DashboardCard title="Transport Options" delay={0.24}>
            <div className="space-y-2 text-sm">
              <div className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-leaf-50">Local Truck Service</span>
                  <span className="text-xs text-earth-300">Available</span>
                </div>
                <p className="mt-1 text-xs text-leaf-200">NPR 15/km • 2-ton capacity</p>
              </div>
              <div className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-leaf-50">Co-op Transport</span>
                  <span className="text-xs text-earth-300">Scheduled</span>
                </div>
                <p className="mt-1 text-xs text-leaf-200">NPR 800 flat rate • Every Tuesday</p>
              </div>
              <div className="rounded border border-leaf-500/30 bg-leaf-900/40 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-leaf-50">Cold Chain</span>
                  <span className="text-xs text-yellow-300">Premium</span>
                </div>
                <p className="mt-1 text-xs text-leaf-200">NPR 25/km • Refrigerated</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Market Calendar" delay={0.28}>
            <div className="space-y-2 text-xs text-leaf-100">
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">This Week</p>
                <p className="mt-1 text-leaf-200">Kalimati - Daily (5 AM - 10 AM)</p>
              </div>
              <div className="rounded bg-leaf-900/40 p-2">
                <p className="font-medium text-leaf-50">Weekend Market</p>
                <p className="mt-1 text-leaf-200">Chitwan Bazaar - Sat & Sun</p>
              </div>
              <div className="rounded bg-earth-900/40 p-2">
                <p className="font-medium text-earth-300">Special Event</p>
                <p className="mt-1 text-leaf-200">Organic Fair - March 15-17</p>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Price Trends (7 Days)" delay={0.32}>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-leaf-200">Soybean</span>
                <span className="font-medium text-earth-300">↑ 8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-leaf-200">Wheat</span>
                <span className="font-medium text-earth-300">↑ 5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-leaf-200">Maize</span>
                <span className="font-medium text-red-300">↓ 3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-leaf-200">Rice</span>
                <span className="font-medium text-leaf-300">→ Stable</span>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
};

export default Market;
