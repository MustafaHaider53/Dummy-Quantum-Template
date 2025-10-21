import { Button } from "@/components/ui/button";
import property from "@/assets/dashboard/PropertyImgaes.png";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { usePortfolio } from "@/hooks/usePortfolio";
import type { getPropertyDetailResponse } from "@/services/portfolioServices";
import { currencyFormat } from "@/utils/helperfunctions";
import { DialogBox } from "@/components/Dialog/Dialog";
import { AddProperty } from "@/modals/AddProperty/AddProperty";

export default function PropertyDetailsPage() {
  const { Bed, Timer, Home, Bath, Car } = dashboardIcons;
  const { id } = useParams<{ id: string }>();
  const { properties, getPropertyDetail } = usePortfolio();
  const [propertyDetail, setPropertyDetail] = useState<
    getPropertyDetailResponse | undefined
  >();
  const [propertyModal, setPropertyModal] = useState(false);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      if (id) {
        const detail = await getPropertyDetail(id);
        setPropertyDetail(detail);
      }
    };
    fetchPropertyDetail();
  }, [id, properties]);
  const handleEditProperty = () => {
    setPropertyModal(true);
  };
  return (
    <>
      <div className="py-6 space-y-8">
        {/* Top Section */}

        <div className="flex flex-col lg:flex-row items-start gap-3">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col order-2 lg:order-1">
            <img
              src={property}
              alt="Main"
              className="w-full object-cover rounded-xl"
            />
            <div
              className="flex overflow-x-auto my-2  gap-2 h-32 
                  [&::-webkit-scrollbar]:h-2 
                  [&::-webkit-scrollbar-track]:bg-gray-200 
                  [&::-webkit-scrollbar-thumb]:bg-gray-400 
                  [&::-webkit-scrollbar-thumb]:rounded-full"
            >
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={property}
                  alt={`Preview ${i}`}
                  className="flex-1 object-cover rounded-xl h-22"
                />
              ))}
            </div>
            <div className="ml-2">
              <p className="flex text-sm items-center gap-2 text-dimSecondaryBlack">
                <Timer /> 06thJune, 2023
              </p>
            </div>
          </div>
          <div className="flex flex-col w-full lg:w-1/2 order-1 lg:order-2">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-lg sm:text-2xl text-secondaryBlack dark:text-white font-semibold">
                  {propertyDetail?.address}
                </h1>
                <div className="flex items-center text-primaryGray1 dark:text-white text-xs sm:text-sm mt-2 flex-wrap gap-3">
                  <span className="flex items-center gap-1">
                    <span className="text-primaryBrown">
                      <Home />
                    </span>{" "}
                    {propertyDetail?.property_type === "RESIDENTIAL"
                      ? "House"
                      : "Commercial"}{" "}
                    <div className="borer border-r-2 h-5 ml-2 border-primaryYellow"></div>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-primaryBrown">
                      <Bed />
                    </span>{" "}
                    {propertyDetail?.beds} beds
                    <div className="borer border-r-2 h-5 ml-2 border-primaryYellow"></div>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-primaryBrown">
                      <Bath />
                    </span>{" "}
                    {propertyDetail?.baths} baths
                    <div className="borer border-r-2 h-5 ml-2 border-primaryYellow"></div>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-primaryBrown">
                      <Car />
                    </span>{" "}
                    {propertyDetail?.cars} cars
                    <div className="borer border-r-2 h-5 ml-2 border-primaryYellow lg:hidden"></div>
                  </span>
                </div>
              </div>
              <Button
                onClick={handleEditProperty}
                className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/80 cursor-pointer sm:text-sm py-4 sm:py-5"
              >
                Edit Property
              </Button>
            </div>
            <div className="max-w-2xl text-primaryGray1 dark:text-white">
              <div className="flex items-center">
                <h2 className="text-sm sm:text-base text-secondaryBlack dark:text-white font-medium pb-2 my-4">
                  Property Details - Investment
                </h2>
                <div className="flex-1 border-b border-gray-300 dark:border-white/20 ml-4 mb-4"></div>
              </div>
              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between ">
                  <span>Purchase Price</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.purchase_price!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Current Price</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.current_value!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Growth Since Purchase</span>
                  <span className="font-medium">
                    {propertyDetail?.growth_since_purchase}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Compound Growth Rate PA</span>
                  <span className="font-medium">
                    {propertyDetail?.compound_growth_rate_pa}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Current Loan</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.loan_amount!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Loan to Value Ratio</span>
                  <span className="font-medium">
                    {(
                      propertyDetail?.loan_amount! /
                      propertyDetail?.current_value!
                    ).toFixed(1)}
                    %
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Equity</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.total_equity!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Borrowable Equity 80% LVR</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.borrowable_equity_80_lvr!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Income PA</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.income_pa!)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Expenses PA</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.expense_pa!)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Cashflow PA</span>
                  <span className="font-medium">
                    {currencyFormat(propertyDetail?.cashflow_pa!)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Property Details - Investment */}
        <div className="space-y-8 px-0 sm:p-3">
          {/* Property Details */}
          <div>
            <div className="flex items-center flex-wrap ">
              <h2 className="text-sm sm:text-base text-secondaryBlack dark:text-white font-medium pb-2 mb-4">
                Property Details - Investment
              </h2>
              <div className="flex-1 border-b border-gray-300 dark:border-white/20 ml-4 mb-4"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-primaryGray1 dark:text-white text-xs">
              <div className="rounded-lg border flex flex-col justify-center text-center  bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Land size</p>
                <p>{propertyDetail?.land_size}</p>
              </div>

              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Year Build</p>
                <p>{propertyDetail?.year_built}</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Building Type</p>
                <p>{propertyDetail?.property_type}</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Renovation Budget</p>
                <p>{propertyDetail?.renovation_budget}</p>
              </div>
            </div>
          </div>

          {/* Loan Details */}
          <div>
            <div className="flex items-center">
              <h2 className="text-sm sm:text-base text-secondaryBlack dark:text-white font-medium pb-2 mb-4">
                Loan Details
              </h2>
              <div className="flex-1 border-b border-gray-300 ml-4 mb-4 dark:border-white/20"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-xs text-primaryGray1 dark:text-white">
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Interest Rate</p>
                <p>{propertyDetail?.interest_rate}%</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Loan Type</p>
                <p>N/A</p>
              </div>
            </div>
          </div>

          {/* Rental Details */}
          <div>
            <div className="flex items-center">
              <h2 className="text-sm sm:text-base text-secondaryBlack dark:text-white font-medium pb-2 mb-4">
                Rental Details
              </h2>
              <div className="flex-1 border-b border-gray-300 ml-4 mb-4 dark:border-white/20"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-xs text-primaryGray1 dark:text-white">
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Agency</p>
                <p>Quantum Rentals</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Management Percentage</p>
                <p>{propertyDetail?.property_management}%</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Rental Income</p>
                <p>{currencyFormat(propertyDetail?.rental_income!)}</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Rental Yield</p>
                <p>{propertyDetail?.rental_yield}%</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Yield On Loan Amount</p>
                <p>{propertyDetail?.yield_on_loan_amount}%</p>
              </div>
              <div className="rounded-lg border flex flex-col justify-center p-4 text-center bg-lightWhite dark:bg-upperBlack dark:border-0">
                <p>Yield On Purchase Price</p>
                <p>{propertyDetail?.yield_on_purchase_price}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="px-3">
          <div className="my-2">
            <h2 className="text-sm sm:text-base font-medium text-secondaryBlack dark:text-white">
              Location
            </h2>
          </div>

          <div className="w-full h-85 rounded-xl overflow-hidden">
            <iframe
              src="https://maps.google.com/maps?q=Sydney&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <DialogBox
        title="Edit Property"
        isOpen={propertyModal}
        showCloseButton={true}
        toggleButton={() => {
          setPropertyModal(false);
        }}
      >
        <AddProperty
          id={id}
          toggleButton={() => setPropertyModal(false)}
        ></AddProperty>
      </DialogBox>
    </>
  );
}
