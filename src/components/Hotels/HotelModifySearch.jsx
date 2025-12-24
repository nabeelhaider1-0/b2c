/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import HotelsSearchForm from "../Homepage/HotelsSearchForm";

const HotelModifySearch = ({ hotelTravelers, setHotelTravelers }) => {
  const [searchData, setSearchData] = useState(null);
  // Function to load data from localStorage with validation
  const loadSearchData = () => {
    const storedData = localStorage.getItem("hotelSearchPayload");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        // Validate required fields exist
        if (
          parsedData?.destination &&
          parsedData?.checkin &&
          parsedData?.checkout
        ) {
          setSearchData(parsedData);
        } else {
          console.warn("Invalid hotel search data structure");
        }
      } catch (error) {
        console.error("Error parsing stored hotel search data:", error);
      }
    }
  };
  // Listen for changes in localStorage and custom events
  useEffect(() => {
    loadSearchData(); // Initial load

    // Handle both storage events and custom events
    const handleStorageUpdate = (event) => {
      if (event.type === "storage" && event.key === "hotelSearchPayload") {
        loadSearchData();
      } else if (event.type === "hotelSearchUpdated") {
        // Handle custom event with potential payload
        const newData =
          event.detail ||
          JSON.parse(localStorage.getItem("hotelSearchPayload"));
        if (newData) {
          setSearchData(newData);
        }
      }
    };

    // Subscribe to both storage and custom events
    window.addEventListener("storage", handleStorageUpdate);
    window.addEventListener("hotelSearchUpdated", handleStorageUpdate);

    return () => {
      // Cleanup both event listeners
      window.removeEventListener("storage", handleStorageUpdate);
      window.removeEventListener("hotelSearchUpdated", handleStorageUpdate);
    };
  }, []);

  // Format date function
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
    });
  };
  const totalTravelers = hotelTravelers?.rooms?.reduce((sum, room) => {
    return sum + (room.adults || 0) + (room.children || 0);
  }, 0);

  const [isExpanded, setIsExpanded] = useState(false); // Add this new state
  const wrapperRef = useRef(null);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExpanded]);
  const [hotelLoading, setHotelLoading] = useState(false);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };
  // console.log(searchData, "Searching Data");
  return (
    <>
      <div className="flightsListingPageSearch" ref={wrapperRef}>
        {/* Add collapsible header */}
        <div
          className={`search-collapse-header ${isExpanded ? "expanded" : ""}`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="search-summary">
            <>
              <span className="trip-summary">
                {searchData?.destination?.name || "Select Destination"}
                <span className="date-summary">
                  {" , "}
                  {searchData
                    ? `${formatDate(searchData.checkin)} - ${formatDate(
                        searchData.checkout
                      )}`
                    : "Select Dates"}
                </span>
                <span className="travelers-summary">
                  {" , "}
                  {totalTravelers} Guest{totalTravelers !== 1 ? "s" : ""},{" "}
                  {hotelTravelers?.rooms?.length} Room
                  {hotelTravelers?.rooms?.length !== 1 ? "s" : ""}
                </span>
              </span>
            </>
          </div>
          <button
            className="collapse-toggle"
            aria-label={
              isExpanded ? "Collapse search form" : "Expand search form"
            }
          >
            <i
              className={`fa-solid fa-chevron-${isExpanded ? "up" : "down"}`}
            ></i>
          </button>
        </div>
        {isExpanded && (
          <div className="ModifyFormColor">
            <HotelsSearchForm
              hotelTravelers={hotelTravelers}
              setHotelTravelers={setHotelTravelers}
              hotelLoading={hotelLoading}
              setHotelLoading={setHotelLoading}
              toggleExpand={toggleExpand}
              initialValues={searchData}
              classNamehotelHomeMapper="hotelHomeMapper"
              classNamehotelLocation="classNamehotelLocationer"
              classNamehotelHomeInputDrop="classNamehotelHomeInputDrop"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default HotelModifySearch;
