import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="pt-[72px]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-8 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
