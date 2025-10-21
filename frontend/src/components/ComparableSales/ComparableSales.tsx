interface ComparableSale {
  address: string;
  bedrooms: number;
  bathrooms: number;
  landSize: number; // in sqm
  distance: string;
  price: string;
  soldDate: string;
  matchPercentage: number;
}

const comparableSalesData: ComparableSale[] = [
  {
    address: "38 Wallaby Way, Sydney",
    bedrooms: 4,
    bathrooms: 2,
    landSize: 620,
    distance: "0.3km",
    price: "$850,000",
    soldDate: "15 days ago",
    matchPercentage: 95,
  },
  {
    address: "36 Wallaby Way, Sydney",
    bedrooms: 4,
    bathrooms: 2,
    landSize: 630,
    distance: "0.3km",
    price: "$855,000",
    soldDate: "12 days ago",
    matchPercentage: 96,
  },
  {
    address: "34 Wallaby Way, Sydney",
    bedrooms: 4,
    bathrooms: 2,
    landSize: 610,
    distance: "0.3km",
    price: "$845,000",
    soldDate: "18 days ago",
    matchPercentage: 94,
  },
];

export const ComparableSales = () => {
  return (
    <div className="bg-white dark:bg-lightBlack px-4 py-8 rounded-lg shadow-sm">
      <h3 className="text-base sm:text-xl text-secondaryBlack dark:text-white font-semibold mb-4">
        Comparable Sales
      </h3>

      {comparableSalesData.map((sale, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row justify-between sm:items-center border rounded-md p-4 my-4 min-w-[120px]"
        >
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm dark:text-white text-se font-medium ">
              {sale.address}
            </p>

            <p className="text-[10px] sm:text-xs  text-dimSecondaryBlack dark:text-white">
              {sale.bedrooms} bed • {sale.bathrooms} bath • {sale.landSize} sqm
            </p>
            <p className="text-xs text-white bg-primaryBrown rounded-full w-[120px] text-center py-1">
              Distance: {sale.distance}
            </p>
          </div>
          <div className="flex flex-col my-2 sm:my-0 items-end gap-1">
            <p className="font-medium text-secondaryBlack  dark:text-white">
              {sale.price}
            </p>
            <p className="text-[10px] text-secondaryBlack dark:text-white">
              Sold {sale.soldDate}
            </p>
            <span className="text-[10px] bg-primaryGreen text-white px-3 py-0.5 rounded-full w-[100px] text-center">
              {sale.matchPercentage}% Match
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
