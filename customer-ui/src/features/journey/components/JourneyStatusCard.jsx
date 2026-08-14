import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  CheckCircle,
  User,
  Navigation,
  Flag,
  XCircle,
  Loader2,
} from "lucide-react";

export default function JourneyStatusCard({
  journeyId,
  state,
  confirming,
  confirmed,
  onConfirm,
  onHome,
}) {
  const current = (state || "").toUpperCase();

  // Normalize backend states
  const driverAssigned = [
    "DRIVER_ASSIGNED",
    "DRIVERASSIGNED",
    "DRIVERACCEPTED", // <-- ADD THIS
    "DRIVER_ACCEPTED", // <-- KEEP THIS
    "ASSIGNED",
    "ACCEPTED",
    "RIDE_ACCEPTED",
    "ON_CONFIRM_RECEIVED",
  ].includes(current);

  const rideStarted = [
    "STARTED",
    "RIDESTARTED",
    "RIDE_STARTED",
    "RIDESTARTED", // add
    "IN_PROGRESS",
  ].includes(current);

  const rideCompleted = [
    "COMPLETED",
    "RIDECOMPLETED",
    "RIDE_COMPLETED",
    "RIDECOMPLETED", // add
  ].includes(current);

  const cancelled = [
    "CANCELLED",
    "CANCELED",
    "RIDECANCELLED",
    "RIDE_CANCELLED",
  ].includes(current);

  const waitingForDriver =
    confirmed &&
    ![
      "DRIVER_ASSIGNED",
      "DRIVERASSIGNED",
      "ASSIGNED",
      "ACCEPTED",
      "DRIVER_ACCEPTED",
      "RIDE_ACCEPTED",
      "ON_CONFIRM_RECEIVED",
      "STARTED",
      "RIDE_STARTED",
      "RIDESTARTED",
      "IN_PROGRESS",
      "COMPLETED",
      "RIDE_COMPLETED",
      "RIDECOMPLETED",
      "CANCELLED",
      "CANCELED",
    ].includes(current);

  let Icon = CheckCircle;
  let title = "Confirm Your Ride";
  let subtitle = "Review your trip details and confirm your booking.";

  let badge = "Ready";
  let badgeClass = "bg-indigo-100 text-indigo-700";

  if (waitingForDriver) {
    title = "Ride Confirmed";
    subtitle = "Waiting for a driver to accept.";

    badge = "Confirmed";
    badgeClass = "bg-green-100 text-green-700";
  }

  if (driverAssigned) {
    Icon = User;
    title = "Driver Assigned";
    subtitle = "Your driver is heading to your pickup location.";

    badge = "Assigned";
    badgeClass = "bg-purple-100 text-purple-700";
  }

  if (rideStarted) {
    Icon = Navigation;
    title = "Ride Started";
    subtitle = "Enjoy your journey.";

    badge = "In Progress";
    badgeClass = "bg-orange-100 text-orange-700";
  }

  if (rideCompleted) {
    Icon = Flag;
    title = "Ride Completed";
    subtitle = "Thanks for riding with ONDC.";

    badge = "Completed";
    badgeClass = "bg-emerald-100 text-emerald-700";
  }

  if (cancelled) {
    Icon = XCircle;
    title = "Ride Cancelled";
    subtitle = "This ride has been cancelled.";

    badge = "Cancelled";
    badgeClass = "bg-red-100 text-red-700";
  }

  return (
    <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-r from-emerald-50 via-white to-blue-50 shadow-xl">
      <CardContent className="p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white p-5 shadow-md">
              <Icon className="h-8 w-8 text-emerald-600" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900">{title}</h1>

              <p className="mt-1 text-slate-500">{subtitle}</p>

              <p className="mt-3 text-sm text-slate-400">
                Journey ID • {journeyId?.slice(0, 8)}...
              </p>
            </div>
          </div>

          <Badge className={`px-4 py-2 ${badgeClass}`}>{badge}</Badge>
        </div>

        <div className="mt-8">
          {!confirmed &&
            !driverAssigned &&
            !rideStarted &&
            !rideCompleted &&
            !cancelled && (
              <Button
                size="lg"
                className="h-12 w-full rounded-xl bg-emerald-600 hover:bg-emerald-700"
                onClick={onConfirm}
                disabled={confirming}
              >
                {confirming ? "Confirming..." : "Confirm Ride"}
              </Button>
            )}

          {waitingForDriver && (
            <div className="flex items-center gap-4 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
              <Loader2 className="h-6 w-6 animate-spin text-yellow-600" />

              <div>
                <h3 className="font-semibold text-yellow-700">
                  Waiting for Driver
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Your ride has been confirmed. Waiting for a driver to accept
                  your request.
                </p>
              </div>
            </div>
          )}

          {driverAssigned && !rideStarted && !rideCompleted && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
              <h3 className="text-lg font-semibold text-indigo-700">
                🚗 Driver Assigned
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Your driver has accepted your ride and is on the way.
              </p>
            </div>
          )}

          {rideStarted && !rideCompleted && (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <h3 className="text-lg font-semibold text-green-700">
                🚘 Ride Started
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Sit back and enjoy your journey.
              </p>
            </div>
          )}

          {rideCompleted && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-5">
                <h3 className="text-lg font-bold text-emerald-700">
                  🎉 Ride Completed
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Thank you for riding with ONDC.
                </p>
              </div>

              <Button
                size="lg"
                className="h-12 w-full rounded-xl"
                onClick={onHome}
              >
                Back to Home
              </Button>
            </div>
          )}

          {cancelled && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-red-300 bg-red-50 p-5">
                <h3 className="text-lg font-bold text-red-700">
                  ❌ Ride Cancelled
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  This ride has been cancelled.
                </p>
              </div>

              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full rounded-xl"
                onClick={onHome}
              >
                Back to Home
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
