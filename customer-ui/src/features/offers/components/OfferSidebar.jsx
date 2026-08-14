import SecureRideCard from "./SecureRideCard";
import FareIncludesCard from "./FareIncludesCard";
import HelpCard from "./HelpCard";

export default function OfferSidebar() {
  return (
    <aside className="space-y-6">
      <SecureRideCard />
      <FareIncludesCard />
      <HelpCard />
    </aside>
  );
}
