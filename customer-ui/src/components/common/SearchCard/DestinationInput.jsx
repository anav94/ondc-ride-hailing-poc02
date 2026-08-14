import { Circle } from "lucide-react";
import LocationAutocomplete from "@/components/common/LocationAutocomplete";

export default function DestinationInput({ value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <Circle className="h-4 w-4 text-red-500" />
        Destination
      </label>

      <LocationAutocomplete
        placeholder="Enter destination"
        value={value}
        onSelect={onChange}
      />
    </div>
  );
}
