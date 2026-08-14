import mapBackground from "../../../assets/images/map-background.png";

export default function MapBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Map Image */}
      <img
        src={mapBackground}
        alt="Map Background"
        className="h-full w-full object-cover"
      />

      {/* Light Overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />

      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/40 to-transparent" />
    </div>
  );
}
