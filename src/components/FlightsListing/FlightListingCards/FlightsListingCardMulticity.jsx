import { FLIGHTS } from "../../../config/constants";

/* eslint-disable react/prop-types */
const FlightsListingCardMulticity = ({
  price,
  flights,
  setActiveTab,
  formatDate1,
  handleFlightDetailsClick,
  isExpanded,
  toggleFlightGroup,
  getAirlineName,
  formatEstimateTime,
  calculateTotalEstimateTime,
  handleBookTicket,
  isMultiAirlineFlight,
}) => {
  const flightsLogosUrl = import.meta.env.VITE_API_FLIGHTLOGOS_URL;
  return (
    <>
      <div className="flightGroupCards" key={`flight-group-${price}`}>
        {/* First flight card - always visible */}
        <div className="flightsListingFilterResultsCard flightsListingFilterResultsCardRunner">
          <div className="depAndArrivalMain">
            <div className="depAndArrivalCard">
              {/* Dynamic Flights */}
              {flights[0].legs.map((leg, legIndex) => (
                <>
                  <div
                    key={legIndex}
                    className={`flightsListingFilterResultsCardTop ${
                      legIndex > 0
                        ? "flightsListingFilterResultsCardTopReturn"
                        : ""
                    }`}
                  >
                    <div className="flightsListingFilterResultsCardIMG">
                      {isMultiAirlineFlight(flights[0]) ? (
                        <div className="flightsOverlappingImages">
                          {leg.map((segment, index) => (
                            <img
                              key={index}
                              src={`${flightsLogosUrl}${segment.airline_image}`}
                              alt={segment.operated_by}
                              className={
                                index === 0
                                  ? "first-airline-image"
                                  : "second-airline-image"
                              }
                            />
                          ))}
                        </div>
                      ) : (
                        <img
                          src={`${flightsLogosUrl}${leg[0].airline_image}`}
                          alt={leg[0].operated_by}
                        />
                      )}
                    </div>
                    <div className="flightsListingFilterResultsCardDestination">
                      <div className="flightsListingTimeDateLocationArrival">
                        <h5>
                          <span>{leg[0].origin}</span>
                          {leg[0].departure_time
                            .split(":")
                            .slice(0, 2)
                            .join(":")}
                        </h5>
                        <p>{formatDate1(leg[0].departure_date)}</p>
                      </div>
                      <div className="destinationFlightPointsDistance">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 11 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="5.5" cy="5.5" r="5.5" fill="#D7D7D7" />
                          <circle cx="5.5" cy="5.5" r="3.4375" fill="white" />
                          <circle
                            cx="1.375"
                            cy="1.375"
                            r="1.375"
                            transform="matrix(-1 0 0 1 6.875 4.125)"
                            fill="var(--primary-color)"
                          />
                        </svg>

                        <div className="distanceTimeAndFlightType">
                          <h5>
                            {formatEstimateTime(
                              calculateTotalEstimateTime(leg)
                            )}
                          </h5>
                          <div className="distanceTimeAndFlightTypeBorder"></div>
                          <h6>
                            {leg.length === 1
                              ? "Direct Flight"
                              : `${leg.length - 1} Stop${
                                  leg.length > 2 ? "s" : ""
                                }`}
                          </h6>
                        </div>

                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 11 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="5.5" cy="5.5" r="5.5" fill="#D7D7D7" />
                          <circle cx="5.5" cy="5.5" r="3.4375" fill="white" />
                          <circle
                            cx="1.375"
                            cy="1.375"
                            r="1.375"
                            transform="matrix(-1 0 0 1 6.875 4.125)"
                            fill="var(--primary-color)"
                          />
                        </svg>
                      </div>
                      <div className="flightsListingTimeDateLocationDestination">
                        <h5>
                          <span>{leg[leg.length - 1].destination}</span>
                          {leg[leg.length - 1].arrival_time
                            .split(":")
                            .slice(0, 2)
                            .join(":")}
                        </h5>
                        <p>{formatDate1(leg[leg.length - 1].arrival_date)}</p>
                      </div>
                    </div>
                  </div>
                  {/* Only render the returnerBorder if it's not the last leg */}
                  {legIndex < flights[0].legs.length - 1 && (
                    <div className="returnerBorder"></div>
                  )}
                </>
              ))}
              <div className="flightsListingFilterResultsCardBottom">
                <div
                  className="flightsListingFilterResultsCardIncluded"
                  id="Weber"
                >
                  <div className="flightsAirlineName">
                    {isMultiAirlineFlight(flights[0])
                      ? flights[0].legs && (
                          <div>
                            Multi Airline
                            {/* Add a separator if not the last leg */}
                          </div>
                        )
                      : getAirlineName(flights[0].legs[0][0].operated_by)}
                  </div>
                  <div className="flightInfoMain flightInfoMainer">
                    <div className="flightInfo">
                      <button
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#flightDetailsModal"
                        onClick={() => {
                          setActiveTab("Itinerary");
                          handleFlightDetailsClick(flights[0]);
                        }}
                      >
                        <span>Flight Itinerary</span>
                      </button>
                    </div>
                    <div className="flightInfo">
                      <button
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#flightDetailsModal"
                        onClick={() => {
                          setActiveTab("Fair Type");
                          handleFlightDetailsClick(flights[0]);
                        }}
                      >
                        <span>Baggage Information</span>
                      </button>
                    </div>
                    <div className="flightInfo">
                      <button
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#flightDetailsModal"
                        onClick={() => {
                          setActiveTab("Fare Rules");
                          handleFlightDetailsClick(flights[0]);
                        }}
                      >
                        <span>Fare Rules</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className="flightsListingFilterResultsCardIncluded"
                  id="Mobiler"
                >
                  <div className="MobilerInfoFlights">
                    <div className="flightsAirlineName flightsAirlineNamer">
                      {isMultiAirlineFlight(flights[0])
                        ? flights[0].legs && (
                            <div>
                              Multi Airline
                              {/* Add a separator if not the last leg */}
                            </div>
                          )
                        : getAirlineName(flights[0].legs[0][0].operated_by)}
                    </div>
                    <div className="flightInfoMain">
                      <div className="flightInfo">
                        <button
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#flightDetailsModal"
                          onClick={() => {
                            setActiveTab("Itinerary");
                            handleFlightDetailsClick(flights[0]);
                          }}
                        >
                          <span>Flight Itinerary</span>
                        </button>
                      </div>
                      <div className="flightInfo">
                        <button
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#flightDetailsModal"
                          onClick={() => {
                            setActiveTab("Fair Type");
                            handleFlightDetailsClick(flights[0]);
                          }}
                        >
                          <span>Baggage Information</span>
                        </button>
                      </div>
                      <div className="flightInfo">
                        <button
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#flightDetailsModal"
                          onClick={() => {
                            setActiveTab("Fare Rules");
                            handleFlightDetailsClick(flights[0]);
                          }}
                        >
                          <span>Fare Rules</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flightsListingBookTicketDiv roundTripBooker">
              {flights[0]?.strikeThrough === true && (
                <h5 className="diagonal-strikethrough">
                  <span>{flights[0]?.fare_currency}</span>{" "}
                  {flights[0]?.original_total_fare}
                </h5>
              )}
              <h1>
                <span>{flights[0]?.fare_currency}</span>{" "}
                {new Intl.NumberFormat("en-US").format(price)}
              </h1>
              <button onClick={() => handleBookTicket(flights[0])}>Book</button>
            </div>
          </div>
        </div>

        {/* Show more flights button and expanded flights */}
        {flights.length > 1 && (
          <>
            {isExpanded[price] && (
              <>
                <div className="groupedRemainigFlights">
                  {flights.slice(1).map((flight, index) => (
                    <div
                      key={`flight-${price}-${index}`}
                      className="flightsListingFilterResultsCard flightsListingFilterResultsCardGroup flightsListingFilterResultsCardRunner"
                    >
                      <div className="depAndArrivalMain">
                        <div className="depAndArrivalCard">
                          {/* Dynamic Flights */}
                          {flight.legs.map((leg, legIndex) => (
                            <div
                              key={legIndex}
                              className={`flightsListingFilterResultsCardTop ${
                                legIndex > 0
                                  ? "flightsListingFilterResultsCardTopReturn"
                                  : ""
                              }`}
                            >
                              <div className="flightsListingFilterResultsCardIMG">
                                {isMultiAirlineFlight(flight) ? (
                                  <div className="flightsOverlappingImages">
                                    {leg.map((segment, index) => (
                                      <img
                                        key={index}
                                        src={`${flightsLogosUrl}${segment.airline_image}`}
                                        alt={segment.operated_by}
                                        className={
                                          index === 0
                                            ? "first-airline-image"
                                            : "second-airline-image"
                                        }
                                      />
                                    ))}
                                  </div>
                                ) : (
                                  <img
                                    src={`${flightsLogosUrl}${leg[0].airline_image}`}
                                    alt={leg[0].operated_by}
                                  />
                                )}
                              </div>
                              <div className="flightsListingFilterResultsCardDestination">
                                <div className="flightsListingTimeDateLocationArrival">
                                  <h5>
                                    <span>{leg[0].origin}</span>
                                    {leg[0].departure_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h5>
                                  <p>{formatDate1(leg[0].departure_date)}</p>
                                </div>
                                <div className="destinationFlightPointsDistance">
                                  <svg
                                    width="11"
                                    height="11"
                                    viewBox="0 0 11 11"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <circle
                                      cx="5.5"
                                      cy="5.5"
                                      r="5.5"
                                      fill="#D7D7D7"
                                    />
                                    <circle
                                      cx="5.5"
                                      cy="5.5"
                                      r="3.4375"
                                      fill="white"
                                    />
                                    <circle
                                      cx="1.375"
                                      cy="1.375"
                                      r="1.375"
                                      transform="matrix(-1 0 0 1 6.875 4.125)"
                                      fill="var(--primary-color)"
                                    />
                                  </svg>

                                  <div className="distanceTimeAndFlightType">
                                    <h5>
                                      {formatEstimateTime(
                                        calculateTotalEstimateTime(leg)
                                      )}
                                    </h5>
                                    <div className="distanceTimeAndFlightTypeBorder"></div>
                                    <h6>
                                      {leg.length === 1
                                        ? "Direct Flight"
                                        : `${leg.length - 1} Stop${
                                            leg.length > 2 ? "s" : ""
                                          }`}
                                    </h6>
                                  </div>

                                  <svg
                                    width="11"
                                    height="11"
                                    viewBox="0 0 11 11"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <circle
                                      cx="5.5"
                                      cy="5.5"
                                      r="5.5"
                                      fill="#D7D7D7"
                                    />
                                    <circle
                                      cx="5.5"
                                      cy="5.5"
                                      r="3.4375"
                                      fill="white"
                                    />
                                    <circle
                                      cx="1.375"
                                      cy="1.375"
                                      r="1.375"
                                      transform="matrix(-1 0 0 1 6.875 4.125)"
                                      fill="var(--primary-color)"
                                    />
                                  </svg>
                                </div>
                                <div className="flightsListingTimeDateLocationDestination">
                                  <h5>
                                    <span>
                                      {leg[leg.length - 1].destination}
                                    </span>
                                    {leg[leg.length - 1].arrival_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h5>
                                  <p>
                                    {formatDate1(
                                      leg[leg.length - 1].arrival_date
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}

                          {/* Flight Details */}
                          <div className="flightsListingFilterResultsCardBottom">
                            <div
                              className="flightsListingFilterResultsCardIncluded"
                              id="Weber"
                            >
                              <div className="flightsAirlineName">
                                {isMultiAirlineFlight(flight)
                                  ? flight.legs && <div>Multi Airline</div>
                                  : getAirlineName(
                                      flight.legs[0][0].operated_by
                                    )}
                              </div>
                              <div className="flightInfoMain flightInfoMainer">
                                <div className="flightInfo">
                                  <button
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#flightDetailsModal"
                                    onClick={() => {
                                      setActiveTab("Itinerary");
                                      handleFlightDetailsClick(flight);
                                    }}
                                  >
                                    <span>Flight Itinerary</span>
                                  </button>
                                </div>
                                <div className="flightInfo">
                                  <button
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#flightDetailsModal"
                                    onClick={() => {
                                      setActiveTab("Fair Type");
                                      handleFlightDetailsClick(flight);
                                    }}
                                  >
                                    <span>Baggage Information</span>
                                  </button>
                                </div>
                                <div className="flightInfo">
                                  <button
                                    type="button"
                                    data-bs-toggle="modal"
                                    data-bs-target="#flightDetailsModal"
                                    onClick={() => {
                                      setActiveTab("Fare Rules");
                                      handleFlightDetailsClick(flight);
                                    }}
                                  >
                                    <span>Fare Rules</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                            <div
                              className="flightsListingFilterResultsCardIncluded"
                              id="Mobiler"
                            >
                              <div className="MobilerInfoFlights">
                                <div className="flightsAirlineName flightsAirlineNamer">
                                  {isMultiAirlineFlight(flight)
                                    ? flight.legs && <div>Multi Airline</div>
                                    : getAirlineName(
                                        flight.legs[0][0].operated_by
                                      )}
                                </div>
                                <div className="flightInfoMain">
                                  <div className="flightInfo">
                                    <button
                                      type="button"
                                      data-bs-toggle="modal"
                                      data-bs-target="#flightDetailsModal"
                                      onClick={() => {
                                        setActiveTab("Itinerary");
                                        handleFlightDetailsClick(flight);
                                      }}
                                    >
                                      <span>Flight Itinerary</span>
                                    </button>
                                  </div>
                                  <div className="flightInfo">
                                    <button
                                      type="button"
                                      data-bs-toggle="modal"
                                      data-bs-target="#flightDetailsModal"
                                      onClick={() => {
                                        setActiveTab("Fair Type");
                                        handleFlightDetailsClick(flight);
                                      }}
                                    >
                                      <span>Baggage Information</span>
                                    </button>
                                  </div>
                                  <div className="flightInfo">
                                    <button
                                      type="button"
                                      data-bs-toggle="modal"
                                      data-bs-target="#flightDetailsModal"
                                      onClick={() => {
                                        setActiveTab("Fare Rules");
                                        handleFlightDetailsClick(flight);
                                      }}
                                    >
                                      <span>Fare Rules</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flightsListingBookTicketDiv roundTripBooker">
                          {flight?.strikeThrough === true && (
                            <h5 className="diagonal-strikethrough">
                              <span>{flight?.fare_currency}</span>{" "}
                              {flight?.original_total_fare}
                            </h5>
                          )}
                          <h1>
                            <span>{flight?.fare_currency}</span>{" "}
                            {new Intl.NumberFormat("en-US").format(price)}
                          </h1>
                          <button onClick={() => handleBookTicket(flight)}>
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div
                    className="show-less-flights"
                    onClick={() => toggleFlightGroup(price)}
                  >
                    <span>
                      {flights.length - 1} more flights with same price
                    </span>
                    <i className="fa-solid fa-angle-up"></i>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
      <div
        className={
          !isExpanded[price] && flights.length <= 0
            ? ""
            : "additional-margin-bottom"
        }
      >
        {!isExpanded[price] &&
          flights.length > 1 && ( // Check if flights length is greater than 1
            <div
              className="show-more-flights"
              onClick={() => toggleFlightGroup(price)}
            >
              <span>{flights.length - 1} more flights with same price</span>
              <i className="fa-solid fa-angle-down"></i>
            </div>
          )}
      </div>
    </>
  );
};

export default FlightsListingCardMulticity;
