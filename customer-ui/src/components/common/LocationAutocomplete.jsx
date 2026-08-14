import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

import { Input } from "@/components/ui/input";
import { searchLocations } from "@/services/api/locationApi";

function LocationAutocomplete({ placeholder, value, onSelect }) {
  const [searchText, setSearchText] = useState(value?.name || "");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);
  const skipNextSearch = useRef(false);

  useEffect(() => {
    setSearchText(value?.name || "");
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (skipNextSearch.current) {
      skipNextSearch.current = false;
      return;
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (searchText.trim().length < 3) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);

      try {
        const results = await searchLocations(searchText);
        setSuggestions(results);
        setShowDropdown(results.length > 0);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(debounceRef.current);
  }, [searchText]);

  function handleSelect(location) {
    skipNextSearch.current = true;

    setSearchText(location.name);
    setSuggestions([]);
    setShowDropdown(false);

    onSelect(location);
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <Input
          type="text"
          placeholder={placeholder}
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            onSelect(null);
          }}
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowDropdown(true);
            }
          }}
          className="pr-12"
        />

        {loading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          </div>
        )}
      </div>

      {showDropdown && (
        <div
          className="
            mt-3
            w-full
            max-h-48
            overflow-y-auto
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-xl
            "
        >
          {suggestions.length > 0
            ? suggestions.map((location) => (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => handleSelect(location)}
                  className="
                  flex
                  w-full
                  items-start
                  gap-3
                  border-b
                  border-slate-100
                  px-4
                  py-3
                  text-left
                  transition-colors
                  hover:bg-emerald-50
                  last:border-b-0
                "
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium text-slate-800">
                      {location.name}
                    </div>

                    <div className="truncate text-sm text-slate-500">
                      {location.city}
                      {location.state ? `, ${location.state}` : ""}
                    </div>
                  </div>
                </button>
              ))
            : !loading &&
              searchText.trim().length >= 3 && (
                <div className="p-5 text-center text-sm text-slate-500">
                  No matching locations found Try another area or landmark.
                </div>
              )}
        </div>
      )}
    </div>
  );
}

export default LocationAutocomplete;
