import { IconInfo } from "../icons";

export function InfoNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-[30px] px-[18px] py-4 bg-indigo-soft border border-[#C7D2FE] rounded-[12px] text-[12.5px] text-[#3730A3] flex gap-[11px] items-start">
      <IconInfo className="w-[18px] h-[18px] flex-none mt-[1px]" />
      <div>{children}</div>
    </div>
  );
}
