import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Climate from './pages/Climate/Climate';
import Profile from './pages/Profile/Profile';
import Irrigation from './pages/Irrigation/Irrigation';
import Market from './pages/Market/Market';
import Storage from './pages/Storage/Storage';
import Finance from './pages/Finance/Finance';

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/climate', label: 'Climate Intelligence' },
  { path: '/irrigation', label: 'Irrigation & Water' },
  { path: '/market', label: 'Market & Price' },
  { path: '/storage', label: 'Storage & Post-Harvest' },
  { path: '/finance', label: 'Finance & Risk' },
];

const AppLayout = ({ children }) => {
  return (
    <div className="holo-shell min-h-screen">
      <Navbar items={navItems} />
      <main className="mx-auto w-full max-w-[1600px] px-4 pb-6 pt-4 md:px-6 md:pt-5 lg:px-8">{children}</main>
    </div>
  );
};

function App() {
  return (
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
  );
}

export default App;
