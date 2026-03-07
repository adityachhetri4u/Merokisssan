const FarmerProfileCard = ({ profile }) => {
  return (
    <article className="holo-card h-full p-5">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Profile Overview</h3>

      <div className="mt-4 flex flex-col gap-4 md:flex-row">
        <div className="h-48 w-full overflow-hidden rounded-xl border border-[#86ffd0]/75 bg-[#06304e] shadow-[0_0_14px_rgba(102,247,188,0.24)] md:w-52 md:min-h-[260px] md:self-stretch">
          <img src={profile.photo} alt={`${profile.name} profile`} className="h-full w-full object-cover" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5 text-[14px] leading-relaxed text-leaf-100">
          <p className="text-[20px] font-semibold text-white">{profile.name}</p>
          <p>{profile.location}</p>
          <p>Farm Type: {profile.farmType}</p>
          <p>Years of Experience: {profile.experienceYears}</p>
          <p>Soil Type: {profile.soilType}</p>
          <p>Irrigation System: {profile.irrigationSystem}</p>
          <p>Certification: {profile.certificationStatus}</p>
          <p>Cooperative: {profile.cooperativeMembership}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 text-[14px] sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Farm Size</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{profile.farmSize}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Crop Types</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{profile.cropTypes}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Certification</p>
          <p className="mt-1 text-[15px] font-semibold text-[#9fffd5]">{profile.certificationStatus}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Member Since</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{profile.memberSince}</p>
        </div>
      </div>
    </article>
  );
};

export default FarmerProfileCard;
