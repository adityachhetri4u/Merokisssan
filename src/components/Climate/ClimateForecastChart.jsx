import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const ClimateForecastChart = ({ data }) => {
  if (!data || !data.length) return null;

  return (
    <div className="holo-card h-[260px]">
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-300">
        Seasonal Climate Forecast
      </h3>
      <p className="mt-1 text-[11px] text-leaf-200">
        Monthly outlook for rainfall (mm) and temperature (°C)
      </p>
      <div className="mt-3 h-[190px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="rainfallGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="temperatureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" horizontal vertical={false} />
            <XAxis dataKey="month" stroke="#64748b" tickLine={false} tick={{ fontSize: 10 }} />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#38bdf8"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#f97316"
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                borderRadius: 8,
                border: '1px solid rgba(148, 163, 184, 0.45)',
                fontSize: 11,
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 4 }}
              iconType="circle"
              formatter={(value) => <span className="text-[11px] text-slate-300">{value}</span>}
            />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="rainfall"
              name="Rainfall (mm)"
              stroke="#38bdf8"
              fillOpacity={1}
              fill="url(#rainfallGradient)"
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="temperature"
              name="Temperature (°C)"
              stroke="#f97316"
              fillOpacity={1}
              fill="url(#temperatureGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ClimateForecastChart;

