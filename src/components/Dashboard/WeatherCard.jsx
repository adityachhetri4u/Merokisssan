import { FiCloud, FiDroplet, FiWind } from 'react-icons/fi';
import DashboardSection from './DashboardSection';

const WeatherCard = ({ weather }) => {
  const items = [
    { label: 'Temperature', value: weather.temp, icon: FiCloud },
    { label: 'Humidity', value: weather.humidity, icon: FiDroplet },
    { label: 'Rain Chance', value: weather.rainChance, icon: FiCloud },
    { label: 'Wind', value: weather.wind, icon: FiWind },
  ];

  return (
    <DashboardSection icon={FiCloud} title="Weather" subtitle={weather.condition}>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg border border-leaf-300/25 bg-[#073055]/70 p-2.5">
            <p className="inline-flex items-center gap-1 text-[14px] uppercase tracking-[0.08em] text-leaf-200">
              <item.icon size={12} aria-hidden="true" />
              {item.label}
            </p>
            <p className="mt-1 text-[14px] font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[14px] text-leaf-100/90">Rainfall: {weather.rainfall}</p>
    </DashboardSection>
  );
};

export default WeatherCard;
