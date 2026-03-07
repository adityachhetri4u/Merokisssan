const LandProfileCard = ({ land }) => {
  return (
    <article className="holo-card h-full p-5">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Land Profile Overview</h3>

      <div className="mt-4 flex flex-col gap-4 md:flex-row">
        <div className="h-48 w-full overflow-hidden rounded-xl border border-[#86ffd0]/75 bg-[#06304e] shadow-[0_0_14px_rgba(102,247,188,0.24)] md:w-60 md:min-h-[260px] md:self-stretch">
          <img src={land.photo} alt="Land profile" className="h-full w-full object-cover" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5 text-[14px] leading-relaxed text-leaf-100">
          <p className="text-[20px] font-semibold text-white">{land.blockName}</p>
          <p>Total Area: {land.totalArea}</p>
          <p>Soil Condition: {land.soilCondition}</p>
          <p>Irrigation Coverage: {land.irrigationCoverage}</p>
          <p>Primary Water Source: {land.primaryWaterSource}</p>
          <p>Current Cropping Stage: {land.currentStage}</p>
          <p>NDVI Health Index: {land.healthIndex}</p>
          <p>Pest Pressure: {land.pestPressure}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 text-[14px] sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Moisture</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{land.moisture}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Drainage</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{land.drainage}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Slope</p>
          <p className="mt-1 text-[15px] font-semibold text-white">{land.slope}</p>
        </div>
        <div className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
          <p className="uppercase tracking-[0.1em] text-leaf-200">Last Survey</p>
          <p className="mt-1 text-[15px] font-semibold text-[#9fffd5]">{land.lastSurvey}</p>
        </div>
      </div>
    </article>
  );
};

export default LandProfileCard;
