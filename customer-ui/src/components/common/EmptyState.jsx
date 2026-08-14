import { cn } from "@/lib/cn";

const variants = {
  searching: "bg-amber-100 text-amber-700",

  assigned: "bg-blue-100 text-blue-700",

  confirmed: "bg-emerald-100 text-emerald-700",

  ongoing: "bg-violet-100 text-violet-700",

  completed: "bg-emerald-100 text-emerald-700",

  cancelled: "bg-red-100 text-red-700",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize",
        variants[status] ?? "bg-slate-100 text-slate-700",
      )}
    >
      {status}
    </span>
  );
}
