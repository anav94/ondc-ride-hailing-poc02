import { LocateFixed, Plus, Minus } from "lucide-react";

export default function MapControls() {
  return (
    <div className="absolute bottom-8 right-8 z-20 flex flex-col gap-3">
      {/* Zoom In */}
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-lg transition hover:scale-105 hover:shadow-xl"
      >
        <Plus className="h-5 w-5 text-gray-700" />
      </button>

      {/* Zoom Out */}
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-lg transition hover:scale-105 hover:shadow-xl"
      >
        <Minus className="h-5 w-5 text-gray-700" />
      </button>

      {/* Current Location */}
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 shadow-lg transition hover:scale-105 hover:bg-emerald-600 hover:shadow-xl"
      >
        <LocateFixed className="h-5 w-5 text-white" />
      </button>
    </div>
  );
}
