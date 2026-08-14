import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

import PickupInput from "./PickupInput";
import DestinationInput from "./DestinationInput";
import RideTypeSelector from "./RideTypeSelector";
import SearchButton from "./SearchButton";

import { searchRide } from "@/services/api/customerApi";

export default function SearchCard() {
  const navigate = useNavigate();

  const [pickup, setPickup] = useState(null);
  const [destination, setDestination] = useState(null);

  const [rideType, setRideType] = useState("cab");
  const [paymentMethod] = useState("cash");

  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!pickup || !destination) {
      alert("Please select pickup and destination.");
      return;
    }

    try {
      setLoading(true);

      const response = await searchRide(pickup, destination);

      console.log("Journey Created:", response);

      navigate(`/offers/${response.journeyId}`, {
        state: {
          rideType,
          paymentMethod,
        },
      });
    } catch (error) {
      console.error(error);
      alert(error.message || "Unable to search for rides.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-100">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Where are you going?
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Book rides seamlessly across ONDC mobility providers.
        </p>
      </div>

      <div className="space-y-6">
        <PickupInput value={pickup} onChange={setPickup} />

        <DestinationInput value={destination} onChange={setDestination} />

        <RideTypeSelector value={rideType} onChange={setRideType} />

        <SearchButton loading={loading} onClick={handleSearch} />
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
        <ShieldCheck className="h-5 w-5" />
        <span>Secure • Reliable • ONDC Enabled</span>
      </div>
    </div>
  );
}
