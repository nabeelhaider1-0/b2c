import { useState } from "react";
import { SVGS } from "../../config/constants";

/* eslint-disable react/prop-types */
const FlightTopFilters1 = ({
  activePricwFilter,
  lowestPrice,
  highestPrice,
  handleFilterChange,
  toggleFilters,
  flightDurations,
  airlineSort,
  earliestDeparture,
  latestDeparture,
  earliestArrival,
  latestArrival,
}) => {
  // Initialize airline sort direction based on airlineSort prop
  const initialAirlineSortDirection =
    airlineSort === "airlineAZ"
      ? "asc"
      : airlineSort === "airlineZA"
      ? "desc"
      : "asc";
  // Initialize departure sort direction
  const initialDepartureSortDirection =
    earliestDeparture === "earliestDep"
      ? "asc"
      : latestDeparture === "latestDep"
      ? "desc"
      : "asc";
  // Initialize Arrival sort direction
  const initialArrivalSortDirection =
    earliestArrival === "earliestArrival"
      ? "asc"
      : latestArrival === "latestArrival"
      ? "desc"
      : "asc";
  // Initialize sort direction based on activePriceFilter prop
  const initialSortDirection =
    activePricwFilter === lowestPrice
      ? "desc"
      : activePricwFilter === highestPrice
      ? "desc"
      : "asc";
  // Initialize sort direction for duration
  const initialDurationSortDirection =
    flightDurations === "quickest"
      ? "asc"
      : flightDurations === "longest"
      ? "desc"
      : "asc";
  const [priceSortDirection, setPriceSortDirection] =
    useState(initialSortDirection);
  const [durationSortDirection, setDurationSortDirection] = useState(
    initialDurationSortDirection
  );
  const [airlineSortDirection, setAirlineSortDirection] = useState(
    initialAirlineSortDirection
  );
  const [departureSortDirection, setDepartureSortDirection] = useState(
    initialDepartureSortDirection
  );
  const [arrivalSortDirection, setArrivalSortDirection] = useState(
    initialArrivalSortDirection
  );

  const [isDepartureClicked, setIsDepartureClicked] = useState(false);
  const [isArrivalClicked, setIsArrivalClicked] = useState(false);
  const [isDurationClicked, setIsDurationClicked] = useState(false);
  const [isPriceClicked, setIsPriceClicked] = useState(true);
  const [isAirlineClicked, setIsAirlineClicked] = useState(!!airlineSort);
  const handlePriceToggle = () => {
    setIsPriceClicked(true);
    setIsDurationClicked(false);
    setIsAirlineClicked(false);
    setIsDepartureClicked(false);
    setIsArrivalClicked(false);
    const newDirection = priceSortDirection === "desc" ? "asc" : "desc"; // Toggle direction
    setPriceSortDirection(newDirection);
    handleFilterChange(newDirection === "asc" ? "lowest" : "highest");
  };

  const handleDurationToggle = () => {
    setIsDurationClicked(true);
    setIsPriceClicked(false);
    setIsAirlineClicked(false);
    setIsDepartureClicked(false);
    setIsArrivalClicked(false);
    setPriceSortDirection("asc");
    const newDirection = durationSortDirection === "desc" ? "asc" : "desc";
    setDurationSortDirection(newDirection);
    handleFilterChange(newDirection === "asc" ? "quickest" : "longest");
  };

  const handleAirlineToggle = () => {
    setIsAirlineClicked(true);
    setIsDurationClicked(false);
    setIsPriceClicked(false);
    setIsDepartureClicked(false);
    setIsArrivalClicked(false);
    const newDirection = airlineSortDirection === "desc" ? "asc" : "desc";
    setAirlineSortDirection(newDirection);
    handleFilterChange(newDirection === "asc" ? "airlineAZ" : "airlineZA");
  };

  // Add new handler function after other handlers
  const handleDepartureToggle = () => {
    setIsDepartureClicked(true);
    setIsPriceClicked(false);
    setIsDurationClicked(false);
    setIsAirlineClicked(false);
    setIsArrivalClicked(false);
    const newDirection = departureSortDirection === "desc" ? "asc" : "desc";
    setDepartureSortDirection(newDirection);
    handleFilterChange(newDirection === "asc" ? "earliestDep" : "latestDep");
  };
  // Add new handler function after other handlers
  const handleArrivalToggle = () => {
    setIsArrivalClicked(true);
    setIsDepartureClicked(false);
    setIsPriceClicked(false);
    setIsDurationClicked(false);
    setIsAirlineClicked(false);
    const newDirection = arrivalSortDirection === "desc" ? "asc" : "desc";
    setArrivalSortDirection(newDirection);
    handleFilterChange(
      newDirection === "asc" ? "earliestArrival" : "latestArrival"
    );
  };
  return (
    <>
      <div className="DepartureSelectWithFilters">
        <div className="allLeftFilterButton" id="Mobiler">
          <button onClick={toggleFilters}>
            All Filters <i className="fa-solid fa-sliders"></i>
          </button>
        </div>

        <div className="sorting-filter-bar">
          <div className="sort-optionName">Sort By</div>
          <div
            className={`sort-option sortOptionTop ${
              isAirlineClicked ? "selectedDefaultSort1" : ""
            }`}
            onClick={handleAirlineToggle}
          >
            Airline{" "}
            {isAirlineClicked && (
              <span className="sort-direction" id="priceSortDirectionMobile">
                (
                {airlineSortDirection === "asc" ? "asc to desc" : "desc to asc"}
                )
              </span>
            )}
            <img
              src={
                !isAirlineClicked
                  ? SVGS.Neutral
                  : airlineSortDirection === "asc"
                  ? SVGS.OneUp
                  : SVGS.OneDown
              }
              alt="Sort Icon"
            />
          </div>
          {/* <div
            className={`sort-option ${
              isDepartureClicked ? "selectedDefaultSort1" : ""
            }`}
            onClick={handleDepartureToggle}
          >
            Departure{" "}
            {isDepartureClicked && (
              <span className="sort-direction" id="priceSortDirectionMobile">
                (
                {departureSortDirection === "desc"
                  ? "Departure Earliest"
                  : "Departure Latest"}
                )
              </span>
            )}
            <img
              src={
                !isDepartureClicked
                  ? SVGS.Neutral
                  : departureSortDirection === "asc"
                  ? SVGS.OneUp
                  : SVGS.OneDown
              }
              alt="Sort Icon"
            />
          </div>
          <div
            className={`sort-option ${
              isArrivalClicked ? "selectedDefaultSort1" : ""
            }`}
            onClick={handleArrivalToggle}
          >
            Arrival{" "}
            {isArrivalClicked && (
              <span className="sort-direction" id="priceSortDirectionMobile">
                (
                {arrivalSortDirection === "desc"
                  ? "Arrival Earliest"
                  : "Arrival Latest"}
                )
              </span>
            )}
            <img
              src={
                !isArrivalClicked
                  ? SVGS.Neutral
                  : arrivalSortDirection === "asc"
                  ? SVGS.OneUp
                  : SVGS.OneDown
              }
              alt="Sort Icon"
            />
          </div> */}
          <div
            className={`sort-option sortOptionTop1 ${
              isDurationClicked ? "selectedDefaultSort1" : ""
            }`}
            onClick={handleDurationToggle} // Update onClick to use the toggle function
          >
            Duration{" "}
            {isDurationClicked && (
              <span className="sort-direction" id="priceSortDirectionMobile">
                (
                {durationSortDirection === "desc"
                  ? "shortest to longest"
                  : "longest to shortest"}
                )
              </span>
            )}
            <img
              src={
                !isDurationClicked
                  ? SVGS.Neutral
                  : durationSortDirection === "asc"
                  ? SVGS.OneUp
                  : SVGS.OneDown
              }
              alt="Sort Icon"
            />
          </div>
          <div
            className={`sort-option sortOptionTop2 ${
              isPriceClicked ? "selectedDefaultSort" : ""
            }`}
            onClick={handlePriceToggle} // Update onClick to use the toggle function
          >
            Price{" "}
            {isPriceClicked && (
              <span className="sort-direction" id="priceSortDirectionMobile">
                (
                {priceSortDirection === "desc"
                  ? "Lowest Price First"
                  : "Highest Price First"}
                )
              </span>
            )}
            <img
              src={
                !isPriceClicked
                  ? SVGS.Neutral
                  : priceSortDirection === "asc"
                  ? SVGS.OneUp
                  : SVGS.OneDown
              }
              alt="Sort Icon"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default FlightTopFilters1;
