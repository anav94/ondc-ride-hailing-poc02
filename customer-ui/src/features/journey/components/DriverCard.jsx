import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Car, User, Hash, Star } from "lucide-react";

export default function DriverCard({ offer }) {
  if (!offer) return null;

  return (
    <Card className="rounded-3xl border-0 bg-white shadow-lg">
      <CardContent className="p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Driver Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">Your assigned driver</p>
          </div>

          <Badge className="rounded-full px-4 py-1">
            {offer.responseVehicleType || "Cab"}
          </Badge>
        </div>

        <div className="mb-8 flex items-center gap-5 rounded-2xl bg-slate-50 p-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <User className="h-8 w-8 text-emerald-600" />
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-semibold">
              {offer.responseDriverName || "-"}
            </h3>

            <div className="mt-1 flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

              <span className="font-medium">4.9</span>

              <span className="text-sm text-slate-500">Experienced Driver</span>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Car className="h-5 w-5 text-slate-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Vehicle</p>

              <p className="font-semibold text-slate-900">
                {offer.responseVehicleModel || "-"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Hash className="h-5 w-5 text-slate-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Registration</p>

              <p className="font-semibold text-slate-900">
                {offer.responseVehicleNumber || "-"}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
