import { cn } from "@/lib/cn";

export default function CardWrapper({ children, className, hover = true }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200",
        hover && "hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
