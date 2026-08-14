import { Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SearchButton({ loading, onClick }) {
  return (
    <Button
      className="mt-4 h-12 w-full rounded-xl text-base font-semibold"
      disabled={loading}
      onClick={onClick}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Searching...
        </>
      ) : (
        <>
          <Search className="mr-2 h-5 w-5" />
          Find Ride
        </>
      )}
    </Button>
  );
}
