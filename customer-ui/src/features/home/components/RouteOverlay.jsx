export default function RouteOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Pickup Marker */}
      <div className="absolute left-[42%] top-[30%] flex items-center gap-2">
        <div className="h-4 w-4 rounded-full border-2 border-white bg-emerald-500 shadow-lg" />
        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-md">
          Pickup
        </span>
      </div>

      {/* Destination Marker */}
      <div className="absolute left-[68%] top-[58%] flex items-center gap-2">
        <div className="h-4 w-4 rounded-full border-2 border-white bg-red-500 shadow-lg" />
        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-md">
          Destination
        </span>
      </div>

      {/* Route Line */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
      >
        <path
          d="M420 210
             C500 230,
               560 280,
               610 330
             S680 390,
               690 410"
          fill="none"
          stroke="#10b981"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="12 10"
        />
      </svg>
    </div>
  );
}
