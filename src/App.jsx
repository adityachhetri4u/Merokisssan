import { useState, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import AIChatWidget from './components/AIChatWidget/AIChatWidget';
import FarmSettingsPanel from './components/FarmSettings/FarmSettingsPanel';
import { getFarmSettings, setFarmSettings } from './services/aiAdvisory';
import { FiSettings } from 'react-icons/fi';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Climate from './pages/Climate/Climate';
import Profile from './pages/Profile/Profile';
import Irrigation from './pages/Irrigation/Irrigation';
import Market from './pages/Market/Market';
import Storage from './pages/Storage/Storage';
import Finance from './pages/Finance/Finance';

const AppLayout = ({ children }) => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [farmCtx, setFarmCtx] = useState(() => {
    const saved = localStorage.getItem('merokissan_farm_settings');
    if (saved) { try { const s = JSON.parse(saved); setFarmSettings(s); return s; } catch {} }
    return getFarmSettings();
  });

  return (
    <div className="holo-shell min-h-screen">
      <Navbar />
      <main className="mx-auto w-full max-w-[1600px] px-4 pb-6 pt-4 md:px-6 md:pt-5 lg:px-8">{children}</main>

      {/* Farm settings gear button */}
      <button
        onClick={() => setSettingsOpen(true)}
        className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-leaf-400/40 bg-[#0a2540] shadow-lg transition hover:scale-110 hover:border-leaf-300/60"
        aria-label="Farm Settings"
        title="Farm Settings"
      >
        <FiSettings size={20} className="text-leaf-200" />
      </button>

      <FarmSettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSave={(s) => setFarmCtx(s)}
      />

      <AIChatWidget farmContext={{ location: farmCtx.location || 'Chitwan, Nepal', crops: farmCtx.crop || 'Mixed', season: 'Current' }} />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#0a2540',
            color: '#e0f7fa',
            border: '1px solid rgba(102, 247, 188, 0.3)',
            fontSize: '13px',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/climate" element={<AppLayout><Climate /></AppLayout>} />
        <Route path="/irrigation" element={<AppLayout><Irrigation /></AppLayout>} />
        <Route path="/market" element={<AppLayout><Market /></AppLayout>} />
        <Route path="/storage" element={<AppLayout><Storage /></AppLayout>} />
        <Route path="/finance" element={<AppLayout><Finance /></AppLayout>} />
        <Route path="/profile" element={<AppLayout><Profile /></AppLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
