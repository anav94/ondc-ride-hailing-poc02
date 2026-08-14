export default function RideTypeOption({
  icon,
  title,
  subtitle,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center
        rounded-2xl border p-4
        transition-all duration-200
        hover:shadow-md hover:scale-[1.02]
        ${
          selected
            ? "border-green-600 bg-green-50 shadow-sm"
            : "border-slate-200 bg-white hover:border-green-300"
        }
      `}
    >
      <div className="mb-2 text-3xl">{icon}</div>

      <h4 className="font-semibold text-slate-900">{title}</h4>

      <p className="text-xs text-slate-500">{subtitle}</p>
    </button>
  );
}
