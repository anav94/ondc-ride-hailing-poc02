import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getOffer, selectOffer } from "@/services/api/customerApi";

import OfferHeader from "../components/OfferHeader";
import OfferList from "../components/OfferList";
import RouteCard from "../components/RouteCard";
import OfferSidebar from "../components/OfferSidebar";
import OfferSkeleton from "../components/OfferSkeleton";
import HowItWorksCard from "../components/HowItWorksCard";

export default function OffersPage() {
  const { journeyId } = useParams();
  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectingOfferId, setSelectingOfferId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let interval;

    async function fetchOffer() {
      try {
        const response = await getOffer(journeyId);

        console.log("Backend Offer:", response);

        if (response) {
          const demoOffers = [
            {
              ...response,
              uiId: "offer-1",
              provider: "RideFast",
              vehicleName: "Sedan",
              responseDriverName: "Mohit Gupta",
              responseEstimatedFare: 325.44,
              responseEtaMinutes: 6,
              rating: 4.9,
              distance: "5.2 km",
              payment: "Cash",
            },
            {
              ...response,
              uiId: "offer-2",
              provider: "QuickCab",
              vehicleName: "Hatchback",
              responseDriverName: "Rahul Sharma",
              responseEstimatedFare: 290.44,
              responseEtaMinutes: 8,
              rating: 4.8,
              distance: "5.4 km",
              payment: "Cash",
            },
            {
              ...response,
              uiId: "offer-3",
              provider: "City Mobility",
              vehicleName: "SUV",
              responseDriverName: "Amit Kumar",
              responseEstimatedFare: 340.44,
              responseEtaMinutes: 4,
              rating: 4.95,
              distance: "4.9 km",
              payment: "Cash",
            },
            {
              ...response,
              uiId: "offer-4",
              provider: "SUV Mobility",
              vehicleName: "SUV",
              responseDriverName: "Suraj Kumar",
              responseEstimatedFare: 365.44,
              responseEtaMinutes: 4,
              rating: 4.95,
              distance: "4.6 km",
              payment: "Cash",
            },
          ];

          setOffers(demoOffers);
          setLoading(false);
          clearInterval(interval);
        }
      } catch (err) {
        console.error(err);
      }
    }

    fetchOffer();

    interval = setInterval(fetchOffer, 2000);

    return () => clearInterval(interval);
  }, [journeyId]);

  async function handleSelect(selectedOffer) {
    try {
      setSelectingOfferId(selectedOffer.uiId);

      console.log("Sending REAL Offer ID:", selectedOffer.responseOfferId);

      await selectOffer(journeyId, selectedOffer.responseOfferId);

      navigate(`/journey/${journeyId}`);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to select ride.");
    } finally {
      setSelectingOfferId(null);
    }
  }

  if (loading) {
    return <OfferSkeleton />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <OfferHeader />

      <div className="grid grid-cols-12 items-start gap-8">
        <aside className="col-span-12 space-y-6 lg:col-span-3">
          <RouteCard offer={offers[0]} />
          <HowItWorksCard />
        </aside>

        <section className="col-span-12 space-y-6 lg:col-span-6">
          {error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
              <h3 className="font-semibold text-red-700">
                Unable to select ride
              </h3>

              <p className="mt-2 text-sm text-red-600">{error}</p>
            </div>
          )}

          <OfferList
            offers={offers}
            loading={loading}
            selecting={selectingOfferId}
            onSelect={handleSelect}
          />
        </section>

        <aside className="col-span-12 space-y-6 lg:col-span-3">
          <OfferSidebar />
        </aside>
      </div>
    </div>
  );
}
