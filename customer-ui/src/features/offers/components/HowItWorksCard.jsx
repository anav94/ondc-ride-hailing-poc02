import { Search, MousePointerClick, Car, Flag, ArrowDown } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search",
    description: "Nearby mobility providers receive your ride request.",
  },
  {
    icon: MousePointerClick,
    title: "Choose Ride",
    description: "Compare ETA, fare and vehicle before selecting.",
  },
  {
    icon: Car,
    title: "Driver Assigned",
    description: "A nearby driver accepts your booking request.",
  },
  {
    icon: Flag,
    title: "Complete Ride",
    description: "Enjoy your trip and reach your destination safely.",
  },
];

export default function HowItWorksCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-6">
        <h2 className="text-xl font-bold text-slate-900">How it Works</h2>

        <p className="mt-1 text-sm text-slate-500">
          Your ride is booked in four simple steps.
        </p>
      </div>

      <div className="p-6">
        {steps.map((step, index) => (
          <div key={step.title}>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100">
                <step.icon className="h-5 w-5 text-green-700" />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{step.title}</h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            </div>

            {index !== steps.length - 1 && (
              <div className="ml-6 flex h-8 items-center">
                <ArrowDown className="h-4 w-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
