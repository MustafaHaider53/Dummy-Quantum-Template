import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usePortfolio } from "@/hooks/usePortfolio";
import { PropertyDetails } from "@/components/PropertyDetails/PropertyDetails";
import { Loader2 } from "lucide-react";
import type { getPropertyDetailResponse } from "@/services/portfolioServices";

const PropertyDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { getPropertyDetail } = usePortfolio();
  const [property, setProperty] = useState<getPropertyDetailResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [propertyImage, setPropertyImage] = useState<string>("");
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const loadGoogleMapsScript = () => {
      if (window.google && window.google.maps) {
        setMapLoaded(true);
        return;
      }

      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      if (!apiKey) {
        console.error("Google Maps API key not found");
        return;
      }

      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;

      script.onload = () => {
        setMapLoaded(true);
      };

      script.onerror = () => {
        console.error("Failed to load Google Maps script");
      };

      document.head.appendChild(script);
    };

    loadGoogleMapsScript();
  }, []);

  useEffect(() => {
    const fetchPropertyDetails = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const response = await getPropertyDetail(id);
        if (response) {
          setProperty(response);

          // Fetch property image and initialize map
          if (mapLoaded && response.address) {
            fetchPropertyImageAndMap(response.address);
          }
        }
      } catch (error) {
        console.error("Error fetching property details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (mapLoaded) {
      fetchPropertyDetails();
    }
  }, [id, getPropertyDetail, mapLoaded]);

  const fetchPropertyImageAndMap = async (address: string) => {
    if (!window.google || !window.google.maps) return;

    const service = new google.maps.places.PlacesService(
      document.createElement("div")
    );

    // Search for the place
    const request = {
      query: address,
      fields: ["name", "geometry", "photos", "formatted_address", "place_id"],
    };

    service.findPlaceFromQuery(request, (results, status) => {
      if (
        status === google.maps.places.PlacesServiceStatus.OK &&
        results &&
        results[0]
      ) {
        const place = results[0];

        // Get place details for photos
        if (place.place_id) {
          service.getDetails(
            {
              placeId: place.place_id,
              fields: ["photos", "geometry"],
            },
            (placeDetails, detailsStatus) => {
              if (
                detailsStatus === google.maps.places.PlacesServiceStatus.OK &&
                placeDetails
              ) {
                // Get first photo if available
                if (placeDetails.photos && placeDetails.photos.length > 0) {
                  const photoUrl = placeDetails.photos[0].getUrl({
                    maxWidth: 800,
                    maxHeight: 600,
                  });
                  setPropertyImage(photoUrl);
                }

                // Initialize map
                if (placeDetails.geometry?.location) {
                  initializeMap(placeDetails.geometry.location);
                }
              }
            }
          );
        }
      }
    });
  };

  const initializeMap = (location: google.maps.LatLng) => {
    const mapElement = document.getElementById("property-map");
    if (!mapElement) return;

    const map = new google.maps.Map(mapElement, {
      center: location,
      zoom: 15,
      mapTypeControl: true,
      streetViewControl: true,
      fullscreenControl: true,
    });

    // Add marker
    new google.maps.Marker({
      position: location,
      map: map,
      title: property?.address || "Property Location",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primaryBrown" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg text-gray-500 dark:text-gray-400">
          Property not found
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Property Details Card */}
      <PropertyDetails
        image={
          propertyImage ||
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop"
        }
        address={property.address || "N/A"}
        bedrooms={property.beds || 0}
        bathrooms={property.baths || 0}
        landSize={property.land_size || 0}
        buildSize={0} // You might need to add this field to your API
        type={property.property_type || "N/A"}
        yearBuilt={property.year_built || 0}
      />

      {/* Google Map */}
      <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
        <h2 className="text-secondaryBlack dark:text-white font-semibold text-base sm:text-xl mb-4">
          Property Location
        </h2>
        <div
          id="property-map"
          className="w-full h-[400px] rounded-lg"
          style={{ minHeight: "400px" }}
        />
        {!mapLoaded && (
          <div className="flex justify-center items-center h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-primaryBrown" />
          </div>
        )}
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Purchase Price
          </h3>
          <p className="text-2xl font-bold text-secondaryBlack dark:text-white">
            ${property.purchase_price?.toLocaleString() || "0"}
          </p>
        </div>

        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Current Value
          </h3>
          <p className="text-2xl font-bold text-secondaryBlack dark:text-white">
            ${property.current_value?.toLocaleString() || "0"}
          </p>
        </div>

        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Total Equity
          </h3>
          <p className="text-2xl font-bold text-primaryBrown">
            ${property.total_equity?.toLocaleString() || "0"}
          </p>
        </div>

        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Weekly Rent
          </h3>
          <p className="text-2xl font-bold text-secondaryBlack dark:text-white">
            ${property.weekly_rent?.toLocaleString() || "0"}
          </p>
        </div>

        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Rental Yield
          </h3>
          <p className="text-2xl font-bold text-secondaryBlack dark:text-white">
            {property.rental_yield?.toFixed(2) || "0"}%
          </p>
        </div>

        <div className="bg-white dark:bg-lightBlack p-4 rounded-lg shadow-sm">
          <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            Cashflow (PA)
          </h3>
          <p
            className={`text-2xl font-bold ${
              (property.cashflow_pa || 0) >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            ${property.cashflow_pa?.toLocaleString() || "0"}
          </p>
        </div>
      </div>

      {/* Loan Details */}
      <div className="bg-white dark:bg-lightBlack p-6 rounded-lg shadow-sm">
        <h2 className="text-secondaryBlack dark:text-white font-semibold text-lg mb-4">
          Loan Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Loan Amount
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.loan_amount?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Interest Rate
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              {property.interest_rate || "0"}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Loan Term
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              {property.loan_term || "0"} years
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Borrowable Equity (80% LVR)
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.borrowable_equity_80_lvr?.toLocaleString() || "0"}
            </p>
          </div>
        </div>
      </div>

      {/* Growth Metrics */}
      <div className="bg-white dark:bg-lightBlack p-6 rounded-lg shadow-sm">
        <h2 className="text-secondaryBlack dark:text-white font-semibold text-lg mb-4">
          Growth Metrics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Growth Since Purchase
            </p>
            <p className="text-lg font-semibold text-green-600">
              ${property.growth_since_purchase?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Compound Growth Rate (PA)
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              {property.compound_growth_rate_pa?.toFixed(2) || "0"}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Annual Growth
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              {property.annual_growth || "0"}%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Vacancy Rate
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              {property.vacancy_rate || "0"}%
            </p>
          </div>
        </div>
      </div>

      {/* Expenses */}
      <div className="bg-white dark:bg-lightBlack p-6 rounded-lg shadow-sm">
        <h2 className="text-secondaryBlack dark:text-white font-semibold text-lg mb-4">
          Annual Expenses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Council Rates
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.council_rate?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Water Rates
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.water_rate?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Insurance
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.insurance_rate?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Property Management
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.property_management?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Maintenance Reserve
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.maintenance_reserve?.toLocaleString() || "0"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Strata Fees
            </p>
            <p className="text-lg font-semibold text-secondaryBlack dark:text-white">
              ${property.strata_fee?.toLocaleString() || "0"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;
