import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";

import JourneyStatusCard from "@/features/journey/components/JourneyStatusCard";
import JourneyTimeline from "@/features/journey/components/JourneyTimeline";
import DriverCard from "@/features/journey/components/DriverCard";
import TripDetailsCard from "@/features/journey/components/TripDetailsCard";

import {
  confirmRide,
  getJourney,
  getJourneyEvents,
  getOffer,
} from "@/services/api/customerApi";

export default function JourneyPage() {
  const navigate = useNavigate();
  const { journeyId } = useParams();

  const [journey, setJourney] = useState(null);
  const [offer, setOffer] = useState(null);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!journeyId) return;

    let interval;

    async function loadJourney() {
      try {
        const journeyResponse = await getJourney(journeyId);

        const journeyData =
          journeyResponse?.message ??
          journeyResponse?.journey ??
          journeyResponse;

        setJourney(journeyData);

        const eventsResponse = await getJourneyEvents(journeyId);

        const eventData =
          eventsResponse?.message ?? eventsResponse?.events ?? eventsResponse;

        if (Array.isArray(eventData)) {
          setEvents(eventData);
        }

        try {
          const offerResponse = await getOffer(journeyId);

          const offerData =
            offerResponse?.message ?? offerResponse?.offer ?? offerResponse;

          setOffer(offerData);
        } catch {
          setOffer(null);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Unable to load journey.");
        setLoading(false);
      }
    }

    loadJourney();

    interval = setInterval(loadJourney, 2000);

    return () => clearInterval(interval);
  }, [journeyId]);

  const state = journey?.responseState ?? journey?.state ?? "SEARCHING";
  console.log("Journey Object:", journey);
  console.log("Current State:", state);

  // Keep confirmed true once backend progresses
  useEffect(() => {
    const current = state.toUpperCase();

    if (
      [
        "CONFIRMED",
        "RIDE_CONFIRMED",
        "RIDECONFIRMED",
        "DRIVER_ASSIGNED",
        "DRIVERASSIGNED",
        "STARTED",
        "RIDE_STARTED",
        "RIDESTARTED",
        "COMPLETED",
        "RIDE_COMPLETED",
        "RIDECOMPLETED",
      ].includes(current)
    ) {
      setConfirmed(true);
    }
  }, [state]);

  async function handleConfirmRide() {
    try {
      setConfirming(true);
      setError("");

      // Immediately update UI
      setConfirmed(true);

      await confirmRide(journeyId);

      // Refresh latest journey
      const updatedJourney = await getJourney(journeyId);

      setJourney(
        updatedJourney?.message ?? updatedJourney?.journey ?? updatedJourney,
      );
    } catch (err) {
      console.error(err);

      // Revert if API fails
      setConfirmed(false);

      setError(err.message || "Unable to confirm ride.");
    } finally {
      setConfirming(false);
    }
  }

  function handleHome() {
    navigate("/");
  }

  if (!journeyId) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Journey Not Found</h2>

        <p className="mt-2 text-slate-500">Please search for a ride first.</p>

        <Button className="mt-6" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader title="Journey" subtitle="Track your ride in real time." />

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-black" />

          <h2 className="mt-5 text-xl font-semibold">Loading Journey...</h2>

          <p className="mt-2 text-slate-500">
            Fetching your ride information...
          </p>
        </div>
      ) : (
        <>
          <JourneyStatusCard
            journeyId={journeyId}
            state={state}
            confirming={confirming}
            confirmed={confirmed}
            onConfirm={handleConfirmRide}
            onHome={handleHome}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <TripDetailsCard journey={journey} offer={offer} />

            {offer && <DriverCard offer={offer} />}
          </div>

          <JourneyTimeline events={events} />
        </>
      )}
    </div>
  );
}
