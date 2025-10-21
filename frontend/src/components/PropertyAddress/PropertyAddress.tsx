import { useRef, useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { StandaloneSearchBox } from "@react-google-maps/api";

interface PropertyAddressProps {
  onChange: (value: string, coordinates?: { lat: number; lng: number }) => void;
  value: string;
}

export const PropertyAddress = ({ onChange, value }: PropertyAddressProps) => {
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState(value || "");

  useEffect(() => {
    if (value !== inputValue) {
      setInputValue(value);
    }
  }, [value]);

  const handlePlacesChanged = () => {
    const places = searchBoxRef.current?.getPlaces();
    if (!places || places.length === 0) return;

    const place = places[0];
    const address = place.formatted_address || place.name;
    const lat = place.geometry?.location?.lat();
    const lng = place.geometry?.location?.lng();

    setInputValue(address);
    if (lat && lng) {
      onChange(address, { lat, lng });
      console.log("Address selected:", address, { lat, lng });
    } else {
      onChange(address);
    }
  };

  return (
    <div className="flex flex-col col-span-2">
      <Label
        htmlFor="address"
        className="text-secondaryBlack mb-2 dark:text-white text-xs sm:text-base"
      >
        Property Address
      </Label>

      <StandaloneSearchBox
        onLoad={(ref) => (searchBoxRef.current = ref)}
        onPlacesChanged={handlePlacesChanged}
      >
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Start typing an address..."
          className="w-full h-14 dark:text-white text-black text-sm px-4 py-[10px] rounded-xl border border-gray-300 focus:outline-none focus:border-white placeholder-gray-400 bg-transparent transition duration-200 ease-in-out"
        />
      </StandaloneSearchBox>

      {!import.meta.env.VITE_GOOGLE_MAPS_API_KEY && (
        <p className="text-xs text-red-500 mt-1">
          Google Maps API key is missing. Please add VITE_GOOGLE_MAPS_API_KEY to
          your .env file.
        </p>
      )}
    </div>
  );
};
