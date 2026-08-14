import { ArrowUpRight } from "lucide-react";
import CardWrapper from "./CardWrapper";

export default function StatsCard({ title, value, subtitle, icon: Icon }) {
  return (
    <CardWrapper className="h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h3 className="mt-3 text-3xl font-bold text-slate-900">{value}</h3>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>

        {Icon && (
          <div className="rounded-2xl bg-emerald-50 p-3">
            <Icon className="h-6 w-6 text-emerald-600" />
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-emerald-600">
        <ArrowUpRight className="h-4 w-4" />
        Live data
      </div>
    </CardWrapper>
  );
}
