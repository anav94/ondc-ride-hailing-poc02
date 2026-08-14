import RideTypeOption from "./RideTypeOption";

const rideTypes = [
  {
    id: "cab",
    icon: "🚗",
    title: "Cab",
    subtitle: "4 Seater",
  },
  {
    id: "auto",
    icon: "🛺",
    title: "Auto",
    subtitle: "Affordable",
  },
  {
    id: "bike",
    icon: "🏍️",
    title: "Bike",
    subtitle: "Fast Ride",
  },
];

export default function RideTypeSelector({ value, onChange }) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-slate-700">Ride Type</label>

      <div className="grid grid-cols-3 gap-3">
        {rideTypes.map((ride) => (
          <RideTypeOption
            key={ride.id}
            icon={ride.icon}
            title={ride.title}
            subtitle={ride.subtitle}
            selected={value === ride.id}
            onClick={() => onChange(ride.id)}
          />
        ))}
      </div>
    </div>
  );
}
