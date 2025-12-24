/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import "./FlightsListing.css";
import { useState, useEffect } from "react";
import FlightsSearchForm from "../Homepage/FlightsSearchForm";

const FlightsModifySearch = ({ travelers, setTravelers }) => {
  const [loading, setLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchData, setSearchData] = useState(null);

  // Live summary state that updates as the user edits the modify form
  const [liveFormData, setLiveFormData] = useState(null);
  const handleFormChange = (partial) => {
    setLiveFormData((prev) => ({ ...(prev || {}), ...partial }));
  };

  // Function to load data from localStorage with validation
  const loadSearchData = () => {
    const storedData = localStorage.getItem("flightSearchPayload");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        // Validate payload based on type
        if (parsedData?.type === "multicity") {
          const segments = parsedData?.origindestinationinfo;
          const isValidMultiCity =
            Array.isArray(segments) &&
            segments.length > 0 &&
            segments.every(
              (s) => s?.origin && s?.destination && s?.departure_date
            );
          if (isValidMultiCity) {
            setSearchData(parsedData);
          }
        } else if (
          parsedData?.origin &&
          parsedData?.destination &&
          parsedData?.departure_date
        ) {
          // One-way / return structure
          setSearchData(parsedData);
        }
      } catch (error) {
        console.error("Error parsing stored flight search data:", error);
      }
    }
  };

  // Listen for changes in localStorage and custom events
  useEffect(() => {
    loadSearchData(); // Initial load

    // Handle both storage events and custom events
    const handleStorageUpdate = (event) => {
      if (event.type === "storage" && event.key === "flightSearchPayload") {
        loadSearchData();
      } else if (event.type === "flightSearchUpdated") {
        // Handle custom event with potential payload
        const newData =
          event.detail ||
          JSON.parse(localStorage.getItem("flightSearchPayload"));
        if (newData) {
          setSearchData(newData);
        }
      }
    };

    // Subscribe to both storage and custom events
    window.addEventListener("storage", handleStorageUpdate);
    window.addEventListener("flightSearchUpdated", handleStorageUpdate);

    return () => {
      // Cleanup both event listeners
      window.removeEventListener("storage", handleStorageUpdate);
      window.removeEventListener("flightSearchUpdated", handleStorageUpdate);
    };
  }, []);

  // Use localStorage data if available, otherwise use location state data
  const finalFormData = searchData;
  // Merge live changes for child so inputs reflect selections immediately
  const finalFormDataForChild = {
    ...(finalFormData || {}),
    ...(liveFormData || {}),
  };

  const totalTravelers =
    travelers?.adults + travelers?.children + travelers?.infants;

  const [isExpanded, setIsExpanded] = useState(false); // Add this new state

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  // Display labels from payload only (no airport JSON lookup)
  return (
    <>
      <div className="flightsListingPageSearch">
        {/* Add collapsible header */}
        <div
          className={`search-collapse-header ${isExpanded ? "expanded" : ""}`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="search-summary">
            <>
              <span className="trip-summary">
                {(liveFormData?.type || finalFormData?.type) === "multicity" ? (
                  // Multi-city trip summary
                  <>
                    {(
                      liveFormData?.origindestinationinfo ||
                      finalFormData?.origindestinationinfo
                    )?.map((segment, index) => (
                      <span key={index}>
                        {index > 0 && " → "}
                        {segment.originCity || segment.origin} to{" "}
                        {segment.destinationCity || segment.destination}
                        <span className="date-summary">
                          {", "}
                          {new Date(segment.departure_date)
                            .toLocaleDateString("en-US", {
                              day: "numeric",
                              month: "long",
                            })
                            .split(" ")
                            .reverse()
                            .join(" ")}
                        </span>
                      </span>
                    ))}
                  </>
                ) : (
                  // One-way and round-trip summary (existing code)
                  <>
                    {(liveFormData?.origin || finalFormData?.origin) &&
                    (liveFormData?.destination || finalFormData?.destination)
                      ? `${
                          liveFormData?.originCity ||
                          finalFormData?.originCity ||
                          liveFormData?.origin ||
                          finalFormData.origin
                        } to ${
                          liveFormData?.destinationCity ||
                          finalFormData?.destinationCity ||
                          liveFormData?.destination ||
                          finalFormData.destination
                        }`
                      : "Select Flight"}
                    {(liveFormData?.departure_date ||
                      finalFormData?.departure_date) && (
                      <span className="date-summary">
                        {" , "}
                        {new Date(
                          liveFormData?.departure_date ||
                            finalFormData?.departure_date
                        )
                          .toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "long",
                          })
                          .split(" ")
                          .reverse()
                          .join(" ")}
                        {(liveFormData?.return_date ||
                          finalFormData?.return_date) &&
                          (liveFormData?.type || finalFormData.type) ===
                            "return" && (
                            <>
                              {" - "}
                              {new Date(
                                liveFormData?.return_date ||
                                  finalFormData?.return_date
                              )
                                .toLocaleDateString("en-US", {
                                  day: "numeric",
                                  month: "long",
                                })
                                .split(" ")
                                .reverse()
                                .join(" ")}
                            </>
                          )}
                      </span>
                    )}
                  </>
                )}
                <span className="travelers-summary">
                  {" , "}
                  {totalTravelers} Traveler{totalTravelers !== 1 ? "s" : ""}
                </span>
                {(liveFormData?.cabin || finalFormData?.cabin) && (
                  <span className="cabin-summary">
                    {" , "}
                    {(liveFormData?.cabin || finalFormData?.cabin)
                      .charAt(0)
                      .toUpperCase() +
                      (liveFormData?.cabin || finalFormData?.cabin).slice(
                        1
                      )}{" "}
                    Class
                  </span>
                )}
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
            <FlightsSearchForm
              errorMessage={errorMessage}
              setErrorMessage={setErrorMessage}
              showErrorModal={showErrorModal}
              setShowErrorModal={setShowErrorModal}
              loading={loading}
              setLoading={setLoading}
              finalFormData={finalFormDataForChild}
              travelers={travelers}
              setTravelers={setTravelers}
              toggleExpand={toggleExpand}
              onFormChange={handleFormChange}
              classNameTravelers="flightsTravelers"
              classNameTravelersMulticity="flightsTravelersMultiCity"
              classNameDaterange="flightsDaterr"
              classNameDateRangeMulticity="flightsDaterrMultiCity"
              classNameReverser="flightsReverser"
              classNameReverserMulticity="flightsReverserMultiCity"
              classNameOneTriper="classNameOneTriper"
            />
          </div>
        )}
      </div>
    </>
  );
};
export default FlightsModifySearch;
