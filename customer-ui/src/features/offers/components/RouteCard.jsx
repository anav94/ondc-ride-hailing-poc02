import { MapPin, Navigation, Clock3, Route, ArrowDown } from "lucide-react";

export default function RouteCard({ offer }) {
  if (!offer) return null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-6">
        <h2 className="text-xl font-bold text-slate-900">Trip Summary</h2>

        <p className="mt-1 text-sm text-slate-500">
          Review your pickup and destination.
        </p>
      </div>

      <div className="space-y-6 p-6">
        {/* Pickup */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <Navigation className="h-5 w-5 text-green-700" />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Pickup
            </p>

            <p className="mt-1 font-medium text-slate-900">
              {offer.pickup || "Current Location"}
            </p>
          </div>
        </div>

        {/* Connector */}
        <div className="ml-6 flex h-8 items-center">
          <ArrowDown className="text-slate-300" />
        </div>

        {/* Destination */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <MapPin className="h-5 w-5 text-red-600" />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Destination
            </p>

            <p className="mt-1 font-medium text-slate-900">
              {offer.destination || "Destination"}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* Stats */}
        <div className="grid gap-4">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-green-600" />

              <span className="text-sm text-slate-600">Estimated Arrival</span>
            </div>

            <span className="font-semibold text-slate-900">
              {offer.eta || "--"}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <Route className="h-5 w-5 text-green-600" />

              <span className="text-sm text-slate-600">Distance</span>
            </div>

            <span className="font-semibold text-slate-900">
              {offer.distance || "5.2 km"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="rounded-2xl bg-green-50 p-4">
          <p className="text-sm font-medium text-green-700">
            Your ride request has been shared with nearby ONDC mobility
            providers. Select the offer that best fits your journey.
          </p>
        </div>
      </div>
    </div>
  );
}
