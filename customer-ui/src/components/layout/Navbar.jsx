import {
  Bell,
  CircleHelp,
  Clock3,
  Menu,
  CarFront,
  UserCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 shadow-sm">
            <CarFront className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              ONDC Ride
            </h1>
            <p className="text-xs text-slate-500">
              Book rides across ONDC providers
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          <Link
            to="/history"
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900"
          >
            <Clock3 className="h-4 w-4" />
            History
          </Link>

          <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900">
            <CircleHelp className="h-4 w-4" />
            Help
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100">
            <Bell className="h-5 w-5" />
          </button>

          <button className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100">
            <UserCircle2 className="h-7 w-7" />
          </button>

          {/* Mobile Menu */}
          <button className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 md:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
