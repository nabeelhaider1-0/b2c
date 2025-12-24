/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Navbar from "../navbar/Navbar";
import "./HotelListing.css";

import "react-datepicker/dist/react-datepicker.css";
import Footer from "../footer/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import "swiper/css/effect-fade";
import Lottie from "lottie-react";
import hotelLoader from "../../assets/animation/hotelLoader.json";
import HotelLeftFilter from "./HotelLeftFilters/HotelLeftFilter";
import HotelTopFilters from "./HotelTopFilters";
import HotelModifySearch from "./HotelModifySearch";
import HotelListingCards from "./HotelListingCard/HotelListingCards";
import HotelImageGallery from "./HotelModals/HotelImageGallery";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../config/loclStorageUtils";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { HOTELS } from "../../config/constants";
import {
  GoogleMap,
  useLoadScript,
  MarkerF,
  InfoWindowF,
} from "@react-google-maps/api";
import googleMapsStyles from "../Helper/GoogleMaps"; // Import your color schema
// import HotelBreakDownPopup from "./HotelModals/HotelBreakDownPopup";

// Center the map to a default location
const defaultCenter = {
  lat: 28.6139,
  lng: 77.209,
};
const HotelListing = () => {
  const hotelBaseUrl = import.meta.env.VITE_API_HOTELS_BASE_URL;
  const googleMapKey = import.meta.env.VITE_API_GOOGLE_MAP;
  const [hotelTravelers, setHotelTravelers] = useState(() => {
    const savedHotelTravelers = getItemWithExpiry("hotelTravelers");
    // Return saved data if valid, otherwise return default state
    return (
      savedHotelTravelers || {
        rooms: [
          {
            adults: 1,
            children: 0,
            children_ages: [], // Match API format
          },
        ],
      }
    );
  });

  // Update localStorage whenever hotel travelers state changes
  useEffect(() => {
    startTransition(() => {
      setItemWithExpiry("hotelTravelers", hotelTravelers); // Uses default 1 hour TTL
    });
  }, [hotelTravelers]);

  const { searchId } = useParams();
  const [error, setError] = useState(false);

  const [hotelResults, setHotelResults] = useState(null);

  const [loading, setLoading] = useState(false);
  const [isPriceLoading, setIsPriceLoading] = useState(false);
  const [originalHotels, setOriginalHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState(hotelResults);
  const [currencyId, setCurrencyId] = useState(() =>
    localStorage.getItem("selectedCurrencyId")
  );
  useEffect(() => {
    const handleCurrencyChange = () => {
      setCurrencyId(localStorage.getItem("selectedCurrencyId"));
    };
    window.addEventListener("currencyChanged", handleCurrencyChange);
    return () =>
      window.removeEventListener("currencyChanged", handleCurrencyChange);
  }, []);
  const [progress, setProgress] = useState(0); // Progress state
  // Try 3
  useEffect(() => {
    let timeoutId;
    let isMounted = true;
    let seq = 0; // ignore stale responses
    let inFlight = false; // no overlaps
    let didInitOriginal = false; // set originalHotels once

    // // Reset progress to 0 when starting a new search
    setProgress(0); // Reset progress to 0 on new search
    // pick a stable id for de-dup (prefer hotel_search_id, fallback to api+hotel_code)
    const hotelKey = (h) =>
      h?.hotel_search_id ?? `${h?.api || "X"}-${h?.hotel_code || "NA"}`;
    const dedupe = (arr) => {
      const seen = new Set();
      const out = [];
      for (const h of Array.isArray(arr) ? arr : []) {
        const k = hotelKey(h);
        if (!seen.has(k)) {
          seen.add(k);
          out.push(h);
        }
      }
      return out;
    };
    const applyLists = (list, { isFinal = false } = {}) => {
      const clean = dedupe(list);
      // On FINAL completion, nuke first so nothing lingers in the DOM
      if (isFinal) {
        setHotelResults([]);
        setFilteredHotels([]);
      }
      // Always replace with fresh references
      setHotelResults([...clean]);
      setFilteredHotels([...clean]);
      if (!didInitOriginal) {
        setOriginalHotels([...clean]);
        didInitOriginal = true;
      }
    };
    // Update progress logic with functional updates to avoid using the outdated progress state
    const updateProgress = (isCompleted) => {
      setProgress((prev) => {
        if (isCompleted) {
          return 100; // Set progress to 100% when completed
        } else if (prev < 0.01) {
          return Math.min(prev + 0.01, 0.01); // Normal 10% increment for progress < 90%
        } else if (prev < 90) {
          return Math.min(prev + 10, 90); // Normal 10% increment for progress < 90%
        } else if (prev < 98) {
          return Math.min(prev + 2, 98); // Slow progress increase for 90% to 98%
        } else if (prev === 98) {
          return 98; // Keep stuck at 98%
        }
        return prev;
      });
    };
    const fetchOnce = async () => {
      if (inFlight || !isMounted) return null;
      inFlight = true;
      const mySeq = ++seq;
      try {
        const resp = await axios.get(
          `${hotelBaseUrl}hotels/getresults/${searchId}`,
          { params: { currency_id: currencyId } }
        );
        if (!isMounted || mySeq !== seq) return null;
        const list = resp?.data?.data || [];
        const completed = resp?.data?.is_completed === true;
        // Apply: for interim ticks normal, for final tick clear-then-set
        applyLists(list, { isFinal: completed });
        setIsPriceLoading(!completed);
        // Update the progress based on completion
        updateProgress(completed);
        return completed;
      } catch (err) {
        if (isMounted) setError(true);
        console.error("Error fetching hotel results:", err);
        setProgress(0);
        return null;
      } finally {
        if (isMounted) setLoading(false);
        inFlight = false;
      }
    };
    const tick = async () => {
      const completed = await fetchOnce();
      if (!isMounted) return;
      if (completed === false) {
        timeoutId = setTimeout(tick, 1500);
      } else if (completed === true) {
        setIsPriceLoading(false);
        // stop polling
      } else {
        // error/null -> gentle retry
        timeoutId = setTimeout(tick, 2500);
      }
    };
    if (searchId && currencyId) {
      setLoading(true);
      tick();
    }
    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [searchId, currencyId, hotelBaseUrl]);

  useEffect(() => {
    setFilteredHotels(hotelResults); // Initialize filtered hotels
    // console.log(filteredHotels, "Filterd Response");
  }, [hotelResults]);

  // Hotel Map Open Close Logic

  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapCoordinates, setMapCoordinates] = useState(null); // For single hotel
  const [mapHotelList, setMapHotelList] = useState([]); // For multiple hotels

  const handleOpenMap = (hotel = null) => {
    // console.log(hotel, "hotel");
    if (hotel) {
      // console.log("testing single hotel");
      // Show only one hotel
      setMapCoordinates({
        name: hotel.name,
        latitude: hotel.latitude || hotel.location?.latitude,
        longitude: hotel.longitude || hotel.location?.longitude,
        address: hotel.address,
        price: hotel.price,
        currency: hotel.currency,
        images: hotel.images,
        hotel_search_id: hotel.hotel_search_id,
      });
      setMapHotelList([]); // Clear hotel list
    } else {
      // console.log("test multiple hotels", hotelResults);
      // Show full hotel list
      const formattedHotelList =
        hotelResults?.map((h) => ({
          name: h.name,
          latitude: h.latitude || h.location?.latitude,
          longitude: h.longitude || h.location?.longitude,
          address: h.address,
          price: h.price,
          currency: h.currency,
          images: h.images,
          hotel_search_id: h.hotel_search_id,
        })) || [];
      // console.log("Formatted mapHotelList:", formattedHotelList);
      setMapCoordinates(null);
      setMapHotelList(formattedHotelList);
    }

    setIsMapOpen(true);
  };
  // console.log(mapHotelList);
  const handleCloseMap = () => {
    setIsMapOpen(false);
  };

  const [selectedHotel, setSelectedHotel] = useState(null);

  // Add this function to handle opening the modal
  const openHotelModal = (hotel) => {
    setSelectedHotel(hotel);
    setActiveSlide(0);
  };

  const openHotelBreakDown = (hotel) => {
    setSelectedHotel(hotel);
  };

  // Function to toggle favorite status
  const toggleFavorite = (id) => {
    setHotelResults((prevHotels) =>
      prevHotels.map((hotel) =>
        hotel.id === id ? { ...hotel, isFavorite: !hotel.isFavorite } : hotel
      )
    );
  };
  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const swiperRef = useRef(null);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };
  const [activeSlide, setActiveSlide] = useState(0);
  // Add this state for total slides

  // Add this helper function to get visible thumbnails
  const getVisibleThumbnails = (activeIndex, total) => {
    let indices = [];
    for (let i = 0; i < 3; i++) {
      indices.push((activeIndex + i) % total);
    }
    return indices;
  };

  // Left Filter

  const [selectedRating, setSelectedRating] = useState(0);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });
  const [maxPricee, setMaxPricee] = useState(0); // State for max price
  // Inside the HotelListing component
  const [selectedRateType, setSelectedRateType] = useState("nightly"); // Default to nightly
  // Assuming hotelResults is fetched and set somewhere in your component
  const handleRateTypeChange = (rateType) => {
    setSelectedRateType(rateType);
  };
  useEffect(() => {
    if (hotelResults && hotelResults.length > 0) {
      // Check if hotelResults is not null and has items
      const maxPrice = Math.max(
        ...hotelResults.map(
          (hotel) =>
            selectedRateType === "nightly"
              ? parseFloat(hotel.price_per_night || 0)
              : parseFloat(hotel.price || 0) // Use total price if selectedRateType is total
        )
      );
      setPriceRange((prev) => ({ ...prev, max: maxPrice })); // Set max price
      setMaxPricee(maxPrice); // Store max price in state
    } else {
      setPriceRange((prev) => ({ ...prev, max: 0 })); // Reset max price if no hotels are available
      setMaxPricee(0); // Store max price in state
    }
  }, [hotelResults, selectedRateType]);
  // Price range handler
  const applyFilters = (starRating, priceMin, priceMax) => {
    if (!hotelResults) return;

    let filtered = [...hotelResults];

    // Apply star rating filter
    if (starRating > 0) {
      filtered = filtered.filter((hotel) => {
        const hotelRating = parseInt(hotel.category) || 0;
        return hotelRating === starRating;
      });
    }

    // Apply price filter
    filtered = filtered.filter((hotel) => {
      const hotelPrice = parseFloat(hotel.price_per_night || hotel.price || 0);
      return hotelPrice >= priceMin && hotelPrice <= priceMax;
    });

    setFilteredHotels(filtered);
  };

  const handleMinChange = (e) => {
    const newMin = parseInt(e.target.value);
    if (newMin <= priceRange.max) {
      setPriceRange((prev) => ({ ...prev, min: newMin }));
      applyFilters(selectedRating, newMin, priceRange.max);
    }
  };

  const handleMaxChange = (e) => {
    const newMax = parseInt(e.target.value);
    if (newMax >= priceRange.min) {
      setPriceRange((prev) => ({ ...prev, max: newMax }));
      applyFilters(selectedRating, priceRange.min, newMax);
    }
  };

  const handleStarRatingChange = (rating) => {
    setSelectedRating(rating);
    applyFilters(rating, priceRange.min, priceRange.max);
  };

  const [isRefetching, setIsRefetching] = useState(false);
  const navigate = useNavigate();
  const handleHotelRefetch = async (hotel) => {
    try {
      setIsRefetching(true); // Set loading state to true
      const payload = {
        searchId: searchId,
        api: hotel.api,
        hotel_search_id: hotel.hotel_search_id,
      };

      const response = await axios.post(
        `${hotelBaseUrl}hotels/refetch`,
        payload
      );

      // Handle the response as needed
      // console.log("Refetch response:", response.data);
      if (response.data.statusCode === 200) {
        // Navigate to hotel details page with searchId and hotelId
        navigate(`/HotelDetails/${searchId}/${hotel.hotel_search_id}`);
      }
      return response.data;
    } catch (error) {
      console.error("Error refetching hotel:", error);
      throw error;
    } finally {
      setIsRefetching(false); // Set loading state to false
    }
  };
  const [showFilters, setShowFilters] = useState(false);
  // Add toggle function
  const toggleFilters = () => {
    setShowFilters(!showFilters);
    // console.log("Filters toggled:", showFilters);
  };
  const [sortConfig, setSortConfig] = useState({
    key: "price",
    direction: "asc",
  });

  const handleSort = (filterName, direction) => {
    setSortConfig({ key: filterName, direction });

    const sortedHotels = [...filteredHotels].sort((a, b) => {
      let compareResult = 0;

      switch (filterName) {
        case "price": {
          // Wrap case content in blocks to allow variable declarations
          let priceA = parseFloat(a.price_per_night || a.price || 0);
          let priceB = parseFloat(b.price_per_night || b.price || 0);
          compareResult =
            direction === "asc" ? priceA - priceB : priceB - priceA;
          break;
        }

        case "starRating": {
          let ratingA = parseInt(a.category) || 0;
          let ratingB = parseInt(b.category) || 0;
          compareResult =
            direction === "asc" ? ratingA - ratingB : ratingB - ratingA;
          break;
        }

        default:
          compareResult = 0;
      }

      return compareResult;
    });

    setFilteredHotels(sortedHotels);
  };
  // console.log("Hotels:", hotelResults);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: googleMapKey,
  });
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;

  const isSearching =
    loading || (isPriceLoading && (!hotelResults || hotelResults.length === 0));
  return (
    <>
      <main className="hotelListing-page">
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
          <div className="hotelListingPageMain">
            <HotelModifySearch
              hotelTravelers={hotelTravelers}
              setHotelTravelers={setHotelTravelers}
            />
            {/* Progress bar */}
            {progress < 100 && (
              <div
                className="progressbarloading"
                style={{ width: `${progress}%` }}
              ></div>
            )}
          </div>
        </section>

        {isSearching ? (
          <div className="hotelLoader">
            <Lottie animationData={hotelLoader} loop autoplay />
          </div>
        ) : error ? (
          <div className="insurancePageHead BookingCOnfirmationCenter">
            <img src={HOTELS.hotelNotFound} alt="comingSoon" />
            <h4>Hotels Not found</h4>
            <p>
              No Hotels match your search criteria. Please adjust your search
              and try again
            </p>
            <Link to="/en/hotels">
              <button type="button">Search Again</button>
            </Link>
          </div>
        ) : (
          <>
            {isRefetching && (
              <div className="hotelLoadingOverlay">
                <Lottie animationData={hotelLoader} loop autoplay />
              </div>
            )}

            <section
              className={`hotelListingMain ${
                isMapOpen ? "container-fluid isMapOpen" : ""
              }`}
            >
              <HotelLeftFilter
                filteredHotels={filteredHotels}
                setFilteredHotels={setFilteredHotels}
                hotelResults={hotelResults}
                showFilters={showFilters}
                toggleFilters={toggleFilters}
                isMapOpen={isMapOpen}
                handleOpenMap={handleOpenMap}
                handleMinChange={handleMinChange}
                handleMaxChange={handleMaxChange}
                maxPricee={maxPricee}
                minValue={priceRange.min}
                maxValue={priceRange.max}
                onStarRatingChange={handleStarRatingChange}
                originalHotels={originalHotels}
                onRateTypeChange={handleRateTypeChange} // Pass the function
                selectedRateType={selectedRateType}
              />
              <div
                className={`hotelListingFilterDetailsSection ${
                  showFilters ? "hide" : ""
                }`}
              >
                <div className="hotelListingFilterDetailContainer">
                  <div className="flightProgress">
                    <div className="depFlightName">
                      {isPriceLoading ? (
                        "Loading Locations..." // Show loading message if prices are still loading
                      ) : (
                        <>
                          {hotelResults?.[0]?.search_summary?.search_term ||
                            "Location"}
                          : We have found {hotelResults?.length || 0}{" "}
                          {hotelResults?.length === 1 ? "hotel" : "hotels"} for
                          you!
                        </>
                      )}
                    </div>
                  </div>
                  {!isMapOpen && (
                    <HotelTopFilters
                      toggleFilters={toggleFilters}
                      onSort={handleSort}
                      activeSort={sortConfig}
                    />
                  )}
                  {!isSearching && filteredHotels?.length > 0 ? (
                    <>
                      <div className="hotelListingFilterResults">
                        <HotelListingCards
                          filteredHotels={filteredHotels}
                          selectedHotel={selectedHotel}
                          openHotelModal={openHotelModal}
                          openHotelBreakDown={openHotelBreakDown}
                          toggleFavorite={toggleFavorite}
                          handleHotelRefetch={handleHotelRefetch}
                          toggleFilters={toggleFilters}
                          handleOpenMap={handleOpenMap}
                          selectedRateType={selectedRateType}
                          isPriceLoading={isPriceLoading}
                          isMapOpen={isMapOpen}
                        />
                      </div>
                    </>
                  ) : (
                    !isSearching && (
                      <div className="hotelNotFoundFlexer">
                        <div className="insurancePageHead">
                          <img src={HOTELS.hotelNotFound} alt="comingSoon" />
                          <h4>Hotels Not found</h4>
                          <p>
                            No Hotels match your search criteria. Please adjust
                            your search and try again
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
                {isMapOpen && (
                  <div
                    className="googleMapsListingMain"
                    style={{ display: "none" }}
                  >
                    <i
                      className="fa-solid fa-xmark"
                      onClick={handleCloseMap}
                    ></i>
                    {isLoaded && (
                      <GoogleMap
                        mapContainerStyle={{
                          width: "100%",
                          height: "97vh",
                        }}
                        className="mapContainerStyleMain"
                        center={
                          mapCoordinates &&
                          !isNaN(mapCoordinates?.latitude) &&
                          !isNaN(mapCoordinates?.longitude)
                            ? {
                                lat: Number(mapCoordinates.latitude),
                                lng: Number(mapCoordinates.longitude),
                              }
                            : mapHotelList?.length > 0 &&
                              !isNaN(mapHotelList[0]?.latitude) &&
                              !isNaN(mapHotelList[0]?.longitude)
                            ? {
                                lat: Number(mapHotelList[0].latitude),
                                lng: Number(mapHotelList[0].longitude),
                              }
                            : defaultCenter
                        }
                        zoom={mapCoordinates ? 12 : 5}
                        options={{ styles: googleMapsStyles }}
                      >
                        {mapCoordinates && (
                          <MarkerF
                            position={{
                              lat: mapCoordinates?.latitude,
                              lng: mapCoordinates?.longitude,
                            }}
                            onLoad={(marker) => {
                              const customIcon = (opts) =>
                                Object.assign(
                                  {
                                    path: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z",
                                    fillOpacity: 1,
                                    strokeWeight: 1,
                                    scale: 0.07,
                                    anchor: new window.google.maps.Point(
                                      12,
                                      24
                                    ), // Adjust anchor point
                                  },
                                  opts
                                );

                              marker.setIcon(
                                customIcon({
                                  fillColor: "var(--primary-color)",
                                  strokeColor: "white",
                                })
                              );
                            }}
                            title={mapCoordinates.name}
                            onClick={() => {
                              setSelectedHotel(mapCoordinates);
                            }}
                          />
                        )}

                        {mapHotelList?.length > 0 &&
                          mapHotelList?.map((hotel, index) => (
                            <MarkerF
                              key={index}
                              position={{
                                lat: hotel?.latitude,
                                lng: hotel?.longitude,
                              }}
                              onLoad={(marker) => {
                                const customIcon = (opts) =>
                                  Object.assign(
                                    {
                                      path: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z",
                                      fillOpacity: 1,
                                      strokeWeight: 1,
                                      scale: 0.07,
                                      anchor: new window.google.maps.Point(
                                        12,
                                        24
                                      ), // Adjust anchor point
                                    },
                                    opts
                                  );

                                marker.setIcon(
                                  customIcon({
                                    fillColor: "var(--primary-color)",
                                    strokeColor: "white",
                                  })
                                );
                              }}
                              title={hotel?.name}
                              onClick={() => setSelectedHotel(hotel)} // Set selected hotel on click
                            />
                          ))}
                        {/* Render InfoWindowF for the selected hotel */}
                        {selectedHotel && (
                          <InfoWindowF
                            position={{
                              lat: selectedHotel.latitude,
                              lng: selectedHotel.longitude,
                            }}
                            onCloseClick={() => setSelectedHotel(null)} // Close InfoWindow
                            className="hotelMapsInfoWindow"
                          >
                            <div className="hotelMapsInfoWindowContainer">
                              <img
                                src={`${hotelImgURL}${
                                  selectedHotel.images.find(
                                    (img) => img.main_image === "Y"
                                  )?.url || selectedHotel.images[0]?.url
                                }`}
                                alt={selectedHotel.name}
                                className="hotelMapsImageCard"
                                onError={(e) => {
                                  e.target.src = HOTELS.hotelListingFallback; // Using constant for dummy image
                                  e.target.onerror = null;
                                }}
                              />
                              <h2 className="hotelMapsImageCardName">
                                {selectedHotel.name}
                              </h2>
                              <p className="hotelMapsImageCardLocation">
                                {selectedHotel.address}
                              </p>
                              <p className="hotelMapsImageCardPrice">
                                <span>{selectedHotel.currency}</span>{" "}
                                {selectedHotel.price}
                              </p>
                            </div>
                          </InfoWindowF>
                        )}
                      </GoogleMap>
                    )}
                  </div>
                )}
                {isMapOpen && (
                  <div className="googleMapsListingMain">
                    <i
                      className="fa-solid fa-xmark"
                      onClick={handleCloseMap}
                    ></i>
                    {isLoaded && (
                      <GoogleMap
                        mapContainerStyle={{
                          width: "100%",
                          height: "97vh",
                        }}
                        className="mapContainerStyleMain"
                        center={
                          mapCoordinates &&
                          !isNaN(mapCoordinates?.latitude) &&
                          !isNaN(mapCoordinates?.longitude)
                            ? {
                                lat: Number(mapCoordinates.latitude),
                                lng: Number(mapCoordinates.longitude),
                              }
                            : mapHotelList?.length > 0 &&
                              !isNaN(mapHotelList[0]?.latitude) &&
                              !isNaN(mapHotelList[0]?.longitude)
                            ? {
                                lat: Number(mapHotelList[0].latitude),
                                lng: Number(mapHotelList[0].longitude),
                              }
                            : defaultCenter
                        }
                        zoom={mapCoordinates ? 12 : 5}
                        options={{ styles: googleMapsStyles }}
                      >
                        {/* Primary marker */}
                        {mapCoordinates && (
                          <MarkerF
                            position={{
                              lat: mapCoordinates?.latitude,
                              lng: mapCoordinates?.longitude,
                            }}
                            onLoad={(marker) => {
                              const customIcon = (opts) =>
                                Object.assign(
                                  {
                                    path: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z",
                                    fillOpacity: 1,
                                    strokeWeight: 1,
                                    scale: 0.07,
                                    anchor: new window.google.maps.Point(
                                      12,
                                      24
                                    ),
                                  },
                                  opts
                                );
                              marker.setIcon(
                                customIcon({
                                  fillColor: "var(--primary-color)",
                                  strokeColor: "white",
                                })
                              );
                            }}
                            title={mapCoordinates.name}
                            onClick={() => {
                              setSelectedHotel(mapCoordinates);
                            }}
                          />
                        )}

                        {/* Hotel Markers */}
                        {mapHotelList?.map((hotel, index) => (
                          <MarkerF
                            key={index}
                            position={{
                              lat: hotel?.latitude,
                              lng: hotel?.longitude,
                            }}
                            onLoad={(marker) => {
                              const customIcon = (opts) =>
                                Object.assign(
                                  {
                                    path: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z",
                                    fillOpacity: 1,
                                    strokeWeight: 1,
                                    scale: 0.07,
                                    anchor: new window.google.maps.Point(
                                      12,
                                      24
                                    ),
                                  },
                                  opts
                                );
                              marker.setIcon(
                                customIcon({
                                  fillColor: "var(--primary-color)",
                                  strokeColor: "white",
                                })
                              );
                            }}
                            title={hotel?.name}
                            onClick={() => setSelectedHotel(hotel)}
                          />
                        ))}

                        {/* InfoWindow on marker click (optional) */}
                        {selectedHotel && (
                          <InfoWindowF
                            position={{
                              lat: selectedHotel.latitude,
                              lng: selectedHotel.longitude,
                            }}
                            onCloseClick={() => setSelectedHotel(null)}
                            className="hotelMapsInfoWindow"
                          >
                            <div className="hotelMapsInfoWindowContainer">
                              <img
                                src={`${hotelImgURL}${
                                  selectedHotel.images.find(
                                    (img) => img.main_image === "Y"
                                  )?.url || selectedHotel.images[0]?.url
                                }`}
                                alt={selectedHotel.name}
                                className="hotelMapsImageCard"
                                onError={(e) => {
                                  e.target.src = HOTELS.hotelListingFallback;
                                  e.target.onerror = null;
                                }}
                              />
                              <h2 className="hotelMapsImageCardName">
                                {selectedHotel.name}
                              </h2>
                              <p className="hotelMapsImageCardLocation">
                                {selectedHotel.address}
                              </p>
                              <p className="hotelMapsImageCardPrice">
                                <span>{selectedHotel.currency}</span>{" "}
                                {selectedHotel.price}
                              </p>
                            </div>
                          </InfoWindowF>
                        )}
                      </GoogleMap>
                    )}

                    {/* 🔥 Hotel Slider at Bottom */}
                    {/* <div className="mapHotelSliderContainer">
                      {mapHotelList?.map((hotel, index) => (
                        <div key={index} className="mapHotelCard">
                          <img
                            src={`${hotelImgURL}${
                              hotel.images.find((img) => img.main_image === "Y")
                                ?.url || hotel.images[0]?.url
                            }`}
                            alt={hotel.name}
                            onError={(e) => {
                              e.target.src = HOTELS.hotelListingFallback;
                              e.target.onerror = null;
                            }}
                          />
                          <h2>{hotel.name}</h2>
                          <p>{hotel.address}</p>
                          <p>
                            <strong>
                              {hotel.currency} {hotel.price}
                            </strong>
                          </p>
                        </div>
                      ))}
                    </div> */}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        <div className="footerPart">
          <Footer />
        </div>

        {/* Modal */}
      </main>
      <HotelImageGallery
        selectedHotel={selectedHotel}
        handlePrev={handlePrev}
        handleNext={handleNext}
        activeSlide={activeSlide}
        setActiveSlide={setActiveSlide}
        swiperRef={swiperRef}
        Swiper={Swiper}
        SwiperSlide={SwiperSlide}
        Navigation={Navigation}
        getVisibleThumbnails={getVisibleThumbnails}
        handleHotelRefetch={handleHotelRefetch} // Add this prop
      />
      {/* <HotelBreakDownPopup selectedHotel={selectedHotel} /> */}
    </>
  );
};

export default HotelListing;
