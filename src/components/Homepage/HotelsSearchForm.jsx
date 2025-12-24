// export default DatePickerTesting;
/* eslint-disable react/prop-types */

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DatePicker } from "../DatePicker/DateRange";
import axios from "axios";
import { HOTELS } from "../../config/constants";
/* eslint-disable react/prop-types */
const HotelsSearchForm = ({
  hotelTravelers,
  setHotelTravelers,
  setHotelLoading,
  toggleExpand,
  initialValues,
  classNamehotelHomeMapper,
  classNamehotelLocation,
  classNamehotelHomeInputDrop,
}) => {
  const elasticUrl = import.meta.env.VITE_API__ELASTICSEARCH_BASE_URL;
  const hotelBaseUrl = import.meta.env.VITE_API_HOTELS_BASE_URL;

  // Add this state for selected option
  const [selectedOption, setSelectedOption] = useState(null);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]); // Step 1: Add state for recent searches
  const [apiElasticResults, setApiElasticResults] = useState([]);
  const currencyId = localStorage.getItem("selectedCurrencyId"); // Retrieve currency ID

  const formatDateToString = (date) => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Modify the initial state setup
  const [formDataH, 
    
    setFormDataH] = useState(() => {
    // If initial values exist, use them
    if (initialValues) {
      return {
        currency_id: currencyId,
        checkin: initialValues.checkin,
        checkout: initialValues.checkout,
        rooms: initialValues.rooms || hotelTravelers?.rooms,
        hotels: initialValues.hotels || [],
        search_term: initialValues?.destination?.name || "",
        // currency_id: currencyId,
      };
    }

    // Otherwise use default values
    return {
      currency_id: currencyId,
      checkin: formatDateToString(new Date()),
      checkout: formatDateToString(
        new Date(new Date().setDate(new Date().getDate() + 1))
      ),
      rooms: hotelTravelers?.rooms,
      hotels: [],
      search_term: "",
    };
  });
  // Add this useEffect to sync formDataH with hotelTravelers
  useEffect(() => {
    setFormDataH((prev) => ({
      ...prev,
      rooms: hotelTravelers?.rooms,
    }));
  }, [hotelTravelers]);

  // Date range Sets

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const notificationTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const showNotification = (message) => {
    if (notificationTimeoutRef.current) {
      clearTimeout(notificationTimeoutRef.current);
    }
    setNotification(message);
  };

  useEffect(() => {
    const notificationElement = document.querySelector(
      ".traveler-limit-message"
    );

    if (notification && notificationElement) {
      notificationElement.style.opacity = "0";
      notificationElement.style.visibility = "hidden";

      const fadeInTimeout = setTimeout(() => {
        notificationElement.style.visibility = "visible";
        requestAnimationFrame(() => {
          notificationElement.style.opacity = "1";
        });
      }, 10);

      notificationTimeoutRef.current = setTimeout(() => {
        if (notificationElement) {
          notificationElement.style.opacity = "0";
          setTimeout(() => {
            notificationElement.style.visibility = "hidden";
            setNotification(null);
          }, 500);
        }
      }, 3000);

      return () => {
        clearTimeout(fadeInTimeout);
        clearTimeout(notificationTimeoutRef.current);
      };
    }
  }, [notification]);

  // Hotel increment Logic Comment By Abdul

  const getTotalTravelers = () => {
    if (!hotelTravelers?.rooms?.length) return 1;
    return hotelTravelers.rooms.reduce((total, room) => {
      return total + (room.adults || 0) + (room.children || 0);
    }, 0);
  };

  const handleAdultChange = (roomIndex, increment) => {
    setHotelTravelers((prev) => {
      if (!prev.rooms) {
        // Initialize with default structure if missing
        prev = {
          rooms: [
            {
              adults: 1,
              children: 0,
              children_ages: [], // Match API format
            },
          ],
        };
      }
      const showNotification = (message) => {
        if (notificationTimeoutRef.current) {
          clearTimeout(notificationTimeoutRef.current);
        }
        setNotification(message);
      };

      const totalTravelers = getTotalTravelers();
      const currentRoom = prev.rooms[roomIndex] || {
        adults: 1,
        children: 0,
        children_ages: [], // Match API format
      };
      const newAdults = increment
        ? (currentRoom.adults || 1) + 1
        : (currentRoom.adults || 1) - 1;

      // Validation checks
      if (increment && totalTravelers >= 14) {
        showNotification("Maximum 14 travelers allowed");
        return prev;
      }
      if (!increment && newAdults < 1) {
        showNotification("At least one adult is required per room");
        return prev;
      }
      if (increment && currentRoom.adults >= 4) {
        showNotification("Maximum 4 adults per room");
        return prev;
      }

      const newRooms = [...prev.rooms];
      newRooms[roomIndex] = {
        ...currentRoom,
        adults: newAdults,
      };

      return {
        ...prev,
        rooms: newRooms,
      };
    });
  };

  const navigate = useNavigate();
  const [invalidFields, setInvalidFields] = useState({
    place: false,
    checkIn: false,
    checkOut: false,
  });

  // Update dateRange state initialization
  const [dateRange, setDateRange] = useState(() => {
    if (initialValues?.checkin && initialValues?.checkout) {
      return {
        startDate: new Date(initialValues.checkin),
        endDate: new Date(initialValues.checkout),
      };
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 1);
    return { startDate, endDate };
  });
  // Update the handleDateRangeChange function
  const handleDateRangeChange = (range) => {
    const { startDate, endDate } = range;

    // Update the dateRange state
    setDateRange(range);

    // Update formDataH with the new dates
    setFormDataH((prev) => ({
      ...prev,
      checkin: formatDateToString(startDate),
      checkout: formatDateToString(endDate),
    }));

    // Optional: Reset invalid fields related to dates
    setInvalidFields((prev) => ({
      ...prev,
      checkIn: false,
      checkOut: false,
    }));
  };
  const suggestedSearches = [
    {
      id: 1,
      label: "Islamabad",
      location: "Islamabad, Pakistan",
      icon: "fas fa-map-marker-alt",
    },
    {
      id: 2,
      label: "Lahore Airport",
      location: "Lahore, Pakistan",
      icon: "fas fa-plane",
    },
    {
      id: 3,
      label: "Karachi Hotel",
      location: "Karachi, Pakistan",
      icon: "fas fa-hotel",
    },
  ];
  // Add this ref
  const dropdown1Ref = useRef(null);

  // Add this effect to handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdown1Ref.current &&
        !dropdown1Ref.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleHotelLocationSelect1 = (option) => {
    const filteredHotels = option.hotels.filter(
      (hotel) => hotel.supplier_enum === 2
    );
    setFormDataH((prev) => ({
      ...prev, // Preserve existing properties
      hotels: option.hotels, // Update or add the hotels property
      // hotels: [
      //   {
      //     supplier_enum: 3,
      //     hotels: ["JP633562"],
      //   },
      // ],
      // hotels: filteredHotels,
      search_term: option.label, // Add this line
    }));
    setSelectedOption({
      ...option, // Spread the original option to include all keys
      hotels: option.hotels, // Only include hotels with supplier_enum 2

      // hotels: [
      //   {
      //     supplier_enum: 3,
      //     hotels: ["JP633562"],
      //   },
      // ],
    });

    setSearch(option.label);
    setIsOpen(false);

    // Step 2: Update recent searches
    setRecentSearches((prev) => {
      // Check if the option is already in the recent searches
      if (!prev.some((search) => search.id === option.id)) {
        return [...prev, option]; // Add new search if not already present
      }
      return prev; // Return existing array if already present
    });
  };
  // Update the useEffect to handle initial values for selectedOption
  useEffect(() => {
    if (initialValues?.destination) {
      setSelectedOption({
        label: initialValues.destination.name,
        hotels: initialValues.hotels,
        city: initialValues.destination.city,
        country_code: initialValues.destination.country_code,
      });
      setSearch(initialValues.destination.name);
      setFormDataH((prev) => ({
        ...prev,
        search_term: initialValues.destination.name,
      }));
    }
  }, [initialValues]);
  const handleClear = () => {
    setSearch("");
    setSelectedOption(null);
    setIsOpen(false);
    setFormDataH((prev) => ({
      ...prev,
      search_term: "",
    }));
  };

  const [isElasticLoading, setIsElasticLoading] = useState(false);
  // Add debounced search function
  useEffect(() => {
    const fetchResults = async () => {
      if (search.length >= 3) {
        setIsElasticLoading(true);
        try {
          const response = await axios.get(
            `${elasticUrl}search?q=${search}&page=1&limit=10`
          );
          // console.log("API Results:", response.data);
          setApiElasticResults(response.data);
        } catch (error) {
          // console.error("Error fetching results:", error);
        } finally {
          setIsElasticLoading(false);
        }
      }
    };

    // Add debounce to prevent too many API calls
    const timeoutId = setTimeout(() => {
      fetchResults();
    }, 500);

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // Update your input onChange handler
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    setSelectedOption(null);

    if (value.length < 3) {
      setApiElasticResults([]); // Clear results if input is less than 3 characters
    }
  };
  // Update the handleSubmit1 function
  const handleSubmit1 = async (e) => {
    e.preventDefault();
    setHotelLoading(true);
    // console.log("Form Data on Submit:", formDataH); // Debug log 4
    try {
      // Form validation
      if (
        !selectedOption ||
        !formDataH.checkin ||
        (!formDataH.checkout && formDataH.checkin) || // Check if check-out is missing when check-in is present
        !formDataH.rooms
      ) {
        setInvalidFields({
          place: !selectedOption,
          checkIn: !formDataH.checkin,
          checkOut: !formDataH.checkout && formDataH.checkin, // Set checkOut to true if check-in is present but check-out is not
        });
        return;
      }

      // Prepare the request payload
      const payload = {
        ...formDataH,
      };
      // Prepare the request payload
      const localStoragePayload = {
        ...formDataH,
        hotels: selectedOption?.hotels,
        destination: {
          city: selectedOption?.city,
          country_code: selectedOption?.country_code,
          name: selectedOption?.label,
        },
      };

      // Store payload in localStorage
      localStorage.setItem(
        "hotelSearchPayload",
        JSON.stringify(localStoragePayload)
      );
      // Dispatch custom event for real-time updates
      window.dispatchEvent(
        new CustomEvent("hotelSearchUpdated", {
          detail: localStoragePayload,
        })
      );
      console.log("Sending payload:", payload);


      const response = await axios.post(
        `${hotelBaseUrl}hotels/searchHotels`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // console.log("API Response:", response.data);
      // Get the search ID from response
      const searchId = response.data.data.searchId;
      if (!searchId) {
        throw new Error("Search ID not found in response");
      }
      // Navigate to listing page with search ID in URL

      // Create URL-friendly destination string
      const destinationSlug = `${(selectedOption?.type === "destination"
        ? selectedOption?.label || ""
        : selectedOption?.city?.name || ""
      )
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[\/\s]+/g, "-")}-${(selectedOption?.country_code || "")
        .toString()
        .toLowerCase()
        .trim()}`;
      navigate(
        `/en/hotels/search/${searchId}/cheap-hotels-in-${destinationSlug}`
      );
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setHotelLoading(false);
      // console.log(initialValues);

      toggleExpand(); // Close the dropdown after submission
    }
  };
  const [showSecondChildDropdown, setShowSecondChildDropdown] = useState({});
  return (
    <>
      <div className="content-transition">
        <form onSubmit={handleSubmit1}>
          <div className="homePageSearchForm">
            <div
              className={`homePageSearchFormGroup hotel-search-dropdown-container ${classNamehotelLocation} ${
                invalidFields.place ? "invlaidHotelSearchColor1" : ""
              }`}
              ref={dropdown1Ref}
            >
              <svg
                className={`frontliner ${classNamehotelHomeMapper}`}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.9991 0C6.00516 0 2.75586 3.2493 2.75586 7.2432C2.75586 12.1998 9.23785 19.4763 9.51383 19.7836C9.77305 20.0723 10.2256 20.0718 10.4844 19.7836C10.7604 19.4763 17.2423 12.1998 17.2423 7.2432C17.2423 3.2493 13.993 0 9.9991 0ZM9.9991 10.8875C7.98965 10.8875 6.35488 9.25266 6.35488 7.2432C6.35488 5.23375 7.98969 3.59898 9.9991 3.59898C12.0085 3.59898 13.6433 5.23379 13.6433 7.24324C13.6433 9.2527 12.0085 10.8875 9.9991 10.8875Z"
                  fill="var(--primary-color)"
                />
              </svg>
              <input
                type="text"
                placeholder="Where are you going?"
                value={search}
                onChange={handleSearchChange}
                onFocus={() => setIsOpen(true)}
              />
              {search && (
                <button
                  className="hotel-search-clear-btn"
                  onClick={handleClear}
                  style={{
                    opacity: !isOpen || !search ? 0 : 1, // Hide when selected or empty
                    transition: "opacity 0.1s ease", // Smooth transition for opacity change
                  }}
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
              {isOpen && (
                <div
                  className={`hotel-search-dropdown ${classNamehotelHomeInputDrop}`}
                >
                  {/* Show recent searches only when search input is empty */}
                  {!search && recentSearches.length > 0 && (
                    <div className="recent-searches">
                      <h3>Recent Searches</h3>
                      {recentSearches.map((search) => (
                        <div
                          key={search.id}
                          className="hotel-search-dropdown-item"
                          onClick={() => handleHotelLocationSelect1(search)}
                        >
                          <i
                            className={`${search.icon} hotel-search-dropdown-icon`}
                          ></i>
                          <div>
                            <div className="hotel-search-label">
                              {search.label}
                            </div>
                            <div className="hotel-search-location">
                              {search.location}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Show loading or results when there's input */}
                  {search?.length >= 3 &&
                    !isElasticLoading &&
                    apiElasticResults?.results?.length > 0 && (
                      <div>
                        {apiElasticResults.results.map((result) => (
                          <div
                            key={result.id}
                            className="hotel-search-dropdown-item"
                            onClick={() =>
                              handleHotelLocationSelect1({
                                label: result.name,
                                hotels: result.hotels,
                                id: result.id,
                                location:
                                  result.city?.name_full || result.name_full,
                                city: result.city,
                                country_code: result.country_code,
                                type: result.type,
                                icon:
                                  result.type === "airport"
                                    ? "fas fa-plane"
                                    : result.type === "hotel"
                                    ? "fas fa-hotel"
                                    : "fas fa-map-marker-alt",
                              })
                            }
                          >
                            <i
                              className={`${
                                result.type === "airport"
                                  ? "fas fa-plane"
                                  : result.type === "hotel"
                                  ? "fas fa-hotel"
                                  : "fas fa-map-marker-alt"
                              } hotel-search-dropdown-icon`}
                            ></i>
                            <div>
                              <div className="hotel-search-label">
                                {result.name}
                              </div>
                              <div className="hotel-search-location">
                                {result.type === "hotel"
                                  ? result?.hotel_details?.address
                                  : result?.name_full || result?.name_full}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Show loading spinner if the search is in progress */}
                  {search?.length < 3 ||
                    (isElasticLoading && (
                      <div className="elasticLoadingContainer">
                        <img
                          src={HOTELS.elasticSearchLoader}
                          alt="Loading..."
                          className="loading-spinner"
                        />
                      </div>
                    ))}
                  {/* Show "No matching options found" only when there are no results */}
                  {search?.length >= 3 &&
                    !isElasticLoading &&
                    apiElasticResults?.results?.length === 0 && (
                      <div className="no-results-message">
                        No matching options found.
                      </div>
                    )}
                </div>
              )}

              {invalidFields.place && (
                <div className="homeSearchErrorMessage">
                  Please select a destination.
                </div>
              )}
            </div>
            <div
              className={`picker-section hotelsearchFormDaterPicker ${
                invalidFields.checkOut ? "invlaidHotelSearchColor1" : ""
              }`}
            >
              <DatePicker
                mode="range"
                onChange={handleDateRangeChange}
                value={dateRange}
              />
              {invalidFields.checkOut && (
                <div className="homeSearchErrorMessage">
                  Please Select Checkout Date too.
                </div>
              )}
            </div>

            <div
              className={`homePageSearchFormGroup ${classNamehotelLocation}`}
            >
              <svg
                className="frontliner frontliner3"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 9.34873C9.17533 9.34873 8.469 9.03764 7.881 8.41546C7.293 7.79329 6.99933 7.04626 7 6.17436C7 5.30106 7.29367 4.55332 7.881 3.93115C8.46833 3.31038 9.17467 3 10 3C10.8253 3 11.5317 3.31038 12.119 3.93115C12.7063 4.55332 13 5.30106 13 6.17436C13 7.04696 12.7063 7.79399 12.119 8.41546C11.5317 9.03693 10.8253 9.34802 10 9.34873ZM3 16.9989V15.2583C3 14.8217 3.12 14.4132 3.36 14.033C3.60067 13.6521 3.924 13.3565 4.33 13.1463C5.274 12.6673 6.21833 12.3083 7.163 12.0692C8.10833 11.8293 9.054 11.7094 10 11.7094C10.9467 11.7094 11.8923 11.8293 12.837 12.0692C13.7817 12.309 14.7257 12.6681 15.669 13.1463C16.0757 13.3565 16.399 13.6521 16.639 14.033C16.8797 14.4132 17 14.8217 17 15.2583V17L3 16.9989Z"
                  fill="var(--primary-color)"
                />
              </svg>
              <div className="traveler-dropdown1" ref={dropdownRef}>
                <button
                  type="button"
                  className="travelerDropdownButton1"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {getTotalTravelers()} Guest
                  {getTotalTravelers() >= 2 ? "s" : ""},{" "}
                  {hotelTravelers.rooms.length} Room
                  {hotelTravelers.rooms.length !== 1 ? "s" : ""}{" "}
                  <span className="fa-solid fa-chevron-down"></span>
                </button>
                {/* Keep your original dropdown structure */}
                <div className="travelersHotel">
                  {dropdownOpen && (
                    <div
                      className="travelerDropdownMenu1 hotelerTraverlerDropScroll"
                      ref={dropdownRef}
                      style={{ width: "100%" }} // Ensuring dropdown width matches parent
                    >
                      {/* Map through rooms array */}
                      {hotelTravelers.rooms.map((room, roomIndex) => (
                        <div key={roomIndex} className="room-container">
                          <div className="room-header">
                            <h4>Room {roomIndex + 1}</h4>
                            {roomIndex > 0 && (
                              <button
                                type="button"
                                className="remove-room-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (hotelTravelers.rooms.length > 1) {
                                    setHotelTravelers((prev) => ({
                                      ...prev,
                                      rooms: prev.rooms.filter(
                                        (_, index) => index !== roomIndex
                                      ),
                                    }));
                                  }
                                }}
                              >
                                <p>Remove Room</p>
                                {/* <i className="fas fa-times"></i> */}
                              </button>
                            )}
                          </div>

                          <div className="hotelTravelersDropContainer">
                            <div className="adultsDropdownItem1">
                              <div
                                className="TravelersTextType1"
                                style={{ marginBottom: "5px" }}
                              >
                                <h4 style={{ margin: 0 }}>Adults</h4>{" "}
                                {/* Label for Adults */}
                              </div>
                              <div className="TravelersQuantity1">
                                <button
                                  type="button"
                                  className="fa-solid fa-minus"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAdultChange(roomIndex, false);
                                  }}
                                ></button>
                                <span>{room.adults}</span>
                                <button
                                  type="button"
                                  className="fa-solid fa-plus"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAdultChange(roomIndex, true);
                                  }}
                                ></button>
                              </div>
                            </div>

                            <div className="adultsDropdownItem1">
                              <div
                                className="TravelersTextType1"
                                style={{ marginBottom: "5px" }}
                              >
                                <h4 style={{ margin: 0 }}>Children</h4>
                              </div>

                              {/* First dropdown for selecting child's age */}
                              {/* {room.children_ages.length < 2 && (
                                <div className="SelectedChildAge">
                                  <select
                                    value=""
                                    onChange={(e) => {
                                      const selectedAge = parseInt(
                                        e.target.value,
                                        10
                                      );
                                      setHotelTravelers((prev) => ({
                                        ...prev,
                                        rooms: prev.rooms.map((r, idx) =>
                                          idx === roomIndex
                                            ? {
                                                ...r,
                                                children: r.children + 1,
                                                children_ages: [
                                                  ...r.children_ages,
                                                  selectedAge,
                                                ],
                                              }
                                            : r
                                        ),
                                      }));
                                    }}
                                    className="child-count-dropdown" // Inline styles for width, padding, border, and border-radius
                                  >
                                    <option value="" disabled>
                                      Add Child
                                    </option>
                                    {Array.from({ length: 17 }, (_, i) => (
                                      <option key={i} value={i + 1}>
                                        {i + 1} Years
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              )} */}

                              {/* Display selected children with their age and remove option */}
                              {/* {room.children_ages.length > 0 && (
                                <div className="child-ages-container"></div>
                              )} */}
                              {/* {room.children_ages.length > 0 && (
                                <div className="child-ages-container">
                                  {room.children_ages.map((age, childIndex) => (
                                    <div
                                      className="childAgesContainer"
                                      key={childIndex}
                                    >
                                      <div className="child-age-tag">
                                        <span>{age} Years</span>
                                        <button
                                          type="button"
                                          className="remove-age fa-solid fa-times"
                                          onClick={() => {
                                            setHotelTravelers((prev) => ({
                                              ...prev,
                                              rooms: prev.rooms.map((r, idx) =>
                                                idx === roomIndex
                                                  ? {
                                                      ...r,
                                                      children: r.children - 1,
                                                      children_ages:
                                                        r.children_ages.filter(
                                                          (_, i) =>
                                                            i !== childIndex
                                                        ),
                                                    }
                                                  : r
                                              ),
                                            }));
                                          }}
                                        ></button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )} */}

                              {/* First child age dropdown: show only if no children yet */}
                              {room.children_ages.length === 0 && (
                                <div className="SelectedChildAge">
                                  <select
                                    value=""
                                    onChange={(e) => {
                                      const selectedAge = parseInt(
                                        e.target.value,
                                        10
                                      );
                                      setHotelTravelers((prev) => ({
                                        ...prev,
                                        rooms: prev.rooms.map((r, idx) =>
                                          idx === roomIndex
                                            ? {
                                                ...r,
                                                children: r.children + 1,
                                                children_ages: [
                                                  ...r.children_ages,
                                                  selectedAge,
                                                ],
                                              }
                                            : r
                                        ),
                                      }));
                                    }}
                                    className="child-count-dropdown"
                                  >
                                    <option value="" disabled>
                                      Add Child
                                    </option>
                                    {Array.from({ length: 17 }, (_, i) => (
                                      <option key={i} value={i + 1}>
                                        {i + 1} Years
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              )}

                              {/* After first child, show "Add another child" button */}
                              {room.children_ages.length === 1 &&
                                !showSecondChildDropdown[roomIndex] && (
                                  <div
                                    className="add-another-child-text"
                                    type="button"
                                    onClick={() =>
                                      setShowSecondChildDropdown((prev) => ({
                                        ...prev,
                                        [roomIndex]: true,
                                      }))
                                    }
                                  >
                                    Add another child
                                  </div>
                                )}

                              {/* Second child age dropdown: show only if user clicked "Add another child" */}
                              {room.children_ages.length === 1 &&
                                showSecondChildDropdown[roomIndex] && (
                                  <div className="SelectedChildAge">
                                    <select
                                      value=""
                                      onChange={(e) => {
                                        const selectedAge = parseInt(
                                          e.target.value,
                                          10
                                        );
                                        setHotelTravelers((prev) => ({
                                          ...prev,
                                          rooms: prev.rooms.map((r, idx) =>
                                            idx === roomIndex
                                              ? {
                                                  ...r,
                                                  children: r.children + 1,
                                                  children_ages: [
                                                    ...r.children_ages,
                                                    selectedAge,
                                                  ],
                                                }
                                              : r
                                          ),
                                        }));
                                        setShowSecondChildDropdown((prev) => ({
                                          ...prev,
                                          [roomIndex]: false,
                                        }));
                                      }}
                                      className="child-count-dropdown"
                                    >
                                      <option value="" disabled>
                                        Add Child
                                      </option>
                                      {Array.from({ length: 17 }, (_, i) => (
                                        <option key={i} value={i + 1}>
                                          {i + 1} Years
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                )}

                              {/* === THIS IS THE NEW PART: Display selected children with remove icons === */}
                              {room.children_ages.length > 0 && (
                                <div className="child-ages-container">
                                  {room.children_ages.map((age, childIndex) => (
                                    <div
                                      className="childAgesContainer"
                                      key={childIndex}
                                    >
                                      <div className="child-age-tag">
                                        <span>{age} Years</span>
                                        <button
                                          type="button"
                                          className="remove-age fa-solid fa-times"
                                          onClick={() => {
                                            setHotelTravelers((prev) => ({
                                              ...prev,
                                              rooms: prev.rooms.map((r, idx) =>
                                                idx === roomIndex
                                                  ? {
                                                      ...r,
                                                      children: r.children - 1,
                                                      children_ages:
                                                        r.children_ages.filter(
                                                          (_, i) =>
                                                            i !== childIndex
                                                        ),
                                                    }
                                                  : r
                                              ),
                                            }));
                                            // Reset the "add another" button state if we go from 2 children to 1
                                            if (
                                              room.children_ages.length === 2
                                            ) {
                                              setShowSecondChildDropdown(
                                                (prev) => ({
                                                  ...prev,
                                                  [roomIndex]: false,
                                                })
                                              );
                                            }
                                          }}
                                        ></button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Child age selectors */}
                        </div>
                      ))}
                      {/* Add room button */}
                      {hotelTravelers.rooms.length < 10 && (
                        <div className="addRoomDone">
                          <button
                            type="button"
                            className="add-room-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (getTotalTravelers() >= 14) {
                                showNotification(
                                  "Maximum 14 travelers allowed"
                                );
                                return;
                              }
                              setHotelTravelers((prev) => ({
                                ...prev,
                                rooms: [
                                  ...prev.rooms,
                                  {
                                    adults: 1,
                                    children: 0,
                                    children_ages: [], // Match API format
                                  },
                                ],
                              }));
                            }}
                          >
                            Add Another Room
                          </button>
                          <p onClick={() => setDropdownOpen(false)}>Done</p>
                        </div>
                      )}

                      {notification && (
                        <div className="traveler-limit-message">
                          {notification}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <button type="submit" className="homePageSearchFormGroupButton">
              Search
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default HotelsSearchForm;
