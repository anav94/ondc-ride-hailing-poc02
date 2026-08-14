import { useEffect, useState } from "react";

import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";

import {
  User,
  CarFront,
  MapPinned,
  CheckCircle2,
  Clock3,
  IndianRupee,
} from "lucide-react";

import {
  getDriverProfile,
  getRideRequests,
  acceptRideRequest,
  getActiveRides,
  getCompletedRides,
  startRide,
  completeRide,
  cancelRide,
} from "@/services/api/driverApi";

export default function DriverPage() {
  const [driver, setDriver] = useState(null);

  const [rideRequests, setRideRequests] = useState([]);

  const [activeRides, setActiveRides] = useState([]);

  const [loading, setLoading] = useState(true);

  const [processing, setProcessing] = useState(false);

  const [error, setError] = useState("");

  const [completedRides, setCompletedRides] = useState([]);

  useEffect(() => {
    let interval;

    async function loadDashboard() {
      try {
        const [driverProfile, requests, rides, completed] = await Promise.all([
          getDriverProfile(),
          getRideRequests(),
          getActiveRides(),
          getCompletedRides(),
        ]);

        setDriver(driverProfile?.[0] ?? null);

        setRideRequests(requests || []);

        setActiveRides(rides || []);

        setLoading(false);

        setCompletedRides(completed);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }

    loadDashboard();

    interval = setInterval(loadDashboard, 2000);

    return () => clearInterval(interval);
  }, []);

  async function handleAcceptRide(request) {
    try {
      setProcessing(true);

      const driverId = driver?.driver_id;

      await acceptRideRequest(request.request_id, driverId);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }

  async function handleStartRide(ride) {
    try {
      setProcessing(true);

      await startRide(ride.journey_id);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }

  async function handleCompleteRide(ride) {
    try {
      setProcessing(true);

      await completeRide(ride.journey_id);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }

  async function handleCancelRide(ride) {
    try {
      setProcessing(true);

      await cancelRide(ride.journey_id);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Driver Dashboard"
        subtitle="Manage ride requests and active journeys."
      />

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-3xl bg-white p-16 text-center shadow-xl">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-300 border-t-emerald-600" />

          <h2 className="mt-6 text-2xl font-bold text-slate-800">
            Loading Driver Dashboard...
          </h2>

          <p className="mt-2 text-slate-500">
            Fetching driver profile and rides.
          </p>
        </div>
      ) : (
        <>
          {/* Driver Profile */}

          {/* Driver Profile */}

          <div className="overflow-hidden rounded-3xl border-0 bg-gradient-to-r from-emerald-50 via-white to-blue-50 shadow-xl">
            <div className="p-8">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-lg">
                    <User className="h-12 w-12 text-emerald-600" />
                  </div>

                  <div>
                    <p className="text-sm uppercase tracking-widest text-emerald-600 font-semibold">
                      Driver Profile
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-slate-900">
                      {driver?.driver_name ?? "Unknown Driver"}
                    </h2>

                    <p className="mt-2 text-slate-500">
                      Ready to manage ride requests across the ONDC Network.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-emerald-100 px-6 py-3">
                  <p className="text-sm text-slate-500">Vehicle</p>

                  <h3 className="text-xl font-bold text-emerald-700">
                    {driver?.vehicle_model ?? "-"}
                  </h3>

                  <p className="text-sm text-slate-600">
                    {driver?.vehicle_number ?? "-"}
                  </p>
                </div>
              </div>

              {/* Statistics */}

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl bg-white p-6 shadow">
                  <div className="flex items-center justify-between">
                    <Clock3 className="h-8 w-8 text-orange-500" />

                    <span className="text-3xl font-bold">
                      {rideRequests.length}
                    </span>
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    Pending Requests
                  </h3>

                  <p className="text-sm text-slate-500">
                    Waiting for your acceptance
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow">
                  <div className="flex items-center justify-between">
                    <MapPinned className="h-8 w-8 text-blue-600" />

                    <span className="text-3xl font-bold">
                      {activeRides.length}
                    </span>
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    Active Rides
                  </h3>

                  <p className="text-sm text-slate-500">
                    Currently in progress
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow">
                  <div className="flex items-center justify-between">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />

                    <span className="text-3xl font-bold">
                      {completedRides.length}
                    </span>
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    Completed Rides
                  </h3>

                  <p className="text-sm text-slate-500">
                    Successfully completed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pending Requests */}

          <div className="rounded-3xl bg-white p-8 shadow">
            <h2 className="mb-6 text-2xl font-bold">Pending Ride Requests</h2>

            {rideRequests.length === 0 ? (
              <p className="text-slate-500">No pending ride requests.</p>
            ) : (
              <div className="space-y-5">
                {rideRequests.map((request) => (
                  <div
                    key={request.request_id}
                    className="rounded-xl border p-5"
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-slate-500">Journey ID</p>

                        <h3 className="font-mono text-sm">
                          {request.journey_id}
                        </h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Pickup</p>

                        <h3 className="font-semibold">{request.pickup}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Destination</p>

                        <h3 className="font-semibold">{request.destination}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Fare</p>

                        <h3 className="font-semibold">₹{request.fare}</h3>
                      </div>
                    </div>

                    {request.status === "SEARCHING_DRIVER" && (
                      <Button
                        className="mt-6 bg-slate-200"
                        disabled={processing}
                        onClick={() => handleAcceptRide(request)}
                      >
                        Accept Ride
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Rides */}

          <div className="rounded-3xl bg-white p-8 shadow">
            <h2 className="mb-6 text-2xl font-bold">Active Rides</h2>

            {activeRides.length === 0 ? (
              <p className="text-slate-500">No active rides.</p>
            ) : (
              <div className="space-y-5">
                {activeRides.map((ride) => (
                  <div key={ride.journey_id} className="rounded-xl border p-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-slate-500">Journey ID</p>

                        <h3 className="font-mono text-sm">{ride.journey_id}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Status</p>

                        <h3 className="font-semibold">{ride.status}</h3>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {ride.status === "DRIVER_ACCEPTED" && (
                        <Button
                          className="mt-6 bg-slate-200"
                          disabled={processing}
                          onClick={() => handleStartRide(ride)}
                        >
                          Start Ride
                        </Button>
                      )}

                      {ride.status === "RIDE_STARTED" && (
                        <Button
                          className="mt-6 bg-slate-200"
                          disabled={processing}
                          onClick={() => handleCompleteRide(ride)}
                        >
                          Complete Ride
                        </Button>
                      )}

                      {ride.status !== "RIDE_COMPLETED" &&
                        ride.status !== "RIDE_CANCELLED" && (
                          <Button
                            className="mt-6 bg-slate-200"
                            variant="destructive"
                            disabled={processing}
                            onClick={() => handleCancelRide(ride)}
                          >
                            Cancel Ride
                          </Button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/*Completed Rides*/}

          <div className="rounded-3xl bg-white p-8 shadow">
            <h2 className="mb-6 text-2xl font-bold">Completed Rides</h2>

            {completedRides.length === 0 ? (
              <p className="text-slate-500">No completed rides yet.</p>
            ) : (
              <div className="space-y-5">
                {completedRides.map((ride) => (
                  <div key={ride.journey_id} className="rounded-xl border p-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-slate-500">Journey ID</p>

                        <h3 className="font-mono text-sm">{ride.journey_id}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Customer</p>

                        <h3>{ride.customer_name}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Pickup</p>

                        <h3>{ride.pickup}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Destination</p>

                        <h3>{ride.destination}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Fare</p>

                        <h3>₹{ride.fare}</h3>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">Status</p>

                        <h3 className="font-semibold text-green-600">
                          ✅ {ride.status}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
