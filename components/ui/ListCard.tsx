import { SearchInput } from "./SearchInput";

export function ListCard({
  icon,
  title,
  subtitle,
  filter,
  filterPlaceholder,
  onFilterChange,
  children,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  subtitle: string;
  filter?: string;
  filterPlaceholder?: string;
  onFilterChange?: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm">
      <div className="px-[18px] pt-[18px] pb-[14px] flex items-center gap-2.5 border-b border-slate-100">
        <div>
          <div className="text-[15px] font-bold text-slate-900 flex items-center gap-[9px]">
            {icon}
            {title}
          </div>
          <div className="text-[12.5px] text-slate-500 mt-[2px]">{subtitle}</div>
        </div>
        {onFilterChange && (
          <div className="ml-auto relative max-w-[220px]">
            <SearchInput
              value={filter ?? ""}
              onChange={onFilterChange}
              placeholder={filterPlaceholder}
            />
          </div>
        )}
      </div>
      <div>{children}</div>
    </div>
  );
}
