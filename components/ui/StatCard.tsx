export function StatCard({
  icon,
  num,
  label,
  delta,
  deltaUp,
  iconBg,
  iconColor,
}: {
  icon: React.ReactNode;
  num: string;
  label: string;
  delta?: string;
  deltaUp?: boolean;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <div className="p-[18px] rounded-[14px] bg-white border border-slate-200 shadow-sm relative overflow-hidden">
      {delta && (
        <span
          className={`absolute top-[18px] right-[18px] text-[11.5px] font-bold px-2 py-[2px] rounded-[7px] ${
            deltaUp ? "bg-emerald-soft text-emerald-600" : "bg-rose-soft text-rose-600"
          }`}
        >
          {delta}
        </span>
      )}
      <div
        className={`w-[38px] h-[38px] rounded-[10px] grid place-items-center mb-3 ${iconBg}`}
        style={{ color: iconColor }}
      >
        {icon}
      </div>
      <div className="text-[26px] font-extrabold text-slate-900 tracking-[-0.5px]">{num}</div>
      <div className="text-[12.5px] text-slate-500 mt-[1px]">{label}</div>
    </div>
  );
}
