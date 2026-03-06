import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { marketData } from '../../data/mockData';

const Market = () => {
  const maxPrice = Math.max(...marketData.predictedPrices.map((item) => item.price));

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-leaf-900">Market & Price Prediction</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Predicted Crop Prices">
          <div className="space-y-2">
            {marketData.predictedPrices.map((item) => (
              <div key={item.market}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{item.market}</span>
                  <span>NPR {item.price}/kg</span>
                </div>
                <div className="h-2 rounded bg-earth-200">
                  <div
                    className="h-2 rounded bg-earth-700"
                    style={{ width: `${(item.price / maxPrice) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Nearby Market Prices">
          <ul className="space-y-2 text-sm text-slate-700">
            {marketData.nearbyPrices.map((item) => (
              <li key={item.market} className="flex justify-between rounded bg-leaf-50 px-3 py-2">
                <span>{item.market}</span>
                <span className="font-medium">{item.price}</span>
              </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Demand Forecast" value={marketData.demandForecast} />
        <DashboardCard title="Best Market Recommendation" value={marketData.bestMarket} />
      </div>
    </section>
  );
};

export default Market;
