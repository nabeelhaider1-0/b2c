/* eslint-disable react/prop-types */
import React from "react";
import { Link } from "react-router-dom";
import { FLIGHTS, GLOBAl } from "../../../config/constants";

const FlightListingMultiCityPopups = ({
  activeTab,
  flightAirports,
  fareRules,
  isLoading,
  expandedRuleIndex,
  handleTabClick,
  toggleRule,
  currencyFormatter,
  selectedFlight,
  getCityName,
  farePerPerson,
  handleBookTicket,
  formatEstimateTime,
  calculateTotalEstimateTime,
}) => {
  const flightsLogosUrl = import.meta.env.VITE_API_FLIGHTLOGOS_URL;
  return (
    <>
      {/* Multicity Dynamic Flight Details Modal */}
      <div
        className="modal fade"
        id="flightDetailsModal"
        tabIndex={-1}
        aria-labelledby="flightDetailsModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog flightDetailModalDialog">
          <div className="modal-content flightDetailModalContent">
            <div className="modal-header flightDetailModalHeader">
              <i
                className="fa-solid fa-xmark"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body flightDetailModalBody">
              <div className="flightDetailModalTitle">
                <div className="flightDetailModalTitleRight">
                  <h6>Multi City</h6>
                  {selectedFlight &&
                    selectedFlight.legs &&
                    selectedFlight.legs.length > 0 && (
                      <>
                        <h5>
                          {getCityName(selectedFlight.legs[0][0].origin)} to{" "}
                          {getCityName(
                            selectedFlight.legs[selectedFlight.legs.length - 1][
                              selectedFlight.legs[
                                selectedFlight.legs.length - 1
                              ].length - 1
                            ].destination
                          )}
                        </h5>
                        <p>
                          {new Date(
                            selectedFlight.legs[0][0].departure_date
                          ).toLocaleDateString("en-US", {
                            weekday: "short",
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                          {" - "}
                          {new Date(
                            selectedFlight.legs[selectedFlight.legs.length - 1][
                              selectedFlight.legs[
                                selectedFlight.legs.length - 1
                              ].length - 1
                            ].arrival_date
                          ).toLocaleDateString("en-US", {
                            weekday: "short",
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </>
                    )}
                </div>
                <div className="flightDetailModalTitleLeft">
                  <div className="flightsListingBookTicketDiv1">
                    <div className="flightsListingBookTicketPricePerson">
                      <h1>
                        {selectedFlight &&
                          `${
                            selectedFlight?.fare_currency
                          } ${new Intl.NumberFormat("en-US").format(
                            farePerPerson(selectedFlight)
                          )}`}
                      </h1>
                      <h5>Total Price</h5>
                    </div>
                    <button
                      data-bs-dismiss="modal"
                      onClick={() => handleBookTicket(selectedFlight)}
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
              <div className="flightDetailFormBorder"></div>
              <div className="flightDetailsTab">
                <div className="flightDetailsTabs">
                  <div
                    className={`flightDetailsTabsSeperate ${
                      activeTab === "Itinerary" ? "active" : ""
                    }`}
                    onClick={() => handleTabClick("Itinerary")}
                  >
                    Itinerary
                  </div>
                  <div
                    className={`flightDetailsTabsSeperate ${
                      activeTab === "Fair Type" ? "active" : ""
                    }`}
                    onClick={() => handleTabClick("Fair Type")}
                  >
                    Baggage
                  </div>
                  <div
                    className={`flightDetailsTabsSeperate ${
                      activeTab === "Fare Rules" ? "active" : ""
                    }`}
                    onClick={() => handleTabClick("Fare Rules")}
                  >
                    Fare Rules
                  </div>
                </div>
                <div className="flightDetailsTabsContent">
                  {activeTab === "Itinerary" && selectedFlight && (
                    <div>
                      {selectedFlight.legs.map((leg, legIndex) => (
                        <div
                          key={legIndex}
                          className="flightDetailsTabsContentainer flightDetailsTabsContentainerMultiCity"
                        >
                          <h1>Flight {legIndex + 1}</h1>
                          <div className="flightDetailsDepartBorder"></div>

                          {leg.length === 1 ? (
                            // Direct flight layout
                            <div className="flightDetailsTimeLocationContainer">
                              <div className="flightDetailsTimeDiv">
                                <div className="flightDetailsDestinationTime">
                                  <h6>
                                    {leg[0].departure_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h6>
                                  <p>
                                    {new Date(
                                      leg[0].departure_date
                                    ).toLocaleDateString("en-GB", {
                                      day: "numeric",
                                      month: "short",
                                    })}
                                  </p>
                                </div>
                                <div className="flightDetailTimeAndType">
                                  <div className="flightDetailTime">
                                    {formatEstimateTime(
                                      calculateTotalEstimateTime(leg)
                                    )}
                                  </div>
                                  <div className="flightDetailsTyper">
                                    Direct Flight
                                  </div>
                                </div>
                                <div className="flightDetailsArrivalTime">
                                  <h6>
                                    {leg[0].arrival_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h6>
                                  <p>
                                    {new Date(
                                      leg[0].arrival_date
                                    ).toLocaleDateString("en-GB", {
                                      day: "numeric",
                                      month: "short",
                                    })}
                                  </p>
                                </div>
                              </div>
                              <div className="flightDetailsTimeline">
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

                                <div className="flightDetailsTimelineBorderLineD"></div>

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
                              <div className="flightDetailsAirportAirlineDiv directFlight">
                                <div className="flightDetailsAirportAirlineDestination">
                                  <h5>
                                    {flightAirports[legIndex]?.origin
                                      ? flightAirports[legIndex].origin.name
                                          .length > 25
                                        ? `${flightAirports[
                                            legIndex
                                          ].origin.name.substring(0, 80)}`
                                        : flightAirports[legIndex].origin.name
                                      : "Unknown Airport"}{" "}
                                    ({leg[0].origin})
                                  </h5>
                                  <p>
                                    {flightAirports[legIndex]?.origin?.city ||
                                      "Unknown City"}
                                  </p>
                                </div>
                                <div className="flightDetailsAirlineDetail">
                                  <img
                                    src={`${flightsLogosUrl}${leg[0].airline_image}`}
                                    alt={leg[0].operated_by}
                                  />
                                  <div className="flightDetailsAirlineNumber">
                                    <h5>
                                      {leg[0].operated_by}{" "}
                                      {leg[0].flight_number}
                                    </h5>
                                    <p>
                                      {leg[0].aircraft ||
                                        "Aircraft information not available"}
                                    </p>
                                  </div>
                                </div>
                                <div className="flightDetailsAirlineDetailBorrder"></div>
                                <div className="flightDetailsAirlineDetailbaggageCheck">
                                  <svg
                                    width="11"
                                    height="16"
                                    viewBox="0 0 11 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M3.53572 12.5714V5.5H2.35714V12.5714M6.08929 12.5714V5.5H4.91072V12.5714M8.64286 12.5714V5.5H7.46429V12.5714M9.45215 3.14286C10.3007 3.14286 11 3.83429 11 4.71429V13.3571C11 14.245 10.3007 14.9286 9.45215 14.9286C9.45215 15.3843 9.08286 15.7143 8.64286 15.7143C8.25 15.7143 7.85714 15.3843 7.85714 14.9286H3.14286C3.14286 15.3843 2.75 15.7143 2.35714 15.7143C1.91714 15.7143 1.54786 15.3843 1.54786 14.9286C0.699286 14.9286 0 14.245 0 13.3571V4.71429C0 3.83429 0.699286 3.14286 1.54786 3.14286H3.14286V0.785714C3.14286 0.33 3.50429 0 3.92857 0H7.07143C7.49572 0 7.85714 0.33 7.85714 0.785714V3.14286M4.32143 1.17857V3.14286H6.67857V1.17857M9.45215 13.3571V4.71429H1.54786V13.3571"
                                      fill="var(--primary-color)"
                                    />
                                  </svg>
                                  <h2>Check-In Baggage Included</h2>
                                </div>
                                <div className="flightDetailsAirlineDetailBorrder"></div>
                                <div className="flightDetailsAirlineDetailbaggageCheck flightDetailsAirlineDetailbaggageCheckBootom">
                                  <svg
                                    width="13"
                                    height="11"
                                    viewBox="0 0 13 11"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M0.114226 4.89309C0.564835 5.46378 0.97709 6.05086 1.4401 6.62153C1.50433 6.70288 1.62035 6.76846 1.73635 6.78485C2.04555 6.8662 2.1999 6.89899 2.5091 6.94817C2.92087 7.04591 3.38441 6.99736 3.79673 6.7527C6.51323 5.17117 9.24286 3.58897 11.9594 2.00742C12.0365 1.95824 12.1137 1.90968 12.1909 1.8605C12.4871 1.66502 12.6027 1.33899 12.5643 0.898221C12.4871 0.523023 12.294 0.229799 11.9594 0.132053C11.2767 -0.0634245 10.5557 -0.0634245 9.91204 0.278981C9.26835 0.621386 8.62441 0.996591 7.98072 1.38756C7.82637 1.4853 7.64613 1.53449 7.49128 1.4853C6.44818 1.20784 5.4056 0.931013 4.32407 0.669946C4.19512 0.637156 4.05371 0.62076 3.9123 0.637156C3.86102 0.637156 3.79629 0.653551 3.74501 0.669946C3.47465 0.767688 3.25557 0.96317 2.99815 1.12649C2.75367 1.32197 2.68895 1.30558 2.72779 1.4853C2.76662 1.58304 2.88213 1.77853 2.99815 1.82771C3.62899 2.20228 4.31166 2.59388 4.95535 2.91989C5.03253 2.96908 5.1097 3.01764 5.22571 3.06682C5.03253 3.21375 3.78385 3.93137 3.21714 4.25738C2.49619 4.68113 2.45735 4.59979 1.92951 4.35512C1.14431 3.93073 0.191291 4.32233 0.191291 4.32233C-0.0272835 4.50142 -0.0660106 4.64841 0.114226 4.89309Z"
                                      fill="var(--primary-color)"
                                    />
                                    <path
                                      d="M10.6854 10.8616H1.41539C1.23515 10.8616 1.09375 10.6825 1.09375 10.4542C1.09375 10.226 1.23516 10.0469 1.41539 10.0469H10.6724C10.8527 10.0469 10.9941 10.226 10.9941 10.4542C10.9946 10.6819 10.8527 10.8616 10.6854 10.8616Z"
                                      fill="var(--primary-color)"
                                    />
                                  </svg>
                                  <h2>
                                    {selectedFlight.cabin === "economy" &&
                                      "Economy Class"}
                                    {selectedFlight.cabin === "business" &&
                                      "Business Class"}
                                    {selectedFlight.cabin === "first" &&
                                      "First Class"}
                                  </h2>
                                </div>
                                <div className="flightDetailsAirportAirlineArrival flightDetailsAirportAirlineArrivalBottom">
                                  <h5>
                                    {flightAirports[legIndex]?.destination
                                      ? flightAirports[legIndex].destination
                                          .name.length > 20
                                        ? `${flightAirports[
                                            legIndex
                                          ].destination.name.substring(
                                            0,
                                            20
                                          )}...`
                                        : flightAirports[legIndex].destination
                                            .name
                                      : "Unknown Airport"}{" "}
                                    ({leg[0].destination})
                                  </h5>
                                  <p>
                                    {flightAirports[legIndex]?.destination
                                      ?.city || "Unknown City"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            // Multi-stop flight layout
                            <div className="flightDetailsTimeLocationContainer">
                              <div className="flightDetailsTimeDiv">
                                <div className="flightDetailsDestinationTime">
                                  <h6>
                                    {leg[0].departure_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}{" "}
                                    -{" "}
                                    {leg[0].arrival_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h6>
                                  <p>
                                    {new Date(
                                      leg[0].departure_date
                                    ).toLocaleDateString("en-GB", {
                                      day: "numeric",
                                      month: "short",
                                    })}
                                  </p>
                                </div>
                                <div className="flightDetailTimeAndType1">
                                  <div className="flightDetailTime">
                                    {formatEstimateTime(
                                      calculateTotalEstimateTime(leg)
                                    )}
                                  </div>
                                  <div className="flightDetailsTyper">
                                    {leg.length - 1}{" "}
                                    {leg.length - 1 === 1 ? "Stop" : "Stops"}{" "}
                                    Flight
                                  </div>
                                </div>
                                <div className="flightDetailsArrivalTime">
                                  <h6>
                                    {leg[leg.length - 1].departure_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}{" "}
                                    -{" "}
                                    {leg[leg.length - 1].arrival_time
                                      .split(":")
                                      .slice(0, 2)
                                      .join(":")}
                                  </h6>
                                  <p>
                                    {new Date(
                                      leg[leg.length - 1].arrival_date
                                    ).toLocaleDateString("en-GB", {
                                      day: "numeric",
                                      month: "short",
                                    })}
                                  </p>
                                </div>
                              </div>
                              <div className="flightDetailsTimeline">
                                {leg.map((_, index) => (
                                  <React.Fragment key={index}>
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

                                    {index < leg.length - 1 && (
                                      <div className="flightDetailsTimelineBorderLine"></div>
                                    )}
                                  </React.Fragment>
                                ))}
                              </div>
                              <div className="flightDetailsAirportAirlineDiv multiStopFlight">
                                {leg.map((segment, index) => (
                                  <React.Fragment key={index}>
                                    {index === 0 && (
                                      <div className="flightDetailsAirportAirlineDestination1Stop">
                                        <div className="flightDetailsAirportAirlineDestination">
                                          <h5>
                                            {flightAirports[legIndex]?.origin
                                              ? flightAirports[legIndex].origin
                                                  .name.length > 25
                                                ? `${flightAirports[
                                                    legIndex
                                                  ].origin.name.substring(
                                                    0,
                                                    80
                                                  )}`
                                                : flightAirports[legIndex]
                                                    .origin.name
                                              : "Unknown Airport"}{" "}
                                            ({segment.origin})
                                          </h5>
                                          <p>
                                            {flightAirports[legIndex]?.origin
                                              ?.city || "Unknown City"}
                                          </p>
                                        </div>
                                        <img
                                          src={FLIGHTS.Onestop}
                                          alt="Onestop"
                                        />
                                        <div className="flightDetailsAirportAirlineDestination">
                                          <h5>
                                            {flightAirports[legIndex]?.layover
                                              ? flightAirports[legIndex].layover
                                                  .name.length > 25
                                                ? `${flightAirports[
                                                    legIndex
                                                  ].layover.name.substring(
                                                    0,
                                                    80
                                                  )}`
                                                : flightAirports[legIndex]
                                                    .layover.name
                                              : "Unknown Airport"}{" "}
                                            ({segment.destination})
                                          </h5>
                                          <p>
                                            {flightAirports[legIndex]?.layover
                                              ?.city || "Unknown City"}
                                          </p>
                                        </div>
                                      </div>
                                    )}
                                    <div className="flightDetailsAirlineDetail1stop">
                                      <img
                                        src={`${flightsLogosUrl}${segment.airline_image}`}
                                        alt={segment.operated_by}
                                      />
                                      <div className="flightDetailsAirlineNumber">
                                        <h5>
                                          {segment.operated_by}{" "}
                                          {segment.flight_number}
                                        </h5>
                                        <p>
                                          {segment.aircraft ||
                                            "Aircraft information not available"}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flightDetailsAirlineDetailBorrder1"></div>
                                    <div className="flightDetailsAirlineDetailbaggageCheck">
                                      <svg
                                        width="11"
                                        height="16"
                                        viewBox="0 0 11 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M3.53572 12.5714V5.5H2.35714V12.5714M6.08929 12.5714V5.5H4.91072V12.5714M8.64286 12.5714V5.5H7.46429V12.5714M9.45215 3.14286C10.3007 3.14286 11 3.83429 11 4.71429V13.3571C11 14.245 10.3007 14.9286 9.45215 14.9286C9.45215 15.3843 9.08286 15.7143 8.64286 15.7143C8.25 15.7143 7.85714 15.3843 7.85714 14.9286H3.14286C3.14286 15.3843 2.75 15.7143 2.35714 15.7143C1.91714 15.7143 1.54786 15.3843 1.54786 14.9286C0.699286 14.9286 0 14.245 0 13.3571V4.71429C0 3.83429 0.699286 3.14286 1.54786 3.14286H3.14286V0.785714C3.14286 0.33 3.50429 0 3.92857 0H7.07143C7.49572 0 7.85714 0.33 7.85714 0.785714V3.14286M4.32143 1.17857V3.14286H6.67857V1.17857M9.45215 13.3571V4.71429H1.54786V13.3571"
                                          fill="var(--primary-color)"
                                        />
                                      </svg>
                                      <h2>Check-In Baggage Included</h2>
                                    </div>
                                    <div className="flightDetailsAirlineDetailBorrder1"></div>
                                    <div className="flightDetailsAirlineDetailbaggageCheck">
                                      <svg
                                        width="13"
                                        height="11"
                                        viewBox="0 0 13 11"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M0.114226 4.89309C0.564835 5.46378 0.97709 6.05086 1.4401 6.62153C1.50433 6.70288 1.62035 6.76846 1.73635 6.78485C2.04555 6.8662 2.1999 6.89899 2.5091 6.94817C2.92087 7.04591 3.38441 6.99736 3.79673 6.7527C6.51323 5.17117 9.24286 3.58897 11.9594 2.00742C12.0365 1.95824 12.1137 1.90968 12.1909 1.8605C12.4871 1.66502 12.6027 1.33899 12.5643 0.898221C12.4871 0.523023 12.294 0.229799 11.9594 0.132053C11.2767 -0.0634245 10.5557 -0.0634245 9.91204 0.278981C9.26835 0.621386 8.62441 0.996591 7.98072 1.38756C7.82637 1.4853 7.64613 1.53449 7.49128 1.4853C6.44818 1.20784 5.4056 0.931013 4.32407 0.669946C4.19512 0.637156 4.05371 0.62076 3.9123 0.637156C3.86102 0.637156 3.79629 0.653551 3.74501 0.669946C3.47465 0.767688 3.25557 0.96317 2.99815 1.12649C2.75367 1.32197 2.68895 1.30558 2.72779 1.4853C2.76662 1.58304 2.88213 1.77853 2.99815 1.82771C3.62899 2.20228 4.31166 2.59388 4.95535 2.91989C5.03253 2.96908 5.1097 3.01764 5.22571 3.06682C5.03253 3.21375 3.78385 3.93137 3.21714 4.25738C2.49619 4.68113 2.45735 4.59979 1.92951 4.35512C1.14431 3.93073 0.191291 4.32233 0.191291 4.32233C-0.0272835 4.50142 -0.0660106 4.64841 0.114226 4.89309Z"
                                          fill="var(--primary-color)"
                                        />
                                        <path
                                          d="M10.6854 10.8616H1.41539C1.23515 10.8616 1.09375 10.6825 1.09375 10.4542C1.09375 10.226 1.23516 10.0469 1.41539 10.0469H10.6724C10.8527 10.0469 10.9941 10.226 10.9941 10.4542C10.9946 10.6819 10.8527 10.8616 10.6854 10.8616Z"
                                          fill="var(--primary-color)"
                                        />
                                      </svg>
                                      <h2>
                                        {selectedFlight.cabin === "economy" &&
                                          "Economy Class"}
                                        {selectedFlight.cabin === "business" &&
                                          "Business Class"}
                                        {selectedFlight.cabin === "first" &&
                                          "First Class"}
                                      </h2>
                                    </div>
                                    {index < leg.length - 1 && (
                                      <div className="layoverTimeLoc">
                                        Layover: {segment.layover_time} in{" "}
                                        {flightAirports[legIndex]?.layover
                                          ?.city || "Unknown City"}
                                      </div>
                                    )}
                                    {index < leg.length - 1 && (
                                      <div className="flightDetailsAirportAirlineDestination1Stop1">
                                        <div className="flightDetailsAirportAirlineArrival">
                                          <h5>
                                            {flightAirports[legIndex]?.layover
                                              ? flightAirports[legIndex].layover
                                                  .name.length > 25
                                                ? `${flightAirports[
                                                    legIndex
                                                  ].layover.name.substring(
                                                    0,
                                                    80
                                                  )}`
                                                : flightAirports[legIndex]
                                                    .layover.name
                                              : "Unknown Airport"}{" "}
                                            ({leg[index + 1].origin})
                                          </h5>
                                          <p>
                                            {flightAirports[legIndex]?.layover
                                              ?.city || "Unknown City"}
                                          </p>
                                        </div>
                                        <img
                                          src={FLIGHTS.Onestop}
                                          alt="Onestop"
                                        />
                                        <div className="flightDetailsAirportAirlineArrival">
                                          <h5>
                                            {index === leg.length - 2
                                              ? flightAirports[legIndex]
                                                  ?.destination
                                                ? flightAirports[legIndex]
                                                    .destination.name.length >
                                                  20
                                                  ? `${flightAirports[
                                                      legIndex
                                                    ].destination.name.substring(
                                                      0,
                                                      20
                                                    )}...`
                                                  : flightAirports[legIndex]
                                                      .destination.name
                                                : "Unknown Airport"
                                              : flightAirports[legIndex]
                                                  ?.layover
                                              ? flightAirports[legIndex].layover
                                                  .name.length > 20
                                                ? `${flightAirports[
                                                    legIndex
                                                  ].layover.name.substring(
                                                    0,
                                                    20
                                                  )}...`
                                                : flightAirports[legIndex]
                                                    .layover.name
                                              : "Unknown Airport"}{" "}
                                            ({leg[index + 1].destination})
                                          </h5>
                                          <p>
                                            {index === leg.length - 2
                                              ? flightAirports[legIndex]
                                                  ?.destination?.city ||
                                                "Unknown City"
                                              : flightAirports[legIndex]
                                                  ?.layover?.city ||
                                                "Unknown City"}
                                          </p>
                                        </div>
                                      </div>
                                    )}
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {activeTab === "Fair Type" && (
                    <div>
                      {selectedFlight && (
                        <>
                          <table className="flightBaggageTable">
                            <thead>
                              <tr>
                                <th>Airline</th>
                                <th>Sector</th>
                                <th>Baggage Details</th>
                                <th>Adult Baggage</th>
                                <th>Child Baggage</th>
                                <th>Infant Baggage</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedFlight.legs.flatMap((leg, legIndex) =>
                                leg.flatMap((flight, flightIndex) => [
                                  // Check-in Baggage
                                  <tr
                                    key={`${legIndex}-${flightIndex}-checkin`}
                                  >
                                    <td>
                                      <img
                                        src={`${flightsLogosUrl}${flight.airline_image}`}
                                        alt={flight.operated_by}
                                      />
                                    </td>
                                    <td>
                                      {flight.origin} - {flight.destination}
                                    </td>
                                    <td>Check-in Baggage</td>
                                    <td>
                                      {flight.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "ADT"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {flight.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "CHD"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {flight.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "INF"
                                      )?.value || "N/A"}
                                    </td>
                                  </tr>,
                                  // Cabin Baggage
                                  <tr key={`${legIndex}-${flightIndex}-cabin`}>
                                    <td>
                                      <img
                                        src={`${flightsLogosUrl}${flight.airline_image}`}
                                        alt={flight.operated_by}
                                      />
                                    </td>
                                    <td>
                                      {flight.origin} - {flight.destination}
                                    </td>
                                    <td>Cabin Baggage</td>
                                    <td>
                                      {flight.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "ADT"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {flight.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "CHD"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {flight.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "INF"
                                      )?.value || "N/A"}
                                    </td>
                                  </tr>,
                                ])
                              )}
                            </tbody>
                          </table>
                          <div className="baggageInfoDisclaimer">
                            The information presented above is as obtained from
                            the airline reservation system. Escapra does not
                            guarantee the accuracy of this information. The
                            baggage allowance may vary according to stop-overs,
                            connecting flights, and changes in airline rules.
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  {activeTab === "Fare Rules" && (
                    <div>
                      <div className="baggageFlightFairBreakdownMain">
                        <div className="baggageFlightFairBreakdownTotal">
                          <div className="totalFairAmountBreakdown">
                            <h2>Total Amount</h2>
                            <p>Includes taxes and charges</p>
                          </div>
                          <div className="totalFairAmountBreakdownPrice">
                            {selectedFlight?.fare_currency}{" "}
                            {currencyFormatter.format(
                              selectedFlight.total_fare
                            )}
                          </div>
                        </div>
                        <div className="baggageFlightFairBreakdownTotalBorder"></div>
                        <div className="BreakdownFlightFairMain">
                          <div className="BreakDownSaparteEnitities">
                            {(() => {
                              const { AD, CD, IN } = selectedFlight.pax;
                              const adultFare =
                                selectedFlight.fare[0].adult.total;
                              const childFare =
                                selectedFlight.fare[1].child.total;
                              const infantFare =
                                selectedFlight.fare[2].infant.total;

                              const adultTax = selectedFlight.fare[0].adult.tax;
                              const childTax = selectedFlight.fare[1].child.tax;
                              const infantTax =
                                selectedFlight.fare[2].infant.tax;

                              return (
                                <div>
                                  <div className="entitiesSeparteBreakdown">
                                    <h6>Adult Ticket: ({AD})</h6>
                                    <h6>
                                      {selectedFlight?.fare_currency}{" "}
                                      {currencyFormatter.format(
                                        (adultFare + adultTax) * AD
                                      )}
                                    </h6>
                                  </div>
                                  <div className="entitiesSeparteBreakdown">
                                    <p>Flight Fare</p>
                                    <p>
                                      {adultFare} x {AD} ={" "}
                                      <span>
                                        {selectedFlight?.fare_currency}{" "}
                                        {currencyFormatter.format(
                                          adultFare * AD
                                        )}
                                      </span>
                                    </p>
                                  </div>
                                  <div className="entitiesSeparteBreakdown">
                                    <p>Taxes and Fees</p>
                                    <p>
                                      {adultTax} x {AD} ={" "}
                                      <span>
                                        {selectedFlight?.fare_currency}{" "}
                                        {currencyFormatter.format(
                                          adultTax * AD
                                        )}
                                      </span>
                                    </p>
                                  </div>
                                  {/* <div className="entitiesSeparteBreakdown">
                                    <p>Platform Service Fee</p>
                                    <p>
                                      0 ={" "}
                                      <span>
                                        {" "}
                                        {selectedFlight?.fare_currency} 0
                                      </span>
                                    </p>
                                  </div> */}
                                  <div className="baggageFlightFairBreakdownTotalBorder"></div>

                                  {/* Conditionally render Infant Ticket section */}
                                  {CD > 0 && (
                                    <>
                                      <div className="entitiesSeparteBreakdown">
                                        <h6>Child Ticket: ({CD})</h6>
                                        <h6>
                                          {selectedFlight?.fare_currency}{" "}
                                          {currencyFormatter.format(
                                            (childFare + childTax) * CD
                                          )}
                                        </h6>
                                      </div>
                                      <div className="entitiesSeparteBreakdown">
                                        <p>Flight Fare</p>
                                        <p>
                                          {childFare} x {CD} ={" "}
                                          <span>
                                            {selectedFlight?.fare_currency}{" "}
                                            {currencyFormatter.format(
                                              childFare * CD
                                            )}
                                          </span>
                                        </p>
                                      </div>
                                      <div className="entitiesSeparteBreakdown">
                                        <p>Taxes and Fees</p>
                                        <p>
                                          {childTax} x {CD} ={" "}
                                          <span>
                                            {selectedFlight?.fare_currency}{" "}
                                            {currencyFormatter.format(
                                              childTax * CD
                                            )}
                                          </span>
                                        </p>
                                      </div>
                                      {/* <div className="entitiesSeparteBreakdown">
                                        <p>Platform Service Fee</p>
                                        <p>
                                          0 ={" "}
                                          <span>
                                            {" "}
                                            {selectedFlight?.fare_currency} 0
                                          </span>
                                        </p>
                                      </div> */}
                                      <div className="baggageFlightFairBreakdownTotalBorder"></div>
                                    </>
                                  )}

                                  {/* Conditionally render Infant Ticket section */}
                                  {IN > 0 && (
                                    <>
                                      <div className="entitiesSeparteBreakdown">
                                        <h6>Infant Ticket: ({IN})</h6>
                                        <h6>
                                          {selectedFlight?.fare_currency}{" "}
                                          {currencyFormatter.format(
                                            (infantFare + infantTax) * IN
                                          )}
                                        </h6>
                                      </div>
                                      <div className="entitiesSeparteBreakdown">
                                        <p>Flight Fare</p>
                                        <p>
                                          {infantFare} x {IN} ={" "}
                                          <span>
                                            {selectedFlight?.fare_currency}{" "}
                                            {currencyFormatter.format(
                                              infantFare * IN
                                            )}
                                          </span>
                                        </p>
                                      </div>
                                      <div className="entitiesSeparteBreakdown">
                                        <p>Taxes and Fees</p>
                                        <p>
                                          {infantTax} x {IN} ={" "}
                                          <span>
                                            {selectedFlight?.fare_currency}{" "}
                                            {currencyFormatter.format(
                                              infantTax * IN
                                            )}
                                          </span>
                                        </p>
                                      </div>
                                      {/* <div className="entitiesSeparteBreakdown">
                                        <p>Platform Service Fee</p>
                                        <p>
                                          0 ={" "}
                                          <span>
                                            {" "}
                                            {selectedFlight?.fare_currency} 0
                                          </span>
                                        </p>
                                      </div> */}
                                      <div className="baggageFlightFairBreakdownTotalBorder"></div>
                                    </>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </div>
                      <div className="baggageFlightFairRulesMain">
                        {isLoading ? (
                          <p>Loading fare rules...</p>
                        ) : fareRules.length > 0 ? (
                          <>
                            {/* PENALTIES card */}
                            {fareRules
                              .filter((rule) => rule.category === "PENALTIES")
                              .map((rule, ruleIndex) => (
                                <div
                                  key={ruleIndex}
                                  className="baggageFlightFairRules"
                                >
                                  <div
                                    className="baggageFlightFairRulesHeader"
                                    onClick={() => toggleRule(ruleIndex)}
                                  >
                                    <h2>{rule.category}</h2>
                                    <span className="rule-toggle-icon">
                                      {expandedRuleIndex === ruleIndex ? (
                                        <i className="fa-solid fa-angle-up"></i>
                                      ) : (
                                        <i className="fa-solid fa-angle-down"></i>
                                      )}
                                    </span>
                                  </div>
                                  {expandedRuleIndex === ruleIndex && (
                                    <div className="baggageFlightFairRulesContent">
                                      <p
                                        dangerouslySetInnerHTML={{
                                          __html: rule.ruleText,
                                        }}
                                      ></p>
                                      <p>
                                        <b>Changes: </b>
                                        {rule.changes}
                                      </p>
                                      <p>
                                        <b>Cancellations: </b>
                                        <span
                                          dangerouslySetInnerHTML={{
                                            __html: rule.cancellations.replace(
                                              /\n/g,
                                              "<br/>"
                                            ),
                                          }}
                                        />
                                      </p>
                                    </div>
                                  )}
                                </div>
                              ))}

                            {/* Other fare rules */}
                            {fareRules.flatMap((ruleGroup, groupIndex) =>
                              (Array.isArray(ruleGroup)
                                ? ruleGroup
                                : [ruleGroup]
                              )
                                .filter((rule) => rule.category !== "PENALTIES")
                                .map((rule, ruleIndex) => {
                                  const penaltiesCount = fareRules.filter(
                                    (r) => r.category === "PENALTIES"
                                  ).length;
                                  const adjustedIndex =
                                    penaltiesCount + groupIndex + ruleIndex;
                                  return (
                                    <div
                                      key={adjustedIndex}
                                      className="baggageFlightFairRules"
                                    >
                                      <div
                                        className="baggageFlightFairRulesHeader"
                                        onClick={() =>
                                          toggleRule(adjustedIndex)
                                        }
                                      >
                                        <h2>{rule.category}</h2>
                                        <span className="rule-toggle-icon">
                                          {expandedRuleIndex ===
                                          adjustedIndex ? (
                                            <i className="fa-solid fa-angle-up"></i>
                                          ) : (
                                            <i className="fa-solid fa-angle-down"></i>
                                          )}
                                        </span>
                                      </div>
                                      {expandedRuleIndex === adjustedIndex && (
                                        <div className="baggageFlightFairRulesContent">
                                          {rule.ruleText.startsWith("http") ? (
                                            <p>
                                              For detailed fare rules, please
                                              contact our support team at
                                              support@escapra.com
                                            </p>
                                          ) : (
                                            <p
                                              dangerouslySetInnerHTML={{
                                                __html: rule.ruleText,
                                              }}
                                            ></p>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })
                            )}
                          </>
                        ) : (
                          <p>No fare rules available for this flight.</p>
                        )}
                      </div>
                    </div>
                  )}
                  {activeTab === "Fare BreakDown" && (
                    <div>
                      {selectedFlight && (
                        <div className="baggageFlightFairBreakdownMain">
                          <div className="baggageFlightFairBreakdownTotal">
                            <div className="totalFairAmountBreakdown">
                              <h2>Total Amount</h2>
                              <p>Includes taxes and charges</p>
                            </div>
                            <div className="totalFairAmountBreakdownPrice">
                              {selectedFlight?.fare_currency}{" "}
                              {currencyFormatter.format(
                                selectedFlight.total_fare
                              )}
                            </div>
                          </div>
                          <div className="baggageFlightFairBreakdownTotalBorder"></div>
                          <div className="BreakdownFlightFairMain">
                            <div className="BreakdownFlightFairEntities">
                              <p>Adult: ({selectedFlight.pax.AD})</p>
                              <p>Child: ({selectedFlight.pax.CD})</p>
                              <p>Infant: ({selectedFlight.pax.IN})</p>
                              <p>Taxes and Charges</p>
                            </div>
                            <div className="BreakdownFlightFairEntitiesPrices">
                              {(() => {
                                const { AD, CD, IN } = selectedFlight.pax;
                                let adultFare,
                                  childFare,
                                  infantFare,
                                  adultTax,
                                  childTax,
                                  infantTax;

                                if (Array.isArray(selectedFlight.fare)) {
                                  adultFare =
                                    selectedFlight.fare.find((f) => f.adult)
                                      ?.adult.total || 0;
                                  childFare =
                                    selectedFlight.fare.find((f) => f.child)
                                      ?.child.total || 0;
                                  infantFare =
                                    selectedFlight.fare.find((f) => f.infant)
                                      ?.infant.total || 0;
                                  adultTax =
                                    selectedFlight.fare.find((f) => f.adult)
                                      ?.adult.tax || 0;
                                  childTax =
                                    selectedFlight.fare.find((f) => f.child)
                                      ?.child.tax || 0;
                                  infantTax =
                                    selectedFlight.fare.find((f) => f.infant)
                                      ?.infant.tax || 0;
                                } else {
                                  adultFare =
                                    selectedFlight.fare.adult?.total || 0;
                                  childFare =
                                    selectedFlight.fare.child?.total || 0;
                                  infantFare =
                                    selectedFlight.fare.infant?.total || 0;
                                  adultTax =
                                    selectedFlight.fare.adult?.tax || 0;
                                  childTax =
                                    selectedFlight.fare.child?.tax || 0;
                                  infantTax =
                                    selectedFlight.fare.infant?.tax || 0;
                                }

                                return (
                                  <>
                                    <p>
                                      {AD} x{" "}
                                      {currencyFormatter.format(adultFare)} ={" "}
                                      {currencyFormatter.format(adultFare * AD)}
                                    </p>
                                    <p>
                                      {CD} x{" "}
                                      {currencyFormatter.format(childFare)} ={" "}
                                      {currencyFormatter.format(childFare * CD)}
                                    </p>
                                    <p>
                                      {IN} x{" "}
                                      {currencyFormatter.format(infantFare)} ={" "}
                                      {currencyFormatter.format(
                                        infantFare * IN
                                      )}
                                    </p>
                                    <p>
                                      Taxes:{" "}
                                      {currencyFormatter.format(
                                        adultTax * AD +
                                          childTax * CD +
                                          infantTax * IN
                                      )}
                                    </p>
                                  </>
                                );
                              })()}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal for User Not SignUp  */}
      <div
        className="modal fade UserSignUpModal"
        id="exampleModal3"
        tabIndex={-1}
        aria-labelledby="exampleModal2Label"
        aria-hidden="true"
      >
        <div className="modal-dialog UserSignUpModalContent">
          <div className="modal-content UserSignUpModalContent">
            <div className="modal-header UserSignUpModalContentHeader">
              <i
                className="fa-solid fa-xmark"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body BookingConfirmModalBody">
              <div className="UserSignUpModalWarning">
                <img
                  src={GLOBAl.warningmodalPic}
                  className="warningmodalPic"
                  alt="warningmodalPic"
                />
                <h2>Please Register or Sign In to Continue</h2>
                <p>Don’t worry, it’s painless,</p>
                <p>
                  Don’t worry, it’s painless, A click of the mouse, a few key
                  taps, and you’ll enjoy free, unlimited access to our website,
                  plus other exclusive benefits.
                </p>
                <Link to="/signUp">
                  <button data-bs-dismiss="modal">Sign Up</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlightListingMultiCityPopups;
