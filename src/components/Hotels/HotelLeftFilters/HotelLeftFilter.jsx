/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */

import { useEffect, useState } from "react";
import "./HotelLeftFilter.css";
import { GLOBAl, HOTELS } from "../../../config/constants";

const HotelLeftFilter = ({
  showFilters,
  toggleFilters,
  isMapOpen,
  handleOpenMap,
  handleMinChange,
  handleMaxChange,
  minValue,
  maxValue,
  onStarRatingChange,
  filteredHotels,
  setFilteredHotels,
  originalHotels,
  maxPricee,
  onRateTypeChange,
  selectedRateType,
  hotelResults,
}) => {
  // console.log(filteredHotels, "filteredHotels");

  const [selectedRating, setSelectedRating] = useState(0); // State to track selected rating
  // Add scroll to top helper function
  const scrollToTop = () => {
    const element = document.getElementsByClassName("hotelListing-page")[0];
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStarClick = (rating) => {
    // If clicking the same star, clear the filter
    const newRating = rating === selectedRating ? 0 : rating;
    setSelectedRating(newRating);
    onStarRatingChange(newRating); // Call the parent handler
    scrollToTop();
  };
  const handlePriceChange = (e, isMin = true) => {
    if (isMin) {
      handleMinChange(e);
    } else {
      handleMaxChange(e);
    }
  };
  const handleRadioChange = (e) => {
    const rateType = e.target.value;
    onRateTypeChange(rateType); // Call the function passed from the parent
    scrollToTop();
  };
  // Add these states at the top of your component
  const [propertySearch, setPropertySearch] = useState("");
  const [isPropertyDropdownOpen, setIsPropertyDropdownOpen] = useState(false);

  // Add these handler functions
  const handlePropertySearchChange = (e) => {
    setPropertySearch(e.target.value);
    if (e.target.value.length >= 1) {
      setIsPropertyDropdownOpen(true);
    } else {
      setIsPropertyDropdownOpen(false);
    }
  };

  const handlePropertySelect = (property) => {
    // Filter the filteredHotels to only include the selected hotel
    const selectedHotel = filteredHotels.find(
      (hotel) => hotel.hotel_search_id === property.hotel_search_id
    );
    setFilteredHotels(selectedHotel ? [selectedHotel] : []);
    setPropertySearch(property.name);
    setIsPropertyDropdownOpen(false);
    scrollToTop();
  };
  const [uniqueFacilities, setUniqueFacilities] = useState([]);
  const [facilitySearch, setFacilitySearch] = useState("");
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState([]);

  const [uniqueInclusions, setUniqueInclusions] = useState([]);
  const [inclusionSearch, setInclusionSearch] = useState("");
  const [showAllInclusions, setShowAllInclusions] = useState(false);
  const [selectedInclusions, setSelectedInclusions] = useState([]);

  const [isRefundable, setIsRefundable] = useState(false); // State for refundable filter
  const [isNonRefundable, setIsNonRefundable] = useState(false); // New state for non-refundable filter

  useEffect(() => {
    // Check if filteredHotels is not null or undefined
    if (filteredHotels) {
      // Extract unique facilities from filtered hotels
      const allFacilities = filteredHotels.flatMap((hotel) => hotel.facilities);
      const uniqueFacilitiesSet = new Set(allFacilities);
      setUniqueFacilities(Array.from(uniqueFacilitiesSet)); // Convert Set back to Array
    } else {
      setUniqueFacilities([]); // Reset unique facilities if filteredHotels is null
    }
  }, [filteredHotels]);
  useEffect(() => {
    // Check if filteredHotels is not null or undefined
    if (filteredHotels) {
      // Extract unique inclusions from filtered hotels
      const allInclusions = filteredHotels.flatMap(
        (hotel) => hotel.other_inclusions
      );
      const uniqueInclusionsSet = new Set(allInclusions);
      setUniqueInclusions(Array.from(uniqueInclusionsSet)); // Convert Set back to Array
    } else {
      setUniqueInclusions([]); // Reset unique inclusions if filteredHotels is null
    }
  }, [filteredHotels]);
  useEffect(() => {
    // Start with the original list of hotels
    if (Array.isArray(hotelResults) && hotelResults.length > 0) {
      let filtered = [...hotelResults];

      // Filter by selected facilities
      if (selectedFacilities.length > 0) {
        filtered = filtered.filter((hotel) =>
          selectedFacilities.every((facility) =>
            hotel.facilities.includes(facility)
          )
        );
      }

      // Filter by selected inclusions
      if (selectedInclusions.length > 0) {
        filtered = filtered.filter((hotel) =>
          selectedInclusions.every((inclusion) =>
            hotel.other_inclusions?.includes(inclusion)
          )
        );
      }

      // Filter by refundable status
      if (isRefundable && !isNonRefundable) {
        filtered = filtered.filter((hotel) => !hotel.non_refundable); // Only refundable hotels
      }

      // Filter by non-refundable status
      if (isNonRefundable && !isRefundable) {
        filtered = filtered.filter((hotel) => hotel.non_refundable); // Only non-refundable hotels
      }

      // If both refundable and non-refundable are selected, show both types
      if (isRefundable && isNonRefundable) {
        // No additional filtering required, show both refundable and non-refundable
      }

      // Ensure that we filter out hotels with invalid data like price 0
      filtered = filtered.filter(
        (hotel) => hotel.price_per_night > 0 || hotel.price > 0 // Adjust condition based on your price structure
      );

      setFilteredHotels(filtered); // Update the filtered hotels list
    }
  }, [
    selectedFacilities,
    selectedInclusions,
    isRefundable,
    isNonRefundable,
    hotelResults,
  ]);

  const handleCheckboxChange = (facility) => {
    setSelectedFacilities((prev) => {
      if (prev.includes(facility)) {
        // If facility is already selected, remove it
        return prev.filter((f) => f !== facility);
      } else {
        // If facility is not selected, add it
        return [...prev, facility];
      }
    });
    scrollToTop();
  };
  const handleRefundableChange = (e) => {
    setIsRefundable(e.target.checked);
    scrollToTop();
  };
  const handleNonRefundableChange = (e) => {
    setIsNonRefundable(e.target.checked);
    scrollToTop();
  };
  // const countRefundableHotels = () => {
  //   return filteredHotels.filter((hotel) => !hotel.non_refundable).length; // Count refundable hotels
  // };
  const iconMapping = {
    "free wifi": GLOBAl.FreeWifi,
    "free self parking": GLOBAl.SelfParking,
    "free valet parking": GLOBAl.ValetParking,
    "free parking": GLOBAl.Parking,
    "room only": GLOBAl.BedOnly,
    "free high-speed internet": GLOBAl.hightSpeedInternet,
    "breakfast buffet": GLOBAl.BreakFast,
    "free welcome drink": GLOBAl.FreeDrink,
    "free water park passes": GLOBAl.SwimmingPool,
    "bed and breakfast": GLOBAl.bedAndBreakfast,
    // Add more mappings as needed
  };
  return (
    <div
      className={`hotelListingFilterSection ${isMapOpen ? "isMapOpen" : ""}${
        showFilters ? "show" : ""
      }`}
    >
      <div className="hotelListingFilterSectionContainer">
        <div
          className="closerFilter closerFilterHotel"
          onClick={toggleFilters}
          id="Mobiler"
        >
          <i className="fas fa-times"></i>
        </div>
        {/* Trigger Button */}
        <div className="filterMapLoc">
          <img src={HOTELS.MAP} alt="Map" />
          <button onClick={() => handleOpenMap()}>Open on Map</button>
        </div>
        <div className="accordion-body hotelListingAccordianBody">
          <div className="airlineSeachInputBar property-search-container">
            <h4>Search by Property name</h4>
            <input
              type="text"
              name="propertySearchbar"
              id="propertySearchbar"
              placeholder="Search"
              value={propertySearch}
              onChange={handlePropertySearchChange}
            />
            {propertySearch && (
              <button
                className="hotel-search-clear-btn clearHotelButtonSearch"
                onClick={() => {
                  setPropertySearch("");
                  setIsPropertyDropdownOpen(false);
                  setFilteredHotels(originalHotels);
                }}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
            {isPropertyDropdownOpen && (
              <div className="hotel-search-dropdown hotel-search-dropdownLeftFilter">
                {propertySearch.length < 3 ? (
                  <div className="no-results-message">
                    Please type at least 3 characters
                  </div>
                ) : filteredHotels.filter((hotel) =>
                    hotel.name
                      .toLowerCase()
                      .includes(propertySearch.toLowerCase())
                  ).length > 0 ? (
                  filteredHotels
                    .filter((hotel) =>
                      hotel.name
                        .toLowerCase()
                        .includes(propertySearch.toLowerCase())
                    )
                    .map((hotel) => (
                      <div
                        key={hotel.hotel_search_id}
                        className="hotel-search-dropdown-item"
                        onClick={() => handlePropertySelect(hotel)} // Ensure this calls the select function
                      >
                        <i className="fas fa-hotel hotel-search-dropdown-icon"></i>
                        <div>
                          <div className="hotel-search-label">{hotel.name}</div>
                          <div className="hotel-search-location">
                            {hotel.address}
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="no-results-message">No results found</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="hotelListingFilterBorderr"></div>
        <div className="hotelListingFilterHeading">
          <h5>Filter by:</h5>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div className="hotelFilterPriceRange">
          <h3>Price Range</h3>
          <div className="range-slider">
            <div className="range-track"></div>
            <div
              className="range-progress"
              style={{
                left: `${(minValue / maxPricee) * 100}%`,
                width: `${((maxValue - minValue) / maxPricee) * 100}%`,
              }}
            ></div>
            <input
              type="range"
              min="0"
              max={maxPricee}
              value={minValue}
              onChange={(e) => handlePriceChange(e, true)}
            />
            <input
              type="range"
              min="0"
              max={maxPricee}
              value={maxValue}
              onChange={(e) => handlePriceChange(e, false)}
            />
          </div>
          <div className="price-labelss">
            <span>USD {minValue}</span>
            <span>USD {maxValue.toFixed(2)}</span>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian "
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="airlineSeachInputBar property-search-container">
              <h4>Rate Plan</h4>
            </div>
            {/* New Radio Buttons */}
            <div className="ratePlanLeftFilterRadios">
              <div className="ratePlanLeftFilter">
                <label>
                  <input
                    type="radio"
                    name="rateType"
                    value="nightly"
                    checked={selectedRateType === "nightly"} // Set checked based on selectedRateType
                    onChange={handleRadioChange}
                  />
                  Nightly Rate
                </label>
              </div>
              <div className="ratePlanLeftFilter">
                <label>
                  <input
                    type="radio"
                    name="rateType"
                    value="total"
                    checked={selectedRateType === "total"}
                    onChange={handleRadioChange}
                  />
                  Total Rate
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian "
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="airlineSeachInputBar property-search-container">
              <h4>Star Rating</h4>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <span
                    key={rating}
                    className={`star ${
                      rating <= selectedRating ? "selected" : ""
                    }`}
                    onClick={() => handleStarClick(rating)}
                  >
                    <i className="fas fa-star"></i>{" "}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">
                Property Cancellation Options
              </h4>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    defaultValue
                    checked={isRefundable}
                    onChange={handleRefundableChange} // Call the handler on change
                    id="FreeCancellationCheckbox"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="FreeeCancellationCheckbox"
                  >
                    Refundable
                  </label>
                </div>
                <div className="hotelFilterRightText">
                  {/* {countRefundableHotels()} */}
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    checked={isNonRefundable}
                    onChange={handleNonRefundableChange}
                    id="NonRefundableCheckbox"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="NonRefundableCheckbox"
                  >
                    Non-Refundable
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hotelListingFilterBorder"></div>

        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Key Facilities</h4>
              <div className="airlineSeachInputBar">
                <input
                  type="text"
                  name="keyFacilitiesSearchbar"
                  id="keyFacilitiesSearchbar"
                  placeholder="Search"
                  value={facilitySearch}
                  onChange={(e) => setFacilitySearch(e.target.value)} // Update state on input change
                />
              </div>

              {/* Show either 6 items or all items based on showAllFacilities state */}
              {uniqueFacilities
                .filter((facility) =>
                  facility.toLowerCase().includes(facilitySearch.toLowerCase())
                )
                .slice(0, showAllFacilities ? undefined : 6) // Show all if showAllFacilities is true, otherwise show first 6
                .map((facility, index) => (
                  <div className="hotelFilterCheckboxesText" key={index}>
                    <div className="hotelFilterLeftText">
                      <input
                        className="hotelFilterCheckboxes"
                        type="checkbox"
                        checked={selectedFacilities.includes(facility)} // Check if facility is selected
                        onChange={() => handleCheckboxChange(facility)} // Ensure this line is present
                        id={`facility-${index}`} // Ensure unique IDs
                      />
                      <label
                        className="hotelFilterCheckboxesLabel"
                        htmlFor={`facility-${index}`}
                      >
                        {facility}
                      </label>
                    </div>
                    <div className="hotelFilterRightText">
                      {/* Count or any other info */}
                    </div>
                  </div>
                ))}

              {/* Show More/Less Button */}
              {uniqueFacilities.filter((facility) =>
                facility.toLowerCase().includes(facilitySearch.toLowerCase())
              ).length > 6 && ( // Only show the button if there are more than 6 filtered facilities
                <div
                  className="showMoreAirlines"
                  onClick={() => setShowAllFacilities(!showAllFacilities)}
                  style={{ cursor: "pointer" }}
                >
                  {showAllFacilities ? "Show Less" : "Show More"}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>

        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Inclusions</h4>
              <div className="airlineSeachInputBar">
                <input
                  type="text"
                  name="inclusionSearchbar"
                  id="inclusionSearchbar"
                  placeholder="Search"
                  value={inclusionSearch}
                  onChange={(e) => setInclusionSearch(e.target.value)} // Update state on input change
                />
              </div>

              {/* Show either 6 items or all items based on showAllInclusions state */}
              {uniqueInclusions
                .filter((inclusion) =>
                  inclusion
                    ?.toLowerCase()
                    .includes(inclusionSearch.toLowerCase())
                )
                .slice(0, showAllInclusions ? undefined : 6) // Show all if showAllInclusions is true, otherwise show first 6
                .map((inclusion, index) => (
                  <div className="hotelFilterCheckboxesText" key={index}>
                    <div className="hotelFilterLeftText">
                      <input
                        className="hotelFilterCheckboxes"
                        type="checkbox"
                        checked={selectedInclusions.includes(inclusion)} // Check if inclusion is selected
                        onChange={() => {
                          setSelectedInclusions((prev) => {
                            if (prev.includes(inclusion)) {
                              return prev.filter((i) => i !== inclusion); // Remove if already selected
                            } else {
                              return [...prev, inclusion]; // Add if not selected
                            }
                          });
                          scrollToTop(); // Scroll to top on change
                        }} // Ensure this line is present
                        id={`inclusion-${index}`} // Ensure unique IDs
                      />
                      <label
                        className="hotelFilterCheckboxesLabel"
                        htmlFor={`inclusion-${index}`}
                      >
                        {iconMapping[inclusion.toLowerCase()] && ( // Check if an icon exists for the inclusion
                          <img
                            src={iconMapping[inclusion.toLowerCase()]} // Get the icon from the mapping
                            alt={inclusion}
                            className="inclusionHotelListingFilterIcon" // Add a class for styling if// Adjust size and margin as needed
                          />
                        )}
                        {inclusion}
                      </label>
                    </div>
                    <div className="hotelFilterRightText">
                      {/* Count or any other info */}
                    </div>
                  </div>
                ))}
              {/* Show More/Less Button */}
              {uniqueInclusions.filter((inclusion) =>
                inclusion
                  ?.toLowerCase()
                  ?.includes(inclusionSearch.toLowerCase())
              ).length > 6 && ( // Only show the button if there are more than 6 filtered inclusions
                <div
                  className="showMoreAirlines"
                  onClick={() => setShowAllInclusions(!showAllInclusions)}
                  style={{ cursor: "pointer" }}
                >
                  {showAllInclusions ? "Show Less" : "Show More"}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelLeftFilter;
