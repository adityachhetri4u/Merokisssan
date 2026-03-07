import { useState, useEffect } from 'react';
import { FiSettings, FiX, FiSave, FiMapPin } from 'react-icons/fi';
import { setFarmSettings, getFarmSettings } from '../../services/aiAdvisory';

const CROP_OPTIONS = [
  'Mixed crops', 'Rice (Paddy)', 'Wheat', 'Maize', 'Soybean', 'Vegetables',
  'Lentils', 'Mustard', 'Sugarcane', 'Tea', 'Cardamom', 'Fruits',
];

const LOCATION_PRESETS = [
  { label: 'Chitwan, Nepal', lat: 27.68, lon: 84.43 },
  { label: 'Kathmandu Valley', lat: 27.71, lon: 85.32 },
  { label: 'Pokhara, Kaski', lat: 28.21, lon: 83.99 },
  { label: 'Bharatpur, Chitwan', lat: 27.68, lon: 84.43 },
  { label: 'Biratnagar, Morang', lat: 26.45, lon: 87.28 },
  { label: 'Janakpur, Dhanusha', lat: 26.73, lon: 85.93 },
  { label: 'Butwal, Rupandehi', lat: 27.70, lon: 83.45 },
  { label: 'Dhangadhi, Kailali', lat: 28.70, lon: 80.60 },
];

const FarmSettingsPanel = ({ isOpen, onClose, onSave }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('merokissan_farm_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return {
      location: 'Chitwan, Nepal',
      lat: 27.68,
      lon: 84.43,
      crop: 'Mixed crops',
      landSize: '2.5',
      soilType: 'Loamy',
      irrigationType: 'Drip',
      customLat: '',
      customLon: '',
    };
  });

  // Sync on mount
  useEffect(() => {
    setFarmSettings(settings);
  }, []);

  const handleLocationSelect = (preset) => {
    setSettings(prev => ({
      ...prev,
      location: preset.label,
      lat: preset.lat,
      lon: preset.lon,
    }));
  };

  const handleSave = () => {
    const lat = settings.customLat ? parseFloat(settings.customLat) : settings.lat;
    const lon = settings.customLon ? parseFloat(settings.customLon) : settings.lon;
    const finalSettings = { ...settings, lat, lon };

    localStorage.setItem('merokissan_farm_settings', JSON.stringify(finalSettings));
    setFarmSettings(finalSettings);
    onSave?.(finalSettings);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-leaf-500/40 bg-[#061e35] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-leaf-500/30 bg-[#0a2540] px-5 py-3">
          <div className="flex items-center gap-2">
            <FiSettings className="text-[#66f7bc]" size={18} />
            <h2 className="text-sm font-semibold text-leaf-100">Farm Settings</h2>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-leaf-300 hover:bg-leaf-900/50 hover:text-leaf-100">
            <FiX size={16} />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto px-5 py-4">
          <p className="mb-4 text-xs text-leaf-300">
            Configure your farm details to get personalized weather, irrigation, pest, and market recommendations.
          </p>

          {/* Location */}
          <div className="mb-4">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-300">
              <FiMapPin className="mr-1 inline" size={12} />
              Farm Location
            </label>
            <div className="mb-2 grid grid-cols-2 gap-1.5">
              {LOCATION_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => handleLocationSelect(preset)}
                  className={`rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${
                    settings.location === preset.label
                      ? 'border-[#66f7bc]/50 bg-[#66f7bc]/10 text-[#66f7bc]'
                      : 'border-leaf-500/25 bg-leaf-900/20 text-leaf-200 hover:border-leaf-400/40'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[10px] text-leaf-400">Custom Latitude</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder={String(settings.lat)}
                  value={settings.customLat}
                  onChange={(e) => setSettings(prev => ({ ...prev, customLat: e.target.value }))}
                  className="w-full rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-2.5 py-1.5 text-xs text-leaf-100 outline-none focus:border-leaf-400/50"
                />
              </div>
              <div>
                <label className="mb-1 block text-[10px] text-leaf-400">Custom Longitude</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder={String(settings.lon)}
                  value={settings.customLon}
                  onChange={(e) => setSettings(prev => ({ ...prev, customLon: e.target.value }))}
                  className="w-full rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-2.5 py-1.5 text-xs text-leaf-100 outline-none focus:border-leaf-400/50"
                />
              </div>
            </div>
          </div>

          {/* Crop type */}
          <div className="mb-4">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-300">
              Primary Crop
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CROP_OPTIONS.map((crop) => (
                <button
                  key={crop}
                  onClick={() => setSettings(prev => ({ ...prev, crop }))}
                  className={`rounded-full border px-3 py-1 text-[11px] transition ${
                    settings.crop === crop
                      ? 'border-[#66f7bc]/50 bg-[#66f7bc]/10 text-[#66f7bc]'
                      : 'border-leaf-500/25 bg-leaf-900/20 text-leaf-200 hover:border-leaf-400/40'
                  }`}
                >
                  {crop}
                </button>
              ))}
            </div>
          </div>

          {/* Land size */}
          <div className="mb-4">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-300">
              Land Size (hectares)
            </label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={settings.landSize}
              onChange={(e) => setSettings(prev => ({ ...prev, landSize: e.target.value }))}
              className="w-full rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-3 py-2 text-xs text-leaf-100 outline-none focus:border-leaf-400/50"
            />
          </div>

          {/* Soil & irrigation */}
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-300">
                Soil Type
              </label>
              <select
                value={settings.soilType}
                onChange={(e) => setSettings(prev => ({ ...prev, soilType: e.target.value }))}
                className="w-full rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-3 py-2 text-xs text-leaf-100 outline-none focus:border-leaf-400/50"
              >
                <option value="Loamy">Loamy</option>
                <option value="Clay">Clay</option>
                <option value="Sandy">Sandy</option>
                <option value="Silt">Silt</option>
                <option value="Red Soil">Red Soil</option>
                <option value="Black Soil">Black Soil</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-300">
                Irrigation Type
              </label>
              <select
                value={settings.irrigationType}
                onChange={(e) => setSettings(prev => ({ ...prev, irrigationType: e.target.value }))}
                className="w-full rounded-lg border border-leaf-500/30 bg-leaf-900/25 px-3 py-2 text-xs text-leaf-100 outline-none focus:border-leaf-400/50"
              >
                <option value="Drip">Drip</option>
                <option value="Sprinkler">Sprinkler</option>
                <option value="Flood">Flood / Surface</option>
                <option value="Furrow">Furrow</option>
                <option value="Canal">Canal</option>
                <option value="Rain-fed">Rain-fed only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-leaf-500/30 bg-[#0a2540] px-5 py-3">
          <p className="text-[10px] text-leaf-400">
            Settings are saved locally and personalize all AI predictions
          </p>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-lg bg-[#66f7bc]/15 px-4 py-2 text-xs font-medium text-[#66f7bc] transition hover:bg-[#66f7bc]/25"
          >
            <FiSave size={13} /> Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmSettingsPanel;
