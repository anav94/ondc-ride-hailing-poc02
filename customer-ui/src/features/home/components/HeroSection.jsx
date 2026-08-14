import SearchCard from "../../../components/common/SearchCard/SearchCard";
import MapBackground from "./MapBackground";
import RouteOverlay from "./RouteOverlay";
import EtaCard from "./EtaCard";
import MapControls from "./MapControls";

export default function HeroSection() {
  return (
    <section className="relative h-[720px] w-full overflow-hidden rounded-[32px] bg-gray-100 shadow-xl">
      {/* Map Background */}
      <MapBackground />

      {/* Route Overlay */}
      <RouteOverlay />

      {/* Search Card */}
      <div className="absolute left-8 top-8 z-20">
        <SearchCard />
      </div>

      {/* ETA Card */}
      <EtaCard />

      {/* Map Controls */}
      <MapControls />
    </section>
  );
}
