const COLORS: Record<string, string> = {
  PDF: "bg-[#DC2626]",
  DOC: "bg-[#2563EB]",
  XLS: "bg-[#16A34A]",
  IMG: "bg-[#9333EA]",
  PPT: "bg-[#EA580C]",
  DWG: "bg-[#0D9488]",
};

export function FileIcon({
  type,
  size = "lg",
}: {
  type: string;
  size?: "sm" | "lg";
}) {
  const dims =
    size === "lg"
      ? "w-[38px] h-[38px] rounded-[9px] text-[10px] tracking-[0.3px]"
      : "w-[26px] h-[26px] rounded-[7px] text-[8px] tracking-[0.2px]";
  return (
    <span
      className={`${dims} grid place-items-center flex-none font-extrabold text-white ${COLORS[type] ?? "bg-slate-500"}`}
    >
      {type}
    </span>
  );
}
