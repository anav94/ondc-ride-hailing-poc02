import { LifeBuoy, Phone, MessageCircle, ChevronRight } from "lucide-react";

export default function HelpCard() {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-lg">
      <div className="p-7">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
          <LifeBuoy className="h-7 w-7" />
        </div>

        <h3 className="mt-6 text-xl font-bold">Need Help?</h3>

        <p className="mt-2 text-sm leading-6 text-green-100">
          Contact our support team if you have any issue with your ride or
          booking.
        </p>

        <div className="mt-8 space-y-3">
          <button className="flex w-full items-center justify-between rounded-2xl bg-white/15 px-4 py-4 transition hover:bg-white/20">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5" />

              <span>Call Support</span>
            </div>

            <ChevronRight className="h-5 w-5" />
          </button>

          <button className="flex w-full items-center justify-between rounded-2xl bg-white/15 px-4 py-4 transition hover:bg-white/20">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5" />

              <span>Live Chat</span>
            </div>

            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
