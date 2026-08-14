import { BadgeCheck, Sparkles } from "lucide-react";

export default function OfferHeader() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            <Sparkles className="h-4 w-4" />
            Best offers found for your journey
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Choose Your Ride
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">
            Compare prices, arrival times and providers before confirming your
            ride. All rides are verified and securely processed through the ONDC
            mobility network.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Providers</p>

            <h3 className="mt-2 text-2xl font-bold text-slate-900">Multiple</h3>

            <p className="mt-1 text-sm text-green-600">Best fares compared</p>
          </div>

          <div className="rounded-2xl bg-green-50 p-5">
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-green-600" />

              <span className="font-semibold text-green-700">
                Secure Booking
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Every ride request is securely confirmed before driver assignment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
