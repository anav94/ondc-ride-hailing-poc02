import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock } from "lucide-react";

const STAGES = [
  {
    key: "CREATE",
    label: "Journey Created",
    matches: ["JourneyCreatedEvent"],
  },
  {
    key: "SEARCH",
    label: "Search Requested",
    matches: ["SearchRequested"],
  },
  {
    key: "OFFER",
    label: "Offer Received",
    matches: ["OfferReceivedEvent"],
  },
  {
    key: "CONFIRM",
    label: "Ride Confirmed",
    matches: ["ConfirmRequested", "JourneyConfirmedEvent", "Confirmed"],
  },
  {
    key: "ASSIGNED",
    label: "Driver Accepted",
    matches: [
      "DriverAcceptedEvent",
      "DriverAccepted",
      "DriverAssignedEvent",
      "DriverAssigned",
    ],
  },
  {
    key: "STARTED",
    label: "Ride Started",
    matches: ["RideStartedEvent", "RideStarted", "Started"],
  },
  {
    key: "COMPLETED",
    label: "Ride Completed",
    matches: ["RideCompletedEvent", "RideCompleted", "Completed"],
  },
];

export default function JourneyTimeline({ events = [] }) {
  function isCompleted(stage) {
    return events.some((event) =>
      stage.matches.some((match) =>
        event.toLowerCase().includes(match.toLowerCase()),
      ),
    );
  }

  const lastCompleted = STAGES.findLastIndex((stage) => isCompleted(stage));

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Journey Timeline</h2>

          <Badge variant="secondary">{events.length} Events</Badge>
        </div>

        <div className="space-y-6">
          {STAGES.map((stage, index) => {
            const completed = isCompleted(stage);

            const current = !completed && index === lastCompleted + 1;

            return (
              <div key={stage.key} className="flex gap-4">
                <div className="flex flex-col items-center">
                  {completed ? (
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  ) : current ? (
                    <Clock className="h-6 w-6 text-yellow-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-slate-300" />
                  )}

                  {index !== STAGES.length - 1 && (
                    <div className="mt-1 h-10 w-px bg-slate-200" />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-medium">{stage.label}</h3>

                  <p className="text-sm text-slate-500">
                    {completed
                      ? "Completed"
                      : current
                        ? "In Progress"
                        : "Pending"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {events.length > 0 && (
          <>
            <hr className="my-6" />

            <h3 className="font-semibold mb-3">Backend Events</h3>

            <div className="space-y-1 bg-slate-200">
              {events.map((event, index) => (
                <div key={index} className="rounded-lg bg-slate-100 px-4 py-3">
                  {event}
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
