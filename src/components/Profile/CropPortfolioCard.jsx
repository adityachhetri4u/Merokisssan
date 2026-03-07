const CropPortfolioCard = ({ crops }) => {
  return (
    <article className="holo-card h-full p-4">
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-leaf-300">Crop Portfolio</h3>
      <div className="mt-4 space-y-3">
        {crops.map((crop) => (
          <div key={crop.name} className="rounded-md border border-leaf-300/35 bg-[#052442]/85 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[14px] font-semibold text-white">{crop.name}</p>
              <p className="text-[15px] text-leaf-100">{crop.area}</p>
            </div>
            <p className="mt-1 text-[14px] text-leaf-100/90">Stage: {crop.stage}</p>
            <p className="text-[14px] text-leaf-100/90">Health: {crop.health}</p>
          </div>
        ))}
      </div>
    </article>
  );
};

export default CropPortfolioCard;
