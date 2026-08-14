import RecentTripCard from "./RecentTripCard";

const recentTrips = [
  {
    id: 1,
    pickup: "Home",
    destination: "Nagarro Office",
    fare: 280,
    status: "Completed",
    time: "Today",
  },
  {
    id: 2,
    pickup: "Sector 17",
    destination: "Railway Station",
    fare: 180,
    status: "Completed",
    time: "Yesterday",
  },
  {
    id: 3,
    pickup: "Airport",
    destination: "Hotel",
    fare: 450,
    status: "Completed",
    time: "2 Days Ago",
  },
];

export default function RecentTripsPanel() {
  return (
    <section className="relative z-30 mx-auto -mt-20 max-w-7xl px-6">
      <div className="rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Recent Trips</h2>

            <p className="mt-2 text-gray-500">Your latest completed rides.</p>
          </div>

          <button
            type="button"
            className="rounded-xl border border-gray-200 px-5 py-2 font-medium transition hover:bg-gray-100"
          >
            View All
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {recentTrips.map((trip) => (
            <RecentTripCard
              key={trip.id}
              pickup={trip.pickup}
              destination={trip.destination}
              fare={trip.fare}
              status={trip.status}
              time={trip.time}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
