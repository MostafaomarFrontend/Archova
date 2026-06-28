export const PHASE_STYLES: Record<string, string> = {
  Analysis: "bg-sky-soft text-sky-600",
  Design: "bg-violet-soft text-violet-600",
  Dev: "bg-indigo-soft text-indigo-600",
  Development: "bg-indigo-soft text-indigo-600",
  Testing: "bg-amber-soft text-amber-600",
  Deploy: "bg-emerald-soft text-emerald-600",
  Deployment: "bg-emerald-soft text-emerald-600",
  Requirements: "bg-sky-soft text-sky-600",
  Initiation: "bg-indigo-soft text-indigo-600",
};

export function PhaseTag({
  phase,
  cls,
  fallback = "bg-slate-200 text-slate-700",
}: {
  phase: string;
  cls?: string;
  fallback?: string;
}) {
  const style = cls ?? PHASE_STYLES[phase] ?? fallback;
  return (
    <span className={`text-[11px] font-bold px-[9px] py-[3px] rounded-[7px] whitespace-nowrap ${style}`}>
      {phase}
    </span>
  );
}
