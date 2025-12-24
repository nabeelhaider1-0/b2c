/* eslint-disable react/prop-types */

import { FLIGHTS } from "../../../config/constants";

const FlightListingCardRoundtrip = ({
  price,
  flights,
  formatDate1,
  handleFlightDetailsClick,
  isExpanded,
  setActiveTab,
  toggleFlightGroup,
  formatEstimateTime,
  calculateTotalEstimateTime,
  handleBookTicket,
  getAirlineName,
  isMultiAirlineFlight,
}) => {
  const flightsLogosUrl = import.meta.env.VITE_API_FLIGHTLOGOS_URL;

  // Deduplicate carriers within a leg; show single logo if same carrier
  const getUniqueCarrierSegments = (segments = []) => {
    const seenCarriers = new Set();
    const uniqueSegments = [];
    segments.forEach((segment) => {
      const key =
        segment?.operated_by || segment?.airline_code || segment?.airline_image;
      if (key && !seenCarriers.has(key)) {
        seenCarriers.add(key);
        uniqueSegments.push(segment);
      }
    });
    return uniqueSegments;
  };

  const renderLegAirlineImages = (segments = []) => {
    const unique = getUniqueCarrierSegments(segments);
    if (unique.length <= 1) {
      const seg = unique[0] || segments[0];
      if (!seg) return null;
      return (
        <img
          src={`${flightsLogosUrl}${seg.airline_image}`}
          alt={seg.operated_by}
        />
      );
    }
    return (
      <div className="flightsOverlappingImages">
        {unique.map((segment, index) => (
          <img
            key={index}
            src={`${flightsLogosUrl}${segment.airline_image}`}
            alt={segment.operated_by}
            className={
              index === 0 ? "first-airline-image" : "second-airline-image"
            }
          />
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="flightGroupCards" key={`flight-group-${price}`}>
        {/* First flight card - always visible */}
        <div className="flightsListingFilterResultsCard flightsListingFilterResultsCardRunner">
          <div className="depAndArrivalMain">
            <div className="depAndArrivalCard">
              {/* Departure Flight */}
              <div className="flightsListingFilterResultsCardTop">
                <div className="flightsListingFilterResultsCardIMG">
                  {renderLegAirlineImages(flights[0].legs[0])}
                </div>
                <div className="flightsListingFilterResultsCardDestination">
                  <div className="flightsListingTimeDateLocationArrival">
                    <h5>
                      <span>{flights[0].legs[0][0].origin}</span>
                      {flights[0].legs[0][0].departure_time
                        .split(":")
                        .slice(0, 2)
                        .join(":")}
                    </h5>
                    <p>{formatDate1(flights[0].legs[0][0].departure_date)}</p>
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
                          calculateTotalEstimateTime(flights[0].legs[0])
                        )}
                      </h5>
                      <div className="distanceTimeAndFlightTypeBorder"></div>
                      <h6>
                        {flights[0].legs[0].length === 1
                          ? "Direct Flight"
                          : `${flights[0].legs[0].length - 1} Stop`}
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
                      <span>
                        {" "}
                        {
                          flights[0].legs[0][flights[0].legs[0].length - 1]
                            .destination
                        }
                      </span>
                      {flights[0].legs[0][
                        flights[0].legs[0].length - 1
                      ].arrival_time
                        .split(":")
                        .slice(0, 2)
                        .join(":")}
                    </h5>
                    <p>
                      {formatDate1(
                        flights[0].legs[0][flights[0].legs[0].length - 1]
                          .arrival_date
                      )}
                    </p>
                  </div>
                </div>
              </div>
              <div className="returnerBorder"></div>
              {/* Return Flight */}
              {flights[0].legs[1] && (
                <div className="flightsListingFilterResultsCardTop flightsListingFilterResultsCardTopReturn">
                  <div className="flightsListingFilterResultsCardIMG">
                    {renderLegAirlineImages(flights[0].legs[1])}
                  </div>
                  <div className="flightsListingFilterResultsCardDestination">
                    <div className="flightsListingTimeDateLocationArrival">
                      <h5>
                        <span>{flights[0].legs[1][0].origin}</span>
                        {flights[0].legs[1][0].departure_time
                          .split(":")
                          .slice(0, 2)
                          .join(":")}
                      </h5>
                      <p>{formatDate1(flights[0].legs[1][0].departure_date)}</p>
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
                            calculateTotalEstimateTime(flights[0].legs[1])
                          )}
                        </h5>
                        <div className="distanceTimeAndFlightTypeBorder"></div>
                        <h6>
                          {flights[0].legs[1].length === 1
                            ? "Direct Flight"
                            : `${flights[0].legs[1].length - 1} Stop`}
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
                        <span>
                          {
                            flights[0].legs[1][flights[0].legs[1].length - 1]
                              .destination
                          }
                        </span>
                        {flights[0].legs[1][
                          flights[0].legs[1].length - 1
                        ].arrival_time
                          .split(":")
                          .slice(0, 2)
                          .join(":")}
                      </h5>
                      <p>
                        {formatDate1(
                          flights[0].legs[1][flights[0].legs[1].length - 1]
                            .arrival_date
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {/* Flight Details */}
              <div className="flightsListingFilterResultsCardBottom">
                <div
                  className="flightsListingFilterResultsCardIncluded"
                  id="Weber"
                >
                  <div className="flightsAirlineName">
                    {isMultiAirlineFlight(flights[0])
                      ? flights[0].legs && <div>Multi Airline</div>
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
                        ? flights[0].legs && <div>Multi Airline</div>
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
                          {/* Departure Flight */}
                          <div className="flightsListingFilterResultsCardTop">
                            <div className="flightsListingFilterResultsCardIMG">
                              {renderLegAirlineImages(flight.legs[0])}
                            </div>
                            <div className="flightsListingFilterResultsCardDestination">
                              <div className="flightsListingTimeDateLocationArrival">
                                <h5>
                                  <span>{flight.legs[0][0].origin}</span>
                                  {flight.legs[0][0].departure_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h5>
                                <p>
                                  {formatDate1(
                                    flight.legs[0][0].departure_date
                                  )}
                                </p>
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
                                      calculateTotalEstimateTime(flight.legs[0])
                                    )}
                                  </h5>
                                  <div className="distanceTimeAndFlightTypeBorder"></div>
                                  <h6>
                                    {flight.legs[0].length === 1
                                      ? "Direct Flight"
                                      : `${flight.legs[0].length - 1} Stop`}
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
                                    {
                                      flight.legs[0][flight.legs[0].length - 1]
                                        .destination
                                    }
                                  </span>
                                  {flight.legs[0][
                                    flight.legs[0].length - 1
                                  ].arrival_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h5>
                                <p>
                                  {formatDate1(
                                    flight.legs[0][flight.legs[0].length - 1]
                                      .arrival_date
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="returnerBorder"></div>
                          {/* Return Flight */}
                          {flight.legs[1] && (
                            <div className="flightsListingFilterResultsCardTop flightsListingFilterResultsCardTopReturn">
                              <div className="flightsListingFilterResultsCardIMG">
                                {renderLegAirlineImages(flight.legs[1])}
                              </div>
                              <div className="flightsListingFilterResultsCardDestination">
                                <div className="flightsListingTimeDateLocationArrival">
                                  <h5>
                                    <span>{flight.legs[1][0].origin}</span>
                                    {flight.legs[1][0].departure_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h5>
                                  <p>
                                    {formatDate1(
                                      flight.legs[1][0].departure_date
                                    )}
                                  </p>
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
                                        calculateTotalEstimateTime(
                                          flight.legs[1]
                                        )
                                      )}
                                    </h5>
                                    <div className="distanceTimeAndFlightTypeBorder"></div>
                                    <h6>
                                      {flight.legs[1].length === 1
                                        ? "Direct Flight"
                                        : `${flight.legs[1].length - 1} Stop`}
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
                                      {
                                        flight.legs[1][
                                          flight.legs[1].length - 1
                                        ].destination
                                      }
                                    </span>
                                    {flight.legs[1][
                                      flight.legs[1].length - 1
                                    ].arrival_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h5>
                                  <p>
                                    {formatDate1(
                                      flight.legs[1][flight.legs[1].length - 1]
                                        .arrival_date
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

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

export default FlightListingCardRoundtrip;
