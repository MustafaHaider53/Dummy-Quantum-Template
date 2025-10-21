import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import propertyImg from "@/assets/dashboard/property.svg";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "@/hooks/usePortfolio";
import { portfolioStore } from "@/store/portfolioStore";
import { Dot, Trash2 } from "lucide-react";
import { currencyFormat } from "@/utils/helperfunctions";
import { useState } from "react";
import { ConfirmDialog } from "@/modals/Confirm/ConfirmDialog";
import type { PropertyRecord } from "@/services/portfolioServices";
import Skeleton from "react-loading-skeleton";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import { Button } from "../ui/button";

export const Property = () => {
  const { theme } = useTheme();
  const { deletePropertybyID } = usePortfolio();
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyRecord | null>(null);
  const properties = portfolioStore((state) => state.properties);
  const navigate = useNavigate();

  const onDelete = (id: string) => {
    deletePropertybyID(id);
  };

  const PropertySkeleton = () => (
    <div className="flex items-center justify-between px-2 py-3 ">
      <div className="flex w-full gap-2">
        <Skeleton
          className="w-16 h-16 rounded"
          baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
          highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
        />
        <div className="flex flex-col gap-2 w-full">
          <Skeleton
            className="h-4 w-1/2"
            baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
            highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
          />
          <Skeleton
            className="h-3 w-1/3"
            baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
            highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
          />
          <div className="flex gap-2 mt-2">
            <Skeleton
              className="h-4 w-16 rounded-full"
              baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
              highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
            />
            <Skeleton
              className="h-4 w-20 rounded-full"
              baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
              highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
            />
            <Skeleton
              className="h-4 w-24 rounded-full"
              baseColor={theme === "light" ? "#E5E7EB" : "#374151"}
              highlightColor={theme === "light" ? "#F3F4F6" : "#4B5563"}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="col-span-3 sm:col-span-3 lg:col-span-2 bg-white dark:bg-lightBlack rounded-md shadow-md p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-2 text-secondaryBlack dark:text-white">
          <h3 className="text-base sm:text-2xl font-semibold w-full flex-wrap">
            Latest Properties{" "}
            <span className="text-primaryBrown">
              ({properties?.length?.toString().padStart(2, "0")})
            </span>
          </h3>
          <div className="flex justify-end items-center gap-1 w-full">
            <Label
              htmlFor="map-view"
              className="text-sm sm:text-base font-medium text-secondaryBlack dark:text-white"
            >
              Map View:
            </Label>
            <Switch className="cursor-pointer" id="map-view" />
          </div>
        </div>

        {/* Conditional Rendering */}
        {!properties ? (
          // Skeletons while loading
          Array.from({ length: 3 }).map((_, idx) => (
            <PropertySkeleton key={idx} />
          ))
        ) : properties.length === 0 ? (
          <div className="text-center text-sm text-primaryGray1 dark:text-white py-6">
            <p>No properties yet.</p>
          </div>
        ) : (
          // Property Cards
          [...properties].reverse().map((property, idx) => (
            <Card
              onClick={() => {
                navigate(`/dashboard/portfolio/property/${property.id}`);
              }}
              key={idx}
              className="flex items-center justify-between px-2 py-3 mb-4 bg-card hover:bg-card/80 dark:bg-upperBlack dark:border-none cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 w-full">
                <div className="flex items-start w-full">
                  <img
                    src={propertyImg}
                    alt="property"
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div className="w-full flex flex-col mx-2 my-auto">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row justify-between items-start w-full mx-1">
                        <div className="flex flex-col w-full">
                          <h4 className="font-medium text-base sm:text-xl text-secondaryBlack dark:text-white">
                            {property.address!}
                          </h4>
                          <p className="text-xs sm:text-base text-dimSecondaryBlack dark:text-white flex items-center">
                            {currencyFormat(property.current_value!)}
                            <Dot />
                            <span>{property.beds} bed</span>
                            <Dot />
                            <span>{property.baths} bath</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end w-full sm:w-auto md:w-full gap-2">
                  <div className="text-xs sm:text-sm text-center bg-dimBrown dark:bg-primaryBrown text-white px-4 w-[110px] py-1 rounded-md">
                    {property.property_type}
                  </div>
                  <Button
                    className="text-sm text-center bg-dimBrown dark:bg-primaryBrown hover:bg-dimBrown/80 cursor-pointer text-white px-4 w-[110px] py-1 rounded-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProperty(property);
                    }}
                  >
                    <Trash2 className="w-8 text-red-500" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!selectedProperty}
        toggleButton={() => setSelectedProperty(null)}
        onConfirm={() => {
          if (selectedProperty) {
            onDelete(selectedProperty.id!);
            setSelectedProperty(null);
          }
        }}
        title="Are you sure?"
      />
    </>
  );
};
