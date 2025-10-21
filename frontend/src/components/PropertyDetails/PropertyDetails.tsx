import { Label } from "@radix-ui/react-label";

interface PropertyDetailsProps {
  image?: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  landSize: number; // sqm
  buildSize: number; // sqm
  type: string;
  yearBuilt: number;
}

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({
  image,
  address,
  bedrooms,
  bathrooms,
  landSize,
  buildSize,
  type,
  yearBuilt,
}) => {
  return (
    <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm ">
      <h2 className="text-secondaryBlack dark:text-white font-semibold text-base sm:text-xl my-2">
        Property Details
      </h2>
      <img
        src={image}
        className="rounded-md w-full object-cover my-4"
        alt="Property"
      />
      <div className="text-sm text-label space-y-4">
        <Label htmlFor="terms" className="text-xs dark:text-white">
          Address
        </Label>
        <p className="font-medium text-secondaryBlack dark:text-white">
          {address}
        </p>
        <div className="grid grid-cols-2 space-y-6 gap-2">
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Bedrooms
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium">
              {bedrooms}
            </p>
          </div>
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Bathrooms
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium">
              {bathrooms}
            </p>
          </div>
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Land Size
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium">
              {landSize} sqm
            </p>
          </div>
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Building Size
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium ">
              {buildSize}
            </p>
          </div>
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Property
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium">
              {type}
            </p>
          </div>
          <div>
            <Label className="text-xs dark:text-white font-normal">
              Year Built
            </Label>
            <p className="text-secondaryBlack dark:text-white font-medium ">
              {yearBuilt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
