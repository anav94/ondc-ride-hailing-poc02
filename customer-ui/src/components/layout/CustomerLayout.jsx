import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="pt-20">
        <div className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
