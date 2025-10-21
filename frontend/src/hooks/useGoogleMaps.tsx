// import { useEffect, useState } from "react";

// interface PlaceResult {
//   place_id: string;
//   description: string;
//   structured_formatting: {
//     main_text: string;
//     secondary_text: string;
//   };
// }

// interface PlaceDetails {
//   name: string;
//   formatted_address: string;
//   geometry: {
//     location: {
//       lat: number;
//       lng: number;
//     };
//   };
//   photos?: google.maps.places.PlacePhoto[];
// }

// export const useGoogleMaps = () => {
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [autocompleteService, setAutocompleteService] =
//     useState<google.maps.places.AutocompleteService | null>(null);
//   const [placesService, setPlacesService] =
//     useState<google.maps.places.PlacesService | null>(null);

//   // Load Google Maps Script
//   useEffect(() => {
//     const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

//     if (!apiKey) {
//       console.error("Google Maps API key not found");
//       return;
//     }

//     const script = document.createElement("script");
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
//     script.async = true;
//     script.defer = true;

//     script.onload = () => {
//       setIsLoaded(true);
//       setAutocompleteService(new google.maps.places.AutocompleteService());

//       const div = document.createElement("div");
//       setPlacesService(new google.maps.places.PlacesService(div));
//     };

//     script.onerror = () => {
//       console.error("Failed to load Google Maps script.");
//     };

//     document.head.appendChild(script);

//     return () => {
//       document.head.removeChild(script);
//     };
//   }, []);

//   // Search for places
//   const searchPlaces = (
//     input: string,
//     callback: (results: PlaceResult[]) => void
//   ) => {
//     if (!autocompleteService || !input) {
//       callback([]);
//       return;
//     }

//     autocompleteService.getPlacePredictions(
//       {
//         input,
//         types: ["address"],
//         componentRestrictions: { country: "au" }, // Restricting to Australia
//       },
//       (predictions, status) => {
//         if (
//           status === google.maps.places.PlacesServiceStatus.OK &&
//           predictions
//         ) {
//           callback(predictions as PlaceResult[]);
//         } else {
//           callback([]);
//         }
//       }
//     );
//   };

//   // Get details for a place
//   const getPlaceDetails = (
//     placeId: string,
//     callback: (details: PlaceDetails | null) => void
//   ) => {
//     if (!placesService) {
//       callback(null);
//       return;
//     }

//     placesService.getDetails(
//       {
//         placeId,
//         fields: ["name", "formatted_address", "geometry", "photos"],
//       },
//       (place, status) => {
//         if (status === google.maps.places.PlacesServiceStatus.OK && place) {
//           callback(place as PlaceDetails);
//         } else {
//           callback(null);
//         }
//       }
//     );
//   };

//   // Get the photo URL for a place
//   const getPhotoUrl = (
//     photo: google.maps.places.PlacePhoto,
//     maxWidth = 400
//   ) => {
//     return photo.getUrl({ maxWidth });
//   };

//   return {
//     isLoaded,
//     searchPlaces,
//     getPlaceDetails,
//     getPhotoUrl,
//   };
// };
