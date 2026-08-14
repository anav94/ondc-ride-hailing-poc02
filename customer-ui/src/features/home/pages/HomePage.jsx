import SearchCard from "@/components/common/SearchCard";
import RecentRideCard from "@/components/common/RecentRideCard";

import mapImage from "@/assets/images/map-background.png";

export default function HomePage() {
  const recentTrips = [
    {
      pickup: "Sector 62, Noida",
      destination: "Connaught Place, New Delhi",
      fare: "₹280",
      status: "Completed",
      date: "Today, 10:30 AM",
      rideType: "Economy",
    },
    {
      pickup: "Cyber Hub, Gurugram",
      destination: "IGI Airport, Delhi",
      fare: "₹420",
      status: "Completed",
      date: "Yesterday, 6:45 PM",
      rideType: "Premium",
    },
    {
      pickup: "Lajpat Nagar, Delhi",
      destination: "India Gate, New Delhi",
      fare: "₹190",
      status: "Completed",
      date: "2 days ago, 8:20 AM",
      rideType: "Economy",
    },
  ];

  return (
    <div className="space-y-8">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[32px] shadow-2xl">
        {/* Map Background */}
        <img
          src={mapImage}
          alt="Map"
          className="h-[720px] w-full object-cover"
        />

        {/* Light Overlay */}
        <div className="absolute inset-0 bg-white/15 backdrop-blur-[1px]" />

        {/* Search Card */}
        <div className="absolute left-8 top-8 z-20 w-[430px] max-w-[90vw]">
          <SearchCard />
        </div>
      </section>

      {/* Recent Trips */}
      <section className="rounded-[28px] bg-white p-8 shadow-xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Recent Trips</h2>

            <p className="mt-1 text-slate-500">
              Your recently completed rides.
            </p>
          </div>

          <button className="font-semibold text-slate-600 transition hover:text-slate-900">
            View all →
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {recentTrips.map((trip, index) => (
            <RecentRideCard key={index} {...trip} />
          ))}
        </div>
      </section>
    </div>
  );
}
