import { useState, useEffect, useRef } from "react";
import { InputField } from "@/components/InputField/InputField";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";

interface PropertyAddressProps {
  onChange: (value: string) => void;
  value: string;
}

export const PropertyAddress = ({ onChange, value }: PropertyAddressProps) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { isLoaded, searchPlaces, getPlaceDetails } = useGoogleMaps();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    onChange(query);

    // Clear previous debounce timer
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!isLoaded) {
      console.warn("Google Maps not loaded yet");
      return;
    }

    // Debounce the search
    if (query.length > 2) {
      debounceRef.current = setTimeout(() => {
        searchPlaces(query, (results) => {
          setSuggestions(results);
          setIsOpen(results.length > 0);
        });
      }, 300);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSelectAddress = (place: any) => {
    // Get full details for the selected place
    getPlaceDetails(place.place_id, (details) => {
      if (details) {
        onChange(details.formatted_address);
        setSuggestions([]);
        setIsOpen(false);
      }
    });
  };

  return (
    <div className="relative flex flex-col col-span-2" ref={dropdownRef}>
      <InputField
        id="address"
        label="Property Address"
        value={value}
        onChange={handleChange}
        placeholder="Start typing an address..."
        className="focus:outline-none dark:bg-gray-800 dark:text-white text-gray-800 border border-gray-300 dark:border-gray-700 rounded-md py-2 px-4"
        autoComplete="off"
      />
      {!isLoaded && (
        <p className="text-xs text-gray-500 mt-1">Loading Google Maps...</p>
      )}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute bg-white dark:bg-gray-800 w-full border border-gray-300 dark:border-gray-700 rounded-lg mt-2 z-50 shadow-lg max-h-60 overflow-y-auto top-full left-0">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded-lg transition-colors"
              onClick={() => handleSelectAddress(item)}
            >
              <div className="font-medium text-sm dark:text-white">
                {item.structured_formatting.main_text}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {item.structured_formatting.secondary_text}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
