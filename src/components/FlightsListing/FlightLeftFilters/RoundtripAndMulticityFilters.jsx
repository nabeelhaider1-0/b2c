/* eslint-disable react/prop-types */

const FlightListingRoundtripLeftFilters = ({
  handleMinChange,
  handleMaxChange,
  minValueArrival,
  maxValueArrival,
  handleMinArrivalChange,
  handleMaxArrivalChange,
  handleCheckboxChange,
  convertMinutesToTime,
  directFlightsCount,
  oneStopFlightsCount,
  twoOrMoreStopsFlightsCount,
  getStartingPriceForFlightType,
  // formatDayOfWeek,
  getAirlineName,
  getAirlineFlightCount,
  getAirlineFlightPrices,
  operatedByCodes,
  handleAirlineCheckboxChange,
  handleClearAllFilters,
  showFilters,
  toggleFilters,
  selectedFilters,
  filteredFlights,
  getCityName,
  minValue,
  maxValue,
  selectedAirlines,
  searchTerm,
  setSearchTerm,
  showAllAirlines,
  displayedAirlines,
  setShowAllAirlines,
  AIRLINES_TO_SHOW,
  minValuePrice,
  maxValuePrice,
  handleMinPriceChange,
  handleMaxPriceChange,
  showMultiAirlines,
  handleMultiAirlineToggle,
  displayedFlights,
}) => {
  return (
    <>
      <div
        className={`flightsListingFilterSection ${showFilters ? "show" : ""}`}
      >
        <div className="flightsListingFilterSectionContainer">
          <div className="closerFilter" onClick={toggleFilters} id="Mobiler">
            <i className="fas fa-times"></i>
          </div>
          <div className="flightsListingFilterHeading">
            <h5>Filter by:</h5>
            <button
              className="clearAllFiltersLeft"
              onClick={handleClearAllFilters}
            >
              Clear All
            </button>
          </div>
          <div className="flightsListingFilterBorder"></div>
          <div className="accordion-item">
            <div
              id="collapseTwo1"
              className="accordion-collapse collapse show"
              aria-labelledby="headingTwo1"
            >
              <div className="accordion-body flightsListingAccordianBody">
                <div className="hotelFilterPriceRange">
                  <h3>Price Range</h3>
                  <div className="range-slider">
                    <div className="range-track"></div>
                    <div
                      className="range-progress"
                      style={{
                        left: `${(minValuePrice / maxValuePrice) * 100}%`,
                        width: `${
                          ((maxValuePrice - minValuePrice) / maxValuePrice) *
                          100
                        }%`,
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max={maxValuePrice}
                      value={minValuePrice}
                      onChange={handleMinPriceChange}
                    />
                    <input
                      type="range"
                      min="0"
                      max={maxValuePrice}
                      value={maxValuePrice}
                      readOnly
                      // onChange={handleMaxPriceChange}
                    />
                  </div>
                  <div className="price-labelss">
                    <span>
                      {displayedFlights[0]?.fare_currency} {minValuePrice}
                    </span>
                    <span>
                      {" "}
                      {displayedFlights[0]?.fare_currency} {maxValuePrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flightsListingFilterBorder"></div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo1">
              <button
                className="accordion-button collapsed flightsListingAccordianButton
                            flightsListingAccordianButton1"
                type="button"
                aria-expanded="true"
                aria-controls="collapseTwo1"
              >
                <span>Times</span>
                <span className="from-text">From</span>
              </button>
            </h2>
            <div
              id="collapseTwo1"
              className="accordion-collapse collapse show"
              aria-labelledby="headingTwo1"
            >
              <div className="accordion-body flightsListingAccordianBody">
                <div className="flightFilterPriceRange">
                  <h3>
                    Departure -{" "}
                    {filteredFlights[0]?.legs &&
                    filteredFlights[0]?.legs.length > 0
                      ? `${getCityName(
                          filteredFlights[0].legs[0][0].origin
                        )} (${filteredFlights[0].legs[0][0].origin})`
                      : "No departure information available"}
                  </h3>

                  <div className="time-labels">
                    <span>
                      {/* {filteredFlights[0]?.legs &&
                      filteredFlights[0]?.legs.length > 0
                        ? formatDayOfWeek(
                            filteredFlights[0].legs[0][0].departure_date
                          )
                        : "N/A"}
                      {"\u00A0".repeat(2)} */}
                      {convertMinutesToTime(minValue)}
                    </span>
                    <span>{convertMinutesToTime(maxValue)}</span>
                  </div>
                  <div className="range-slider">
                    <div className="range-track"></div>
                    <div
                      className="range-progress"
                      style={{
                        left: `${(minValue / 1440) * 100}%`,
                        width: `${((maxValue - minValue) / 1440) * 100}%`,
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max="1440"
                      value={minValue}
                      onChange={handleMinChange}
                    />
                    <input
                      type="range"
                      min="0"
                      max="1440"
                      value={maxValue}
                      onChange={handleMaxChange}
                    />
                  </div>
                </div>
                <div className="flightFilterPriceRange">
                  <h3>
                    Arrival -{" "}
                    {filteredFlights[0]?.legs &&
                    filteredFlights[0]?.legs.length > 0
                      ? `${getCityName(
                          filteredFlights[0].legs[1][0].destination // Changed from origin to destination
                        )} (${filteredFlights[0].legs[1][0].destination})` // Changed from origin to destination
                      : "No arrival information available"}
                  </h3>

                  <div className="time-labels">
                    <span>
                      {/* {filteredFlights[0]?.legs &&
                      filteredFlights[0]?.legs.length > 0
                        ? formatDayOfWeek(
                            filteredFlights[0].legs[1][0].arrival_date // Changed from departure_date to arrival_date
                          )
                        : "N/A"}
                      {"\u00A0".repeat(2)} */}
                      {convertMinutesToTime(minValueArrival)}
                    </span>
                    <span>{convertMinutesToTime(maxValueArrival)}</span>
                  </div>
                  <div className="range-slider">
                    <div className="range-track"></div>
                    <div
                      className="range-progress"
                      style={{
                        left: `${(minValueArrival / 1440) * 100}%`, // Ensure minValue is for arrival
                        width: `${
                          ((maxValueArrival - minValueArrival) / 1440) * 100
                        }%`,
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max="1440"
                      value={minValueArrival} // Ensure minValue is for arrival
                      onChange={handleMinArrivalChange} // Ensure handleMinChange is for arrival
                    />
                    <input
                      type="range"
                      min="0"
                      max="1440"
                      value={maxValueArrival} // Ensure maxValue is for arrival
                      onChange={handleMaxArrivalChange} // Ensure handleMaxChange is for arrival
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flightsListingFilterBorder"></div>
          <div
            className="accordion flightsListingAccordian"
            id="categoryAccordion"
          >
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button collapsed flightsListingAccordianButton flightsListingAccordianButton1"
                  type="button"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  <span>Stops</span>
                  <span className="from-text">From</span>
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse show"
                aria-labelledby="headingOne"
              >
                <div className="accordion-body flightsListingAccordianBody">
                  {directFlightsCount > 0 && (
                    <div className="flightFilterCheckboxesText">
                      <div className="flightFilterLeftText">
                        <input
                          className="flightFilterCheckboxes"
                          type="checkbox"
                          id="direct"
                          checked={selectedFilters.direct}
                          onChange={handleCheckboxChange}
                        />
                        <label
                          className="flightFilterCheckboxesLabel"
                          htmlFor="direct"
                        >
                          Direct ({directFlightsCount})
                        </label>
                      </div>
                      <div className="flightFilterRightText">
                        {getStartingPriceForFlightType("direct")}
                      </div>
                    </div>
                  )}

                  {oneStopFlightsCount > 0 && (
                    <div className="flightFilterCheckboxesText">
                      <div className="flightFilterLeftText">
                        <input
                          className="flightFilterCheckboxes"
                          type="checkbox"
                          id="oneStop"
                          checked={selectedFilters.oneStop}
                          onChange={handleCheckboxChange}
                        />
                        <label
                          className="flightFilterCheckboxesLabel"
                          htmlFor="oneStop"
                        >
                          1 Stop ({oneStopFlightsCount})
                        </label>
                      </div>
                      <div className="flightFilterRightText">
                        {getStartingPriceForFlightType("oneStop")}
                      </div>
                    </div>
                  )}

                  {twoOrMoreStopsFlightsCount > 0 && (
                    <div className="flightFilterCheckboxesText">
                      <div className="flightFilterLeftText">
                        <input
                          className="flightFilterCheckboxes"
                          type="checkbox"
                          id="twoOrMoreStops"
                          checked={selectedFilters.twoOrMoreStops}
                          onChange={handleCheckboxChange}
                        />
                        <label
                          className="flightFilterCheckboxesLabel"
                          htmlFor="twoOrMoreStops"
                        >
                          2+ Stops ({twoOrMoreStopsFlightsCount})
                        </label>
                      </div>
                      <div className="flightFilterRightText">
                        {getStartingPriceForFlightType("twoOrMoreStops")}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div
            className="accordion flightsListingAccordian"
            id="timesResultsAccordion"
          >
            <div className="flightsListingFilterBorder"></div>
            <div
              className="accordion flightsListingAccordian AirlineResultsAccordion"
              id="AirlineResultsAccordion"
            >
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                  <button
                    className="accordion-button collapsed flightsListingAccordianButton
                            flightsListingAccordianButton1"
                    type="button"
                    aria-expanded="true"
                    aria-controls="collapseTwo1"
                  >
                    <span>Airline</span>
                    <span>From</span>
                  </button>
                </h2>
                <div className="airlineSeachInputBar">
                  <div className="searchAirlineinputContainer">
                    <input
                      type="text"
                      name="airlineSearchbar"
                      id="airlineSearchbar"
                      placeholder="Search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        aria-label="Clear search"
                      >
                        <i className="fa-solid fa-times"></i>
                      </button>
                    )}
                  </div>
                </div>
                <div className="flightFilterCheckboxesText">
                  <div className="flightFilterLeftText">
                    <input
                      className="flightFilterCheckboxes"
                      type="checkbox"
                      id="multiAirlines"
                      checked={showMultiAirlines}
                      onChange={handleMultiAirlineToggle}
                    />
                    <label
                      className="flightFilterCheckboxesLabel"
                      htmlFor="multiAirlines"
                    >
                      Show multi- Airlines itinerary
                    </label>
                  </div>
                </div>
                <div className="flightsListingFilterBorderner"></div>
                <div
                  id="collapseFive"
                  className="accordion-collapse collapse show"
                  aria-labelledby="headingFive"
                >
                  <div className="accordion-body flightsListingAccordianBody">
                    {displayedAirlines.map((code) => {
                      const airlineName = getAirlineName(code);
                      const flightCount = getAirlineFlightCount(code); // Get the count of flights for the airline
                      // Get prices for the current airline code
                      const airlinePrices = getAirlineFlightPrices(code);

                      // Calculate the lowest price for the filtered flights
                      const lowestPrice =
                        airlinePrices.length > 0
                          ? `${
                              displayedFlights[0]?.fare_currency
                            } ${new Intl.NumberFormat("en-US", {
                              style: "decimal",
                            }).format(Math.min(...airlinePrices).toFixed(2))}` //
                          : `${displayedFlights[0]?.fare_currency} 0.00`;
                      return (
                        <div className="flightFilterCheckboxesText" key={code}>
                          <div className="flightFilterLeftText">
                            <input
                              className="flightFilterCheckboxes"
                              type="checkbox"
                              id={code} // Use the airline code as the checkbox ID
                              checked={selectedAirlines.has(code)}
                              onChange={handleAirlineCheckboxChange}
                            />
                            <label
                              className="flightFilterCheckboxesLabel"
                              htmlFor={code}
                            >
                              {airlineName} (
                              {flightCount.toString().padStart(2, "0")}){" "}
                              {/* Display the airline name with flight count */}
                            </label>
                          </div>
                          <div className="flightFilterRightText">
                            {lowestPrice}{" "}
                            {/* Display the lowest price for the airline */}
                          </div>
                        </div>
                      );
                    })}
                    {searchTerm === "" &&
                      operatedByCodes.length > AIRLINES_TO_SHOW && (
                        <div
                          className="showMoreAirlines"
                          onClick={() => setShowAllAirlines(!showAllAirlines)}
                        >
                          {showAllAirlines ? "Show Less" : "Show More"}
                        </div>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlightListingRoundtripLeftFilters;
