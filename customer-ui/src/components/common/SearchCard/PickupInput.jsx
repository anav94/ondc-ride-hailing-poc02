import { MapPin } from "lucide-react";
import LocationAutocomplete from "@/components/common/LocationAutocomplete";

export default function PickupInput({ value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <MapPin className="h-4 w-4 text-green-600" />
        Pickup Location
      </label>

      <LocationAutocomplete
        placeholder="Enter pickup location"
        value={value}
        onSelect={onChange}
      />
    </div>
  );
}
