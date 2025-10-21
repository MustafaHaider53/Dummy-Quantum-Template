import { useState } from "react";
import { InputField } from "@/components/InputField/InputField"; // Same InputField component for styling

// Dummy data to simulate address suggestions
const dummyData = [
  { label: "Sydney, NSW" },
  { label: "Melbourne, VIC" },
  { label: "Brisbane, QLD" },
  { label: "Perth, WA" },
  { label: "Adelaide, SA" },
];

interface PropertyAddressProps {
  onChange: (value: string) => void;
  value: string;
}

export const PropertyAddress = ({ onChange, value }: PropertyAddressProps) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    onChange(query);

    // Simulate a real-time filter to show suggestions
    if (query.length > 2) {
      setSuggestions(
        dummyData.filter((item) =>
          item.label.toLowerCase().includes(query.toLowerCase())
        )
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectAddress = (address: any) => {
    onChange(address.label);
    setSuggestions([]); // Hide suggestions after selection
  };

  return (
    <div className="relative flex flex-col col-span-2">
      <InputField
        id="address"
        label="Property Address"
        value={value}
        onChange={handleChange}
        placeholder="Start typing an address..."
        className="focus:outline-none dark:bg-gray-800 dark:text-white bg-gray-100 text-gray-800 border border-gray-300 dark:border-gray-700 rounded-md py-2 px-4"
      />
      {suggestions.length > 0 && (
        <div className="absolute bg-white dark:bg-gray-800 w-full border border-gray-300 dark:border-gray-700 rounded-lg mt-2 z-10 shadow-lg max-h-120 overflow-y-auto top-full left-0">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className="p-3 cursor-pointer rounded-lg"
              onClick={() => handleSelectAddress(item)}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
