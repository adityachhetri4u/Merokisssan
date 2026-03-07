import { useState } from 'react';

// Use your images by placing them in src/assets/ and importing, or use these placeholders
const userPhoto =
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=128&h=128&fit=crop&crop=face';
const landPhoto =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=96&fit=crop';

const Profile = () => {
  const [primaryCard, setPrimaryCard] = useState('user'); // 'user' or 'land'

  const userCard = (
    <div className="flex h-full flex-col gap-3 p-3 text-slate-900">
      <div className="flex items-center gap-3">
        <div className="h-14 w-14 overflow-hidden rounded-full border border-emerald-400/60 bg-slate-900/5">
          <img src={userPhoto} alt="User profile" className="h-full w-full object-cover" />
        </div>
        <div className="space-y-0.5 text-xs">
          <p className="text-[13px] font-semibold text-slate-900">Farmer Name</p>
          <p className="text-slate-600">Location: Chitwan, Nepal</p>
          <p className="text-slate-600">Farm Type: Mixed crops</p>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-[11px]">
        <button className="inline-flex flex-1 items-center justify-center rounded-md border border-emerald-500/70 bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-700 transition hover:bg-emerald-500/20">
          Edit profile
        </button>
        <button className="inline-flex items-center justify-center rounded-md border border-rose-500/70 bg-rose-500/5 px-3 py-1 text-[11px] font-medium text-rose-700 transition hover:bg-rose-500/15">
          Logout
        </button>
      </div>
    </div>
  );

  const landCard = (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] text-slate-900">
      <div className="relative h-24 w-full overflow-hidden">
        <img src={landPhoto} alt="Farm land" className="h-full w-full object-cover" />
        <span className="absolute left-2 top-2 rounded-full bg-emerald-600/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-50">
          Land Healthy
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 text-[11px]">
        <p className="text-[12px] font-semibold text-slate-900">Farm Block A</p>
        <p className="text-slate-600">
          Current crop: Soybean • Area: 2.5 ha • Irrigation: Drip • Stage: Vegetative growth.
        </p>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">Soil moisture</p>
            <div className="h-1.5 overflow-hidden rounded bg-slate-200">
              <div className="h-1.5 w-[62%] rounded bg-emerald-500" />
            </div>
            <p className="text-[10px] text-slate-600">62% • Optimal</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">Health index</p>
            <div className="h-1.5 overflow-hidden rounded bg-slate-200">
              <div className="h-1.5 w-[85%] rounded bg-cyan-500" />
            </div>
            <p className="text-[10px] text-slate-600">85% • Low pest risk</p>
          </div>
        </div>
      </div>
    </div>
  );

  const isUserOnLeft = primaryCard === 'user';
  const leftCard = isUserOnLeft ? userCard : landCard;
  const rightCard = isUserOnLeft ? landCard : userCard;

  return (
    <section className="space-y-5">
      <h2 className="page-title">Farmer Profile</h2>
      <p className="text-[11px] text-leaf-200">
        Manage your profile, land information, and account settings from this workspace.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          role="button"
          tabIndex={0}
          className="holo-card cursor-pointer transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          onClick={() => setPrimaryCard(isUserOnLeft ? 'user' : 'land')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setPrimaryCard(isUserOnLeft ? 'user' : 'land');
            }
          }}
        >
          {leftCard}
        </div>
        <div
          role="button"
          tabIndex={0}
          className="holo-card cursor-pointer transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          onClick={() => setPrimaryCard(isUserOnLeft ? 'land' : 'user')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setPrimaryCard(isUserOnLeft ? 'land' : 'user');
            }
          }}
        >
          {rightCard}
        </div>
      </div>
    </section>
  );
};

export default Profile;

