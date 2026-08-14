import { Clock3, Navigation } from "lucide-react";

export default function EtaCard() {
  return (
    <div className="absolute right-8 top-8 z-20 w-64 rounded-2xl border border-white/40 bg-white/90 p-4 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Estimated Trip</p>

          <h3 className="mt-1 text-2xl font-bold text-gray-900">18 min</h3>

          <p className="mt-1 text-sm text-gray-500">6.5 km</p>
        </div>

        <div className="rounded-full bg-emerald-100 p-3">
          <Navigation className="h-6 w-6 text-emerald-600" />
        </div>
      </div>

      <div className="mt-4 border-t pt-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock3 className="h-4 w-4" />
          Driver arrives in approximately 4 minutes
        </div>
      </div>
    </div>
  );
}
