import { NavLink } from "react-router-dom";
import { CUSTOMER_NAVIGATION } from "@/constants/sidebar";
import { CarFront, CircleCheckBig } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-700 bg-slate-600 text-white">
      {/* Navigation */}
      <div className="px-4 pt-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Navigation
        </p>

        <nav className="space-y-2">
          {CUSTOMER_NAVIGATION.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-200",
                    isActive
                      ? "bg-emerald-500 text-white shadow-lg"
                      : "text-slate-300 hover:bg-slate-700 hover:text-white",
                  ].join(" ")
                }
              >
                <Icon className="h-5 w-5" />

                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-slate-700 p-5">
        <div className="rounded-2xl bg-slate-700/60 p-4">
          <div className="mb-2 flex items-center gap-2 text-emerald-400">
            <CircleCheckBig className="h-4 w-4" />

            <span className="text-sm font-semibold">Connected</span>
          </div>

          <p className="text-sm font-medium text-white">Customer Dashboard</p>

          <p className="mt-1 text-xs text-slate-400">ONDC Mobility Network</p>
        </div>
      </div>
    </aside>
  );
}
