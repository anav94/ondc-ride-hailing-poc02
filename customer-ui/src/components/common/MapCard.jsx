import { MapPinned, Navigation } from "lucide-react";

export default function MapCard() {
  return (
    <div className="overflow-hidden rounded-5xl border border-slate-200 bg-white shadow-md">
      <div className="flex h-[520px] flex-col items-center justify-center bg-gradient-to-br from-green-50 via-slate-50 to-blue-50 p-10">
        <div className="rounded-full bg-green-100 p-5">
          <MapPinned className="h-12 w-12 text-green-700" />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          Interactive Map
        </h2>

        <p className="mt-3 max-w-sm text-center text-slate-500">
          Pickup location, destination, nearby drivers and ride route will
          appear here once a search is performed.
        </p>

        <button
          type="button"
          className="mt-8 flex items-center gap-2 rounded-m bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700"
        >
          <Navigation className="h-5 w-5" />
          Live Navigation
        </button>
      </div>
    </div>
  );
}
