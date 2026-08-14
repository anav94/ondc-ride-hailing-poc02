import { CalendarDays, Car, ChevronRight, MapPin } from "lucide-react";

export default function RecentRideCard({
  pickup,
  destination,
  fare,
  status = "Completed",
  date,
  rideType = "Economy",
}) {
  return (
    <div className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top */}
      <div className="flex items-start justify-between">
        <div className="flex flex-1 gap-4">
          {/* Route */}
          <div className="flex flex-col items-center pt-1">
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500">
              <div className="h-2 w-2 rounded-full bg-white" />
            </div>

            <div className="my-2 h-10 border-l-2 border-dashed border-slate-300" />

            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500">
              <div className="h-2 w-2 rounded-full bg-white" />
            </div>
          </div>

          {/* Locations */}
          <div className="flex-1">
            <div>
              <p className="text-sm font-medium text-slate-900">{pickup}</p>
            </div>

            <div className="mt-7">
              <p className="text-sm font-medium text-slate-900">
                {destination}
              </p>
            </div>
          </div>
        </div>

        {/* Fare */}
        <div className="text-right">
          <p className="text-3xl font-bold text-slate-900">{fare}</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            {date}
          </div>

          <div className="flex items-center gap-2">
            <Car size={16} />
            {rideType}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {status}
          </span>

          <ChevronRight className="text-slate-400 transition group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
}
