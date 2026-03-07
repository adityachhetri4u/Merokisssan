const IrrigationScheduleCard = ({ schedule }) => {
  return (
    <div className="rounded-lg border border-leaf-300/30 bg-[#06213f]/75 p-3">
      <p className="text-[15px] font-semibold text-white">{schedule.zone}</p>
      <div className="mt-2 flex items-center justify-between gap-2 text-[14px] text-leaf-100">
        <span>{schedule.nextIrrigation}</span>
        <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-sky-100">{schedule.duration}</span>
      </div>
    </div>
  );
};

export default IrrigationScheduleCard;
