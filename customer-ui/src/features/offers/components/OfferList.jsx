import OfferCard from "./OfferCard";
import LoadingSkeleton from "../../../components/common/LoadingSkeleton";
import { CarFront } from "lucide-react";

export default function OfferList({ offers, selecting, onSelect, loading }) {
  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton className="h-48 rounded-3xl" />
        <LoadingSkeleton className="h-48 rounded-3xl" />
        <LoadingSkeleton className="h-48 rounded-3xl" />
      </div>
    );
  }

  if (!offers || offers.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed bg-white p-12 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
          <CarFront className="h-8 w-8 text-slate-500" />
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          No ride offers available
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          We're still searching nearby mobility providers. New offers will
          appear automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Available Offers
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose the ride that best suits your journey.
          </p>
        </div>

        <div className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
          {offers.length} Offers
        </div>
      </div>

      {/* Render all offers */}
      <div className="space-y-6">
        {offers.map((offer) => (
          <OfferCard
            key={offer.uId}
            offer={offer}
            selecting={selecting}
            onSelect={() => onSelect(offer)}
          />
        ))}
      </div>
    </div>
  );
}
