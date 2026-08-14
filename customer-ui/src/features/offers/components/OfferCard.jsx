import {
  CarFront,
  IndianRupee,
  Star,
  BadgeCheck,
  Clock3,
  MapPinned,
  Wallet,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function OfferCard({ offer, selecting, onSelect }) {
  if (!offer) return null;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-green-300 hover:shadow-lg">
      {/* Top Accent */}
      <div className="h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500" />

      <div className="p-5">
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          {/* Provider */}
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
              <CarFront className="h-6 w-6 text-green-600" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {offer.provider || "Mobility Provider"}
                </h2>

                <BadgeCheck className="h-4 w-4 text-green-600" />
              </div>

              <p className="text-sm text-slate-500">
                {offer.vehicleName || "Standard Sedan"}
              </p>

              <p className="mt-1 text-sm font-medium text-green-600">
                Driver • {offer.responseDriverName}
              </p>

              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-700">
                  <Star className="h-3 w-3 fill-current" />
                  {offer.rating || "4.8"}
                </div>

                <div className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                  ONDC Enabled
                </div>
              </div>
            </div>
          </div>

          {/* Fare */}
          <div className="rounded-2xl bg-green-50 px-4 py-3 text-center">
            <p className="text-xs text-slate-500">Fare</p>

            <div className="mt-1 flex items-center justify-center">
              <IndianRupee className="mr-1 h-4 w-4 text-green-700" />

              <span className="text-2xl font-bold text-green-700">
                {offer.responseEstimatedFare}
              </span>
            </div>

            <p className="text-xs text-green-600">incl. taxes</p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-4 border-t border-slate-200" />

        {/* Bottom Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-green-600" />

              <div>
                <p className="text-[10px] uppercase text-slate-500">ETA</p>

                <p className="font-semibold">{offer.responseEtaMinutes} min</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPinned className="h-4 w-4 text-green-600" />

              <div>
                <p className="text-[10px] uppercase text-slate-500">Distance</p>

                <p className="font-semibold">{offer.distance || "5.2 km"}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-green-600" />

              <div>
                <p className="text-[10px] uppercase text-slate-500">Payment</p>

                <p className="font-semibold">{offer.payment || "Cash"}</p>
              </div>
            </div>
          </div>

          <Button
            disabled={selecting}
            onClick={onSelect}
            className="h-10 rounded-xl bg-green-600 px-6 hover:bg-green-700"
          >
            {selecting ? (
              "Confirming..."
            ) : (
              <>
                Select Ride
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
