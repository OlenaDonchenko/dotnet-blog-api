import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
}: StatCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-[15px] border border-line bg-paper p-5">

      <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-pale text-violet">
        <Icon size={22} strokeWidth={1.8} />
      </div>

      <p className="text-[32px] font-bold text-violet">
        {value}
      </p>

      <h3 className="text-sm font-medium text-muted">
        {title}
      </h3>

    </article>
  );
}