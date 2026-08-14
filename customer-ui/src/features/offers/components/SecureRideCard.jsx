import { ShieldCheck, BadgeCheck, Lock } from "lucide-react";

export default function SecureRideCard() {
  return (
    <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-green-600 p-3">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Secure & Reliable
          </h3>

          <p className="text-sm text-slate-500">
            Travel safely with verified drivers.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <BadgeCheck className="h-5 w-5 text-green-600" />
          <span className="text-sm">Verified Driver</span>
        </div>

        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-green-600" />
          <span className="text-sm">Secure Booking</span>
        </div>

        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-green-600" />
          <span className="text-sm">24×7 Ride Monitoring</span>
        </div>
      </div>
    </div>
  );
}
