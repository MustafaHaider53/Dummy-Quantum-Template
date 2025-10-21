import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { usePortfolio } from "@/hooks/usePortfolio";
import type {
  addPropertyPayload,
  PropertyType,
  RentalStatus,
} from "@/Types/portfolioTypes";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  propertyFormSchema,
  type PropertyFormSchema,
} from "@/validators/portfolio-validator";
import { PropertyAddress } from "@/components/PropertyAddress/PropertyAddress";
import { useJsApiLoader } from "@react-google-maps/api";
interface props {
  id?: string;
  toggleButton?: () => void;
}

export const AddProperty = ({ id, toggleButton }: props) => {
  const { properties, addProperty, updateProperty } = usePortfolio();
  const isEditMode = !!id;
  const [address, setAddress] = useState("");
  const libraries: "places"[] = ["places"];
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  const {
    control,
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      address: "",
      property_type: undefined,
      beds: undefined,
      baths: undefined,
      cars: undefined,
      year_built: undefined,
      land_size: undefined,
      annual_growth: undefined,
      vacancy_rate: undefined,
      renovation_budget: undefined,
      uplift: undefined,
      yield_adjustment: undefined,
      capital_growth_stretch: undefined,
      purchase_price: undefined,
      current_value: undefined,
      deposit_amount: undefined,
      loan_amount: undefined,
      interest_rate: undefined,
      loan_term: undefined,
      stamp_duty: undefined,
      weekly_rent: undefined,
      rental_status: undefined,
      lease_start_date: "",
      lease_end_date: "",
      council_rate: undefined,
      water_rate: undefined,
      insurance_rate: undefined,
      property_management: undefined,
      maintenance_reserve: undefined,
      strata_fee: undefined,
    },
  });

  useEffect(() => {
    if (isEditMode) {
      const matchedProperty = properties?.find(
        (property) => property.id === id
      );
      if (matchedProperty) {
        reset({
          address: matchedProperty.address ?? "",
          property_type: (matchedProperty.property_type ??
            "RESIDENTIAL") as PropertyType,
          beds: matchedProperty.beds ?? undefined,
          baths: matchedProperty.baths ?? undefined,
          cars: matchedProperty.cars ?? undefined,
          year_built: matchedProperty.year_built ?? 2000,
          land_size: matchedProperty.land_size ?? undefined,
          annual_growth: matchedProperty.annual_growth ?? undefined,
          vacancy_rate: matchedProperty.vacancy_rate ?? undefined,
          renovation_budget: matchedProperty.renovation_budget ?? undefined,
          uplift: matchedProperty.uplift ?? undefined,
          yield_adjustment: matchedProperty.yield_adjustment ?? undefined,
          capital_growth_stretch:
            matchedProperty.capital_growth_stretch ?? undefined,
          purchase_price: matchedProperty.purchase_price ?? undefined,
          current_value: matchedProperty.current_value ?? undefined,
          deposit_amount: matchedProperty.deposit_amount ?? undefined,
          loan_amount: matchedProperty.loan_amount ?? undefined,
          interest_rate: matchedProperty.interest_rate ?? undefined,
          loan_term: matchedProperty.loan_term ?? undefined,
          stamp_duty: matchedProperty.stamp_duty ?? undefined,
          weekly_rent: matchedProperty.weekly_rent ?? undefined,
          rental_status: (matchedProperty.rental_status ??
            "PAID") as RentalStatus,
          lease_start_date: matchedProperty.lease_start_date ?? undefined,
          lease_end_date: matchedProperty.lease_end_date ?? undefined,
          council_rate: matchedProperty.council_rate ?? undefined,
          water_rate: matchedProperty.water_rate ?? undefined,
          insurance_rate: matchedProperty.insurance_rate ?? undefined,
          property_management: matchedProperty.property_management ?? undefined,
          maintenance_reserve: matchedProperty.maintenance_reserve ?? undefined,
          strata_fee: matchedProperty.strata_fee ?? undefined,
        });
        setAddress(matchedProperty.address ?? "");
      }
    }
  }, [isEditMode, properties, id, reset]);

  const onSubmit = (data: PropertyFormSchema) => {
    const payload: addPropertyPayload = {
      ...data,
      year_built: data.year_built === undefined ? "" : String(data.year_built),
      rental_status: data.rental_status as RentalStatus,
    };
    if (!isEditMode) {
      addProperty(payload);
      reset();
      toggleButton?.();
    } else {
      updateProperty(id, payload);
      reset();
      toggleButton?.();
    }
  };

  const handleOnCancel = () => {
    reset();
    toggleButton?.();
  };

  if (!isLoaded) return <p>Loading Google Maps...</p>;

  return (
    <div className="mx-auto bg-white dark:bg-lightBlack dark:border-none">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Property Details */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Property Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Property Address */}
            <PropertyAddress
              value={address}
              onChange={(value, coords) => {
                console.log("Selected Address:", value, coords);
              }}
            />
            {errors.address && (
              <p className="text-red-500 text-sm col-span-2">
                {errors.address.message}
              </p>
            )}

            {/* Property Type */}
            <div className="flex flex-col gap-0.5">
              <Label
                htmlFor="property_type"
                className="text-secondaryBlack mb-2 dark:text-white"
              >
                Property Type
              </Label>
              <Controller
                name="property_type"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value || ""}
                  >
                    <SelectTrigger className="w-full py-6 dark:text-white">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RESIDENTIAL">Residential</SelectItem>
                      <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.property_type && (
                <p className="text-red-500 text-sm">
                  {errors.property_type.message}
                </p>
              )}
            </div>

            {/* Purchase Price */}
            <div className="flex flex-col">
              <InputField
                label="Purchase Price"
                {...register("purchase_price")}
              />
              {errors.purchase_price && (
                <p className="text-red-500 text-sm">
                  {errors.purchase_price.message}
                </p>
              )}
            </div>

            {/* Current Value */}
            <div className="flex flex-col">
              <InputField
                label="Current Value"
                {...register("current_value")}
              />
              {errors.current_value && (
                <p className="text-red-500 text-sm">
                  {errors.current_value.message}
                </p>
              )}
            </div>

            {/* Deposit Amount */}
            <div className="flex flex-col">
              <InputField
                label="Deposit Amount"
                {...register("deposit_amount")}
              />
              {errors.deposit_amount && (
                <p className="text-red-500 text-sm">
                  {errors.deposit_amount.message}
                </p>
              )}
            </div>

            {/* Loan Amount */}
            <div className="flex flex-col">
              <InputField label="Loan Amount" {...register("loan_amount")} />
              {errors.loan_amount && (
                <p className="text-red-500 text-sm">
                  {errors.loan_amount.message}
                </p>
              )}
            </div>

            {/* Interest Rate */}
            <div className="flex flex-col">
              <InputField
                label="Interest Rate (%)"
                {...register("interest_rate")}
              />
              {errors.interest_rate && (
                <p className="text-red-500 text-sm">
                  {errors.interest_rate.message}
                </p>
              )}
            </div>

            {/* Loan Term */}
            <div className="flex flex-col">
              <InputField
                label="Loan Term (years)"
                {...register("loan_term")}
              />
              {errors.loan_term && (
                <p className="text-red-500 text-sm">
                  {errors.loan_term.message}
                </p>
              )}
            </div>

            {/* Annual Growth */}
            <div className="flex flex-col">
              <InputField
                label="Annual Growth (%)"
                {...register("annual_growth")}
              />
              {errors.annual_growth && (
                <p className="text-red-500 text-sm">
                  {errors.annual_growth.message}
                </p>
              )}
            </div>

            {/* Capital Growth Stretch */}
            <div className="flex flex-col">
              <InputField
                label="Capital Growth Stretch"
                {...register("capital_growth_stretch")}
              />
              {errors.capital_growth_stretch && (
                <p className="text-red-500 text-sm">
                  {errors.capital_growth_stretch.message}
                </p>
              )}
            </div>

            {/* Vacancy Rate */}
            <div className="flex flex-col">
              <InputField
                label="Vacancy Rate (%)"
                {...register("vacancy_rate")}
              />
              {errors.vacancy_rate && (
                <p className="text-red-500 text-sm">
                  {errors.vacancy_rate.message}
                </p>
              )}
            </div>

            {/* Uplift */}
            <div className="flex flex-col">
              <InputField label="Uplift" {...register("uplift")} />
              {errors.uplift && (
                <p className="text-red-500 text-sm">{errors.uplift.message}</p>
              )}
            </div>

            {/* Yield Adjustment */}
            <div className="flex flex-col">
              <InputField
                label="Yield Adjustment"
                {...register("yield_adjustment")}
              />
              {errors.yield_adjustment && (
                <p className="text-red-500 text-sm">
                  {errors.yield_adjustment.message}
                </p>
              )}
            </div>

            {/* Land Size */}
            <div className="flex flex-col">
              <InputField label="Land Size (sqm)" {...register("land_size")} />
              {errors.land_size && (
                <p className="text-red-500 text-sm">
                  {errors.land_size.message}
                </p>
              )}
            </div>

            {/* Year Built */}
            <div className="flex flex-col">
              <InputField
                type="number"
                label="Year Built"
                {...register("year_built", { valueAsNumber: true })}
              />
              {errors.year_built && (
                <p className="text-red-500 text-sm">
                  {errors.year_built.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Renovation */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Renovation & Uplift
          </h2>
          <div className="flex flex-col">
            <InputField
              label="Renovation Budget"
              {...register("renovation_budget")}
            />
            {errors.renovation_budget && (
              <p className="text-red-500 text-sm">
                {errors.renovation_budget.message}
              </p>
            )}
          </div>
        </div>

        {/* Financial Details */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Financial Details
          </h2>
          <div className="flex flex-col">
            <InputField label="Stamp Duty" {...register("stamp_duty")} />
            {errors.stamp_duty && (
              <p className="text-red-500 text-sm">
                {errors.stamp_duty.message}
              </p>
            )}
          </div>
        </div>

        {/* Rental Information */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Rental Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <InputField label="Weekly Rent" {...register("weekly_rent")} />
              {errors.weekly_rent && (
                <p className="text-red-500 text-sm">
                  {errors.weekly_rent.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-0.5">
              <Label
                htmlFor="rental_status"
                className="text-secondaryBlack mb-2 dark:text-white"
              >
                Rental Status
              </Label>
              <Controller
                name="rental_status"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value || ""}
                  >
                    <SelectTrigger className="w-full py-6 dark:text-white">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PAID">Paid</SelectItem>
                      <SelectItem value="UNPAID">Unpaid</SelectItem>
                      <SelectItem value="PAST_DUE">Past Due</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.rental_status && (
                <p className="text-red-500 text-sm">
                  {errors.rental_status.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <InputField
                type="date"
                label="Lease Start Date"
                {...register("lease_start_date")}
              />
              {errors.lease_start_date && (
                <p className="text-red-500 text-sm">
                  {errors.lease_start_date.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <InputField
                type="date"
                label="Lease End Date"
                {...register("lease_end_date")}
              />
              {errors.lease_end_date && (
                <p className="text-red-500 text-sm">
                  {errors.lease_end_date.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Expenses */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Expenses & Costs (Annual)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <InputField label="Council Rate" {...register("council_rate")} />
              {errors.council_rate && (
                <p className="text-red-500 text-sm">
                  {errors.council_rate.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField label="Water Rate" {...register("water_rate")} />
              {errors.water_rate && (
                <p className="text-red-500 text-sm">
                  {errors.water_rate.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField label="Insurance" {...register("insurance_rate")} />
              {errors.insurance_rate && (
                <p className="text-red-500 text-sm">
                  {errors.insurance_rate.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField
                label="Property Management"
                {...register("property_management")}
              />
              {errors.property_management && (
                <p className="text-red-500 text-sm">
                  {errors.property_management.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField
                label="Maintenance Reserve"
                {...register("maintenance_reserve")}
              />
              {errors.maintenance_reserve && (
                <p className="text-red-500 text-sm">
                  {errors.maintenance_reserve.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField label="Strata Fee" {...register("strata_fee")} />
              {errors.strata_fee && (
                <p className="text-red-500 text-sm">
                  {errors.strata_fee.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Property Features */}
        <div>
          <h2 className="text-md text-secondaryBlack dark:text-white font-semibold mb-2">
            Property Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col">
              <InputField label="Bedrooms" {...register("beds")} />
              {errors.beds && (
                <p className="text-red-500 text-sm">{errors.beds.message}</p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField label="Bathrooms" {...register("baths")} />
              {errors.baths && (
                <p className="text-red-500 text-sm">{errors.baths.message}</p>
              )}
            </div>
            <div className="flex flex-col">
              <InputField label="Car Spaces" {...register("cars")} />
              {errors.cars && (
                <p className="text-red-500 text-sm">{errors.cars.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-2 w-full mt-6">
          <Button
            type="button"
            variant="outline"
            className="w-full md:w-1/2 text-sm sm:text-base border-primaryBrown text-primaryBrown hover:bg-primaryBrown/10 py-4 sm:py-6 rounded-xl cursor-pointer hover:text-primaryBrown dark:text-white dark:bg-transparent"
            onClick={handleOnCancel}
          >
            Cancel
          </Button>
          <Button
            disabled={isSubmitting}
            type="submit"
            className="w-full md:w-1/2 text-sm sm:text-base bg-primaryBrown hover:bg-primaryBrown/80 py-4 sm:py-6 rounded-xl cursor-pointer text-white"
          >
            {isEditMode ? "Update" : "Save"}
          </Button>
        </div>
      </form>
    </div>
  );
};
