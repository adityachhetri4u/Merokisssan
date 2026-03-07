import { useState } from 'react';
import {
  FiActivity,
  FiBarChart2,
  FiDollarSign,
  FiDroplet,
  FiLayers,
  FiLogOut,
  FiPieChart,
  FiTruck,
  FiTrendingUp,
  FiTool,
  FiDatabase,
  FiDisc,
} from 'react-icons/fi';
import ActivityTimeline from '../../components/Profile/ActivityTimeline';
import CropPortfolioCard from '../../components/Profile/CropPortfolioCard';
import EquipmentCard from '../../components/Profile/EquipmentCard';
import FarmerProfileCard from '../../components/Profile/FarmerProfileCard';
import FarmStatCard from '../../components/Profile/FarmStatCard';
import LandProfileCard from '../../components/Profile/LandProfileCard';
import SupportContactsCard from '../../components/Profile/SupportContactsCard';
import { farmerProfileData } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const statIconMap = {
  land: FiLayers,
  fields: FiActivity,
  yield: FiBarChart2,
  water: FiDroplet,
  revenue: FiDollarSign,
  cost: FiPieChart,
  profit: FiTrendingUp,
};

const equipmentIconMap = {
  tractor: FiTruck,
  drip: FiDroplet,
  pump: FiTool,
  storage: FiDatabase,
};

const activityLevelClassMap = {
  good: 'bg-emerald-300',
  warn: 'bg-amber-300',
  info: 'bg-sky-300',
};

const Profile = () => {
  const [activeTopCard, setActiveTopCard] = useState('farmer');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/');
  };

  const activityItems = farmerProfileData.activities.map((item) => ({
    ...item,
    levelClass: activityLevelClassMap[item.level] || activityLevelClassMap.info,
  }));

  const isFarmerFront = activeTopCard === 'farmer';
  const handleTopSwap = () => {
    setActiveTopCard((prev) => (prev === 'farmer' ? 'land' : 'farmer'));
  };

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="page-title">Farmer Profile Dashboard</h2>
        <div className="flex items-center gap-3">
          <p className="hidden text-[14px] uppercase tracking-[0.12em] text-leaf-300/85 sm:block">
            Operations • Analytics • Resources
          </p>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-[12px] font-medium text-rose-300 transition hover:bg-rose-500/20"
          >
            <FiLogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-9">
          <div className="profile-swap-shell relative h-[480px] md:h-[560px]">
            <div
              role="button"
              tabIndex={0}
              className={`profile-swap-card absolute inset-0 cursor-pointer ${isFarmerFront ? 'profile-swap-front' : 'profile-swap-back'}`}
              onClick={handleTopSwap}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTopSwap();
                }
              }}
              aria-label="Show farmer profile overview"
            >
              <FarmerProfileCard profile={farmerProfileData.overview} />
            </div>

            <div
              role="button"
              tabIndex={0}
              className={`profile-swap-card absolute inset-0 cursor-pointer ${isFarmerFront ? 'profile-swap-back' : 'profile-swap-front'}`}
              onClick={handleTopSwap}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTopSwap();
                }
              }}
              aria-label="Show land profile overview"
            >
              <LandProfileCard land={farmerProfileData.landProfile} />
            </div>
          </div>
        </div>
        <div className="xl:col-span-3">
          <SupportContactsCard contacts={farmerProfileData.supportContacts} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {farmerProfileData.statCards.map((stat) => (
          <FarmStatCard
            key={stat.label}
            icon={statIconMap[stat.icon]}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            tone={stat.tone}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <CropPortfolioCard crops={farmerProfileData.crops} />
        </div>
        <div className="xl:col-span-5">
          <ActivityTimeline items={activityItems} />
        </div>
        <div className="xl:col-span-3">
          <article className="holo-card h-full p-4">
            <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Equipment and Resources</h3>
            <div className="mt-3 space-y-2.5">
              {farmerProfileData.equipment.map((equipment) => (
                <EquipmentCard
                  key={equipment.name}
                  icon={equipmentIconMap[equipment.icon] || FiDisc}
                  name={equipment.name}
                  status={equipment.status}
                  usage={equipment.usage}
                />
              ))}
            </div>
          </article>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Financial and Market Overview</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {farmerProfileData.financials.map((item) => (
            <FarmStatCard
              key={item.label}
              icon={statIconMap[item.icon]}
              label={item.label}
              value={item.value}
              trend={item.trend}
              tone={item.tone}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;

