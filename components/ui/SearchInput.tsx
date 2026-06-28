import { IconSearch } from "../icons";

export function SearchInput({
  value,
  onChange,
  placeholder = "Filter…",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <>
      <IconSearch className="absolute left-[13px] top-[10px] w-[18px] h-[18px] text-slate-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-[10px] border border-slate-200 bg-white pl-10 pr-3 text-[12.5px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]"
      />
    </>
  );
}
