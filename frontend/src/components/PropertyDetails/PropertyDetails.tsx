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
    <div className="bg-white p-4 rounded-lg shadow-sm ">
      <h2 className="text-secondaryBlack font-semibold text-md my-2">
        Property Details
      </h2>
      <img
        src={image}
        className="rounded-md w-full object-cover my-4"
        alt="Property"
      />
      <div className="text-sm text-gray-600 space-y-4">
        <Label htmlFor="terms" className="text-xs">
          Address
        </Label>
        <p className="font-medium text-secondaryBlack">{address}</p>
        <div className="grid grid-cols-2 space-y-6 gap-2">
          <div>
            <Label className="text-xs">Bedrooms</Label>
            <p className="text-secondaryBlack font-medium">{bedrooms}</p>
          </div>
          <div>
            <Label className="text-xs">Bathrooms</Label>
            <p className="text-secondaryBlack font-medium">{bathrooms}</p>
          </div>
          <div>
            <Label className="text-xs">Land Size</Label>
            <p className="text-secondaryBlack font-medium">{landSize} sqm</p>
          </div>
          <div>
            <Label className="text-xs">Building Size</Label>
            <p className="text-secondaryBlack font-medium ">{buildSize}</p>
          </div>
          <div>
            <Label className="text-xs">Property</Label>
            <p className="text-secondaryBlack font-medium">{type}</p>
          </div>
          <div>
            <Label className="text-xs">Year Built</Label>
            <p className="text-secondaryBlack font-medium ">{yearBuilt}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
