import { Clock3, MapPin } from "lucide-react";

export default function RecentTripCard({
  pickup,
  destination,
  fare,
  status,
  time,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <p className="font-semibold text-gray-900">{pickup}</p>
          </div>

          <div className="ml-2 my-2 h-6 border-l-2 border-dashed border-gray-300" />

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-500" />
            <p className="text-gray-700">{destination}</p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {status}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <p className="text-lg font-bold text-gray-900">₹{fare}</p>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock3 className="h-4 w-4" />
          {time}
        </div>
      </div>
    </div>
  );
}
