import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Navigation, IndianRupee, Clock } from "lucide-react";

function formatEta(minutes) {
  if (!minutes) return "-";

  if (minutes < 60) return `${minutes} mins`;

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours < 24) return `${hours} hr ${mins} mins`;

  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;

  return `${days} day ${remainingHours} hr`;
}

export default function TripDetailsCard({ journey, offer }) {
  if (!journey) return null;

  const fare = Number(offer?.responseEstimatedFare || 0);

  return (
    <Card className="rounded-3xl border-0 bg-white shadow-lg">
      <CardContent className="p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Trip Details</h2>

          <p className="mt-1 text-sm text-slate-500">Journey information</p>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-green-100 p-3">
              <MapPin className="h-6 w-6 text-green-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Pickup</p>

              <p className="font-semibold text-slate-900">
                {journey.responsePickupLocation || "-"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-red-100 p-3">
              <Navigation className="h-6 w-6 text-red-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Destination</p>

              <p className="font-semibold text-slate-900">
                {journey.responseDestination || "-"}
              </p>
            </div>
          </div>
        </div>

        <hr className="my-8" />

        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-2xl bg-emerald-50 p-5">
            <div className="mb-3 flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-emerald-600" />

              <span className="text-sm text-slate-500">Estimated Fare</span>
            </div>

            <h3 className="text-3xl font-bold text-slate-900">
              ₹{fare.toLocaleString()}
            </h3>
          </div>

          {/* <div className="rounded-2xl bg-blue-50 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />

              <span className="text-sm text-slate-500">ETA</span>
            </div>

            <h3 className="text-3xl font-bold text-slate-900">
              {formatEta(offer?.responseEtaMinutes)}
            </h3>
          </div> */}
        </div>
      </CardContent>
    </Card>
  );
}
