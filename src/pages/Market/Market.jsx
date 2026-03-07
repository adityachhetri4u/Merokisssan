import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { marketData } from '../../data/mockData';

const Market = () => {
  const maxPrice = Math.max(...marketData.predictedPrices.map((item) => item.price));

  return (
    <section className="space-y-4">
      <h2 className="page-title">Market & Price Prediction</h2>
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

        <DashboardCard title="Demand Forecast" value={marketData.demandForecast} delay={0.12} />
        <DashboardCard title="Best Market Recommendation" value={marketData.bestMarket} delay={0.16} />
      </div>
    </section>
  );
};

export default Market;
