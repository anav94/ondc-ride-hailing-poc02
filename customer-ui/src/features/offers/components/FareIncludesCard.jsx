import { CircleDollarSign, Fuel, Receipt, CarFront } from "lucide-react";

export default function FareIncludesCard() {
  const items = [
    {
      icon: CircleDollarSign,
      title: "Base Fare",
    },
    {
      icon: Fuel,
      title: "Fuel Charges",
    },
    {
      icon: CarFront,
      title: "Driver Charges",
    },
    {
      icon: Receipt,
      title: "Applicable Taxes",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-6">
        <h3 className="text-lg font-bold text-slate-900">Fare Includes</h3>

        <p className="mt-1 text-sm text-slate-500">
          Your quoted fare already includes:
        </p>
      </div>

      <div className="space-y-4 p-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
              <item.icon className="h-5 w-5 text-green-600" />
            </div>

            <span className="font-medium text-slate-700">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
