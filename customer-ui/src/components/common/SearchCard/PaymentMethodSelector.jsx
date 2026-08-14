const paymentMethods = [
  {
    id: "cash",
    label: "Cash",
    icon: "💵",
  },
  {
    id: "upi",
    label: "UPI",
    icon: "📱",
  },
];

export default function PaymentMethodSelector({ value, onChange }) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-slate-700">
        Payment Method
      </label>

      <div className="grid grid-cols-2 gap-3">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            className={`rounded-xl border p-4 text-left transition-all duration-200 ${
              value === method.id
                ? "border-green-600 bg-green-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-green-300 hover:shadow-sm"
            }`}
          >
            <div className="text-2xl">{method.icon}</div>

            <div className="mt-2 font-medium">{method.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
