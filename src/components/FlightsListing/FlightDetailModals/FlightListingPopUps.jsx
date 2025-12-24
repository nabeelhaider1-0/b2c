/* eslint-disable react/prop-types */

import React from "react";
import { Link } from "react-router-dom";
import { FLIGHTS, GLOBAl } from "../../../config/constants";

const FlightListingPopUps = ({
  originAirportDirect,
  destinationAirportDirect,
  originAirportSegment1,
  destinationAirportSegment1,
  originAirportSegment2,
  destinationAirportSegment2,
  activeTab,
  handleTabClick,
  originAirportSegment1TwoStop,
  destinationAirportSegment1TwoStop,
  originAirportSegment2TwoStop,
  destinationAirportSegment2TwoStop,
  originAirportSegment3TwoStop,
  destinationAirportSegment3TwoStop,
  currencyFormatter,
  fareRules,
  isLoading,
  expandedRuleIndex,
  toggleRule,
  selectedFlightModalDirect,
  selectedFlightModal,
  selectedFlightModalTwoStop,
  handleBookTicket,
}) => {
  const flightsLogosUrl = import.meta.env.VITE_API_FLIGHTLOGOS_URL;
  // console.log("selectedFlightModalDirect", selectedFlightModalDirect);
  // console.log("selectedFlightModal", selectedFlightModal);
  // console.log("selectedFlightModalTwoStop", selectedFlightModalTwoStop);

  return (
    <>
      {/* Modal One Way Direct */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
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
              {selectedFlightModalDirect && (
                <div className="flightDetailModalTitle">
                  <div className="flightDetailModalTitleRight">
                    <h6>One-Way</h6>
                    <h5>
                      {originAirportDirect
                        ? originAirportDirect.city
                        : "Unknown Airport"}{" "}
                      to{" "}
                      {destinationAirportDirect
                        ? destinationAirportDirect.city
                        : "Unknown Airport"}
                    </h5>
                    <p>
                      {new Date(
                        selectedFlightModalDirect.segments[0].departure_date
                      )
                        .toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                        .replace(/^(\w+)\s/, "$1, ")}
                    </p>
                  </div>
                  <div className="flightDetailModalTitleLeft">
                    <div className="flightsListingBookTicketDiv1">
                      <div className="flightsListingBookTicketPricePerson">
                        <h1>
                          {selectedFlightModalDirect?.fare_currency}{" "}
                          {selectedFlightModalDirect.pax.AD +
                            selectedFlightModalDirect.pax.CD +
                            selectedFlightModalDirect.pax.IN >
                            0 &&
                            new Intl.NumberFormat("en-US").format(
                              selectedFlightModalDirect.total_fare
                                // /
                                // (selectedFlightModalDirect.pax.AD +
                                //   selectedFlightModalDirect.pax.CD +
                                //   selectedFlightModalDirect.pax.IN)
                                .toFixed(2)
                            )}
                        </h1>
                        <h5>Total Price</h5>
                      </div>
                      <button
                        data-bs-dismiss="modal"
                        onClick={() =>
                          handleBookTicket(selectedFlightModalDirect)
                        }
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
                  {selectedFlightModalDirect && activeTab === "Itinerary" && (
                    <div>
                      {selectedFlightModalDirect && (
                        <div className="flightDetailsTabsContentainer">
                          <h1>Departure</h1>
                          <div className="flightDetailsDepartBorder"></div>
                          <div className="flightDetailsTimeLocationContainer">
                            <div className="flightDetailsTimeDiv">
                              <div className="flightDetailsDestinationTime">
                                <h6>
                                  {selectedFlightModalDirect.segments[0].departure_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h6>
                                <p>
                                  {selectedFlightModalDirect.segments[0] && (
                                    <span>
                                      {new Date(
                                        selectedFlightModalDirect.segments[0].departure_date
                                      ).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "short",
                                      })}
                                    </span>
                                  )}
                                </p>
                              </div>
                              <div className="flightDetailTimeAndType">
                                <div className="flightDetailTime">
                                  {
                                    selectedFlightModalDirect.total_estimate_time
                                  }
                                </div>
                                <div className="flightDetailsTyper">
                                  Direct Flight
                                </div>
                              </div>
                              <div className="flightDetailsArrivalTime">
                                <h6>
                                  {" "}
                                  {selectedFlightModalDirect.segments[0].arrival_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h6>
                                <p>
                                  {selectedFlightModalDirect.segments[0] && (
                                    <span>
                                      {new Date(
                                        selectedFlightModalDirect.segments[0].arrival_date
                                      ).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "short",
                                      })}
                                    </span>
                                  )}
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
                            <div className="flightDetailsAirportAirlineDiv">
                              <div className="flightDetailsAirportAirlineDestination">
                                <h5>
                                  {originAirportDirect
                                    ? originAirportDirect.name.length > 25
                                      ? `${originAirportDirect.name.substring(
                                          0,
                                          80
                                        )}`
                                      : originAirportDirect.name
                                    : "Unknown Airport"}{" "}
                                  (
                                  {selectedFlightModalDirect.segments[0].origin}
                                  )
                                </h5>
                                <p>
                                  {originAirportDirect
                                    ? originAirportDirect.city
                                    : "Unknown Airport"}{" "}
                                </p>
                              </div>
                              <div className="flightDetailsAirlineDetail">
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModalDirect.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModalDirect.segments[0]
                                      .operated_by
                                  }
                                />
                                <div className="flightDetailsAirlineNumber">
                                  <h5>
                                    {
                                      selectedFlightModalDirect.segments[0]
                                        .operated_by
                                    }{" "}
                                    {
                                      selectedFlightModalDirect.segments[0]
                                        .flight_number
                                    }
                                  </h5>
                                  <p>
                                    {selectedFlightModalDirect.segments[0]
                                      .aircraft ||
                                      "No aircraft information available"}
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
                                  {selectedFlightModalDirect.cabin ===
                                    "economy" && "Economy Class"}
                                  {selectedFlightModalDirect === "business" &&
                                    "Business Class"}
                                  {selectedFlightModalDirect === "first" &&
                                    "First Class"}
                                </h2>
                              </div>
                              <div className="flightDetailsAirportAirlineArrival">
                                <h5>
                                  {destinationAirportDirect
                                    ? destinationAirportDirect.name.length > 25
                                      ? `${destinationAirportDirect.name.substring(
                                          0,
                                          80
                                        )}`
                                      : destinationAirportDirect.name
                                    : "Unknown Airport"}{" "}
                                  (
                                  {
                                    selectedFlightModalDirect.segments[0]
                                      .destination
                                  }
                                  )
                                </h5>
                                <p>
                                  {destinationAirportDirect
                                    ? destinationAirportDirect.city
                                    : "Unknown Airport"}{" "}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedFlightModalDirect && activeTab === "Fair Type" && (
                    <div>
                      {selectedFlightModalDirect && (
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
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModalDirect.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModalDirect.segments[0]
                                      .operated_by
                                  }
                                />
                              </td>
                              <td>
                                {selectedFlightModalDirect.segments[0].origin} -{" "}
                                {
                                  selectedFlightModalDirect.segments[0]
                                    .destination
                                }
                              </td>
                              <td>Check-in Baggage</td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModalDirect.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModalDirect.segments[0]
                                      .operated_by
                                  }
                                />
                              </td>
                              <td>
                                {" "}
                                {
                                  selectedFlightModalDirect.segments[0].origin
                                } -{" "}
                                {
                                  selectedFlightModalDirect.segments[0]
                                    .destination
                                }
                              </td>
                              <td>Cabin Baggage</td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModalDirect?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      <div className="baggageInfoDisclaimer">
                        The information presented above is as obtained from the
                        airline reservation system. Escapra does not guarantee
                        the accuracy of this information. The baggage allowance
                        may vary according to stop-overs connecting flights and
                        changes in airline rules.
                      </div>
                    </div>
                  )}

                  {selectedFlightModalDirect && activeTab === "Fare Rules" && (
                    <div>
                      <div className="baggageFlightFairBreakdownMain">
                        <div className="baggageFlightFairBreakdownTotal">
                          <div className="totalFairAmountBreakdown">
                            <h2>Total Amount</h2>
                            <p>Includes taxes and charges</p>
                          </div>
                          <div className="totalFairAmountBreakdownPrice">
                            {selectedFlightModalDirect?.fare_currency}{" "}
                            {currencyFormatter.format(
                              selectedFlightModalDirect.total_fare
                            )}
                          </div>
                        </div>
                        <div className="baggageFlightFairBreakdownTotalBorder"></div>
                        <div className="BreakdownFlightFairMain">
                          <div className="BreakDownSaparteEnitities">
                            {(() => {
                              const { AD, CD, IN } =
                                selectedFlightModalDirect.pax;
                              const adultFare =
                                selectedFlightModalDirect.fare[0].adult.total;
                              const childFare =
                                selectedFlightModalDirect.fare[1].child.total;
                              const infantFare =
                                selectedFlightModalDirect.fare[2].infant.total;

                              const adultTax =
                                selectedFlightModalDirect.fare[0].adult.tax;
                              const childTax =
                                selectedFlightModalDirect.fare[1].child.tax;
                              const infantTax =
                                selectedFlightModalDirect.fare[2].infant.tax;

                              return (
                                <div>
                                  <div className="entitiesSeparteBreakdown">
                                    <h6>Adult Ticket: ({AD})</h6>
                                    <h6>
                                      {selectedFlightModalDirect.fare_currency}{" "}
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
                                        {
                                          selectedFlightModalDirect.fare_currency
                                        }{" "}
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
                                        {
                                          selectedFlightModalDirect.fare_currency
                                        }{" "}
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
                                        {
                                          selectedFlightModalDirect.fare_currency
                                        }{" "}
                                        0
                                      </span>
                                    </p>
                                  </div> */}
                                  <div className="baggageFlightFairBreakdownTotalBorder"></div>
                                  {/* Conditionally render Child Ticket section */}
                                  {CD > 0 && (
                                    <>
                                      <div className="entitiesSeparteBreakdown">
                                        <h6>Child Ticket: ({CD})</h6>
                                        <h6>
                                          {
                                            selectedFlightModalDirect.fare_currency
                                          }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
                                            0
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
                                          {
                                            selectedFlightModalDirect.fare_currency
                                          }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalDirect.fare_currency
                                            }{" "}
                                            0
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal One Way 1 Stop*/}
      <div
        className="modal fade"
        id="exampleModal1"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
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
              {selectedFlightModal && (
                <div className="flightDetailModalTitle">
                  <div className="flightDetailModalTitleRight">
                    <h6>One-Way</h6>
                    <h5>
                      {originAirportSegment1
                        ? originAirportSegment1.city
                        : "Unknown City"}{" "}
                      to{" "}
                      {destinationAirportSegment2
                        ? destinationAirportSegment2.city
                        : "Unknown City"}
                    </h5>
                    <p>
                      {new Date(selectedFlightModal.segments[0].departure_date)
                        .toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                        .replace(/^(\w+)\s/, "$1, ")}
                    </p>
                  </div>
                  <div className="flightDetailModalTitleLeft">
                    <div className="flightsListingBookTicketDiv1">
                      <div className="flightsListingBookTicketPricePerson">
                        <h1>
                          {selectedFlightModal?.fare_currency}{" "}
                          {selectedFlightModal.pax.AD +
                            selectedFlightModal.pax.CD +
                            selectedFlightModal.pax.IN >
                            0 &&
                            new Intl.NumberFormat("en-US").format(
                              selectedFlightModal.total_fare
                                // /
                                // (selectedFlightModal.pax.AD +
                                //   selectedFlightModal.pax.CD +
                                //   selectedFlightModal.pax.IN)
                                .toFixed(2)
                            )}
                        </h1>
                        <h5>Total Price</h5>
                      </div>
                      <button
                        data-bs-dismiss="modal"
                        onClick={() => handleBookTicket(selectedFlightModal)}
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
                  {selectedFlightModal && activeTab === "Itinerary" && (
                    <div>
                      <div className="flightDetailsTabsContentainer1Stop">
                        <h1>Departure</h1>
                        <div className="flightDetailsDepartBorder"></div>
                        {selectedFlightModal && (
                          <div className="flightDetailsTimeLocationContainer">
                            <div className="flightDetailsTimeDiv">
                              <div className="flightDetailsDestinationTime">
                                <h6>
                                  {selectedFlightModal.segments[0].departure_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}{" "}
                                  -{" "}
                                  {selectedFlightModal.segments[0].arrival_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h6>
                                <p>
                                  {selectedFlightModal.segments[0] && (
                                    <span>
                                      {new Date(
                                        selectedFlightModal.segments[0].arrival_date
                                      ).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "short",
                                      })}
                                    </span>
                                  )}
                                </p>
                              </div>
                              <div className="flightDetailTimeAndType1">
                                <div className="flightDetailTime">
                                  {
                                    selectedFlightModal.segments[0]
                                      .estimate_time
                                  }
                                </div>
                                <div className="flightDetailsTyper">
                                  Indirect Flight
                                </div>
                              </div>
                              <div className="flightDetailsArrivalTime">
                                <h6>
                                  {selectedFlightModal.segments[1].departure_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}{" "}
                                  -{" "}
                                  {selectedFlightModal.segments[1].arrival_time
                                    .split(":")
                                    .slice(0, 2)
                                    .join(":")}
                                </h6>
                                <p>
                                  {selectedFlightModal.segments[1] && (
                                    <span>
                                      {new Date(
                                        selectedFlightModal.segments[1].arrival_date
                                      ).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "short",
                                      })}
                                    </span>
                                  )}
                                </p>
                              </div>
                              <div className="flightDetailTimeAndType1 flightDetailTimeAndTypeOnestop">
                                <div className="flightDetailTime">
                                  {
                                    selectedFlightModal.segments[1]
                                      .estimate_time
                                  }
                                </div>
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

                              <div className="flightDetailsTimelineBorderLine"></div>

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

                              <div className="flightDetailsTimelineBorderLine1"></div>
                            </div>
                            <div className="flightDetailsAirportAirlineDiv">
                              <div className="flightDetailsAirportAirlineDestination1Stop">
                                <div className="flightDetailsAirportAirlineDestination">
                                  <h5>
                                    {originAirportSegment1
                                      ? originAirportSegment1.name.length > 25
                                        ? `${originAirportSegment1.name.substring(
                                            0,
                                            80
                                          )}`
                                        : originAirportSegment1.name
                                      : "Unknown Airport"}{" "}
                                    ({selectedFlightModal.segments[0].origin})
                                  </h5>

                                  <p>
                                    {originAirportSegment1
                                      ? originAirportSegment1.city
                                      : "Unknown City"}
                                  </p>
                                </div>
                                <img src={FLIGHTS.Onestop} alt="Onestop" />
                                <div className="flightDetailsAirportAirlineDestination">
                                  <h5>
                                    {destinationAirportSegment1
                                      ? destinationAirportSegment1.name.length >
                                        25
                                        ? `${destinationAirportSegment1.name.substring(
                                            0,
                                            80
                                          )}`
                                        : destinationAirportSegment1.name
                                      : "Unknown Airport"}{" "}
                                    (
                                    {
                                      selectedFlightModal.segments[0]
                                        .destination
                                    }
                                    )
                                  </h5>

                                  <p>
                                    {destinationAirportSegment1
                                      ? destinationAirportSegment1.city
                                      : "Unknown City"}
                                  </p>
                                </div>
                              </div>
                              <div className="flightDetailsAirlineDetail1stop">
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[0].operated_by
                                  }
                                />
                                <div className="flightDetailsAirlineNumber">
                                  <h5>
                                    {
                                      selectedFlightModal.segments[0]
                                        .operated_by
                                    }{" "}
                                    {
                                      selectedFlightModal.segments[0]
                                        .flight_number
                                    }
                                  </h5>
                                  <p>
                                    {selectedFlightModal.segments[0].aircraft ||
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
                                  {selectedFlightModal.cabin === "economy" &&
                                    "Economy Class"}
                                  {selectedFlightModal === "business" &&
                                    "Business Class"}
                                  {selectedFlightModal === "first" &&
                                    "First Class"}
                                </h2>
                              </div>
                              <div className="layoverTimeLoc">
                                Layover:{" "}
                                {selectedFlightModal.segments[0].layover_time}
                                in{" "}
                                {originAirportSegment2
                                  ? originAirportSegment2.city
                                  : "Unknown City"}
                              </div>
                              <div className="flightDetailsAirportAirlineDestination1Stop1">
                                <div className="flightDetailsAirportAirlineArrival">
                                  <h5>
                                    {originAirportSegment2
                                      ? originAirportSegment2.name.length > 25
                                        ? `${originAirportSegment2.name.substring(
                                            0,
                                            80
                                          )}`
                                        : originAirportSegment2.name
                                      : "Unknown Airport"}{" "}
                                    ({selectedFlightModal.segments[1].origin})
                                  </h5>
                                  <p>
                                    {originAirportSegment2
                                      ? originAirportSegment2.city
                                      : "Unknown City"}
                                  </p>
                                </div>
                                <img src={FLIGHTS.Onestop} alt="Onestop" />
                                <div className="flightDetailsAirportAirlineArrival">
                                  <h5>
                                    {destinationAirportSegment2
                                      ? destinationAirportSegment2.name.length >
                                        25
                                        ? `${destinationAirportSegment2.name.substring(
                                            0,
                                            80
                                          )}`
                                        : destinationAirportSegment2.name
                                      : "Unknown Airport"}{" "}
                                    (
                                    {
                                      selectedFlightModal.segments[1]
                                        .destination
                                    }
                                    )
                                  </h5>
                                  <p>
                                    {destinationAirportSegment2
                                      ? destinationAirportSegment2.city
                                      : "Unknown City"}
                                  </p>
                                </div>
                              </div>
                              <div className="flightDetailsAirlineDetail1stop">
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[1].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[1].operated_by
                                  }
                                />
                                <div className="flightDetailsAirlineNumber">
                                  <h5>
                                    {
                                      selectedFlightModal.segments[1]
                                        .operated_by
                                    }{" "}
                                    {
                                      selectedFlightModal.segments[1]
                                        .flight_number
                                    }
                                  </h5>
                                  <p>
                                    {selectedFlightModal.segments[1].aircraft ||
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
                                  {selectedFlightModal.cabin === "economy" &&
                                    "Economy Class"}
                                  {selectedFlightModal === "business" &&
                                    "Business Class"}
                                  {selectedFlightModal === "first" &&
                                    "First Class"}
                                </h2>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {selectedFlightModal && activeTab === "Fair Type" && (
                    <div>
                      {selectedFlightModal && (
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
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[0].operated_by
                                  }
                                />
                              </td>
                              <td>
                                {selectedFlightModal.segments[0].origin} -{" "}
                                {selectedFlightModal.segments[0].destination}
                              </td>
                              <td>Check-in Baggage</td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[0].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[0].operated_by
                                  }
                                />
                              </td>
                              <td>
                                {" "}
                                {selectedFlightModal.segments[0].origin} -{"  "}
                                {selectedFlightModal.segments[0].destination}
                              </td>
                              <td>Cabin Baggage</td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[0]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[1].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[1].operated_by
                                  }
                                />
                              </td>
                              <td>
                                {" "}
                                {selectedFlightModal.segments[1].origin} -{"  "}
                                {selectedFlightModal.segments[1].destination}
                              </td>
                              <td>Check-in Baggage</td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.checkin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <img
                                  src={`${flightsLogosUrl}${selectedFlightModal.segments[1].airline_image}`}
                                  alt={
                                    selectedFlightModal.segments[1].operated_by
                                  }
                                />
                              </td>
                              <td>
                                {" "}
                                {selectedFlightModal.segments[1].origin} -{"  "}
                                {selectedFlightModal.segments[1].destination}
                              </td>
                              <td>Cabin Baggage</td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "ADT"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "CHD"
                                )?.value || "N/A"}
                              </td>
                              <td>
                                {selectedFlightModal?.segments?.[1]?.baggage_info?.cabin_baggage?.find(
                                  (baggage) => baggage.type === "INF"
                                )?.value || "N/A"}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      <div className="baggageInfoDisclaimer">
                        The information presented above is as obtained from the
                        airline reservation system. Escapra does not guarantee
                        the accuracy of this information. The baggage allowance
                        may vary according to stop-overs connecting flights and
                        changes in airline rules.
                      </div>
                    </div>
                  )}
                  {selectedFlightModal && activeTab === "Fare Rules" && (
                    <div>
                      <div className="baggageFlightFairBreakdownMain">
                        <div className="baggageFlightFairBreakdownTotal">
                          <div className="totalFairAmountBreakdown">
                            <h2>Total Amount</h2>
                            <p>Includes taxes and charges</p>
                          </div>
                          <div className="totalFairAmountBreakdownPrice">
                            {selectedFlightModal?.fare_currency}{" "}
                            {currencyFormatter.format(
                              selectedFlightModal.total_fare
                            )}
                          </div>
                        </div>
                        <div className="baggageFlightFairBreakdownTotalBorder"></div>
                        <div className="BreakdownFlightFairMain">
                          <div className="BreakDownSaparteEnitities">
                            {(() => {
                              const { AD, CD, IN } = selectedFlightModal.pax;
                              const adultFare =
                                selectedFlightModal.fare[0].adult.total;
                              const childFare =
                                selectedFlightModal.fare[1].child.total;
                              const infantFare =
                                selectedFlightModal.fare[2].infant.total;

                              const adultTax =
                                selectedFlightModal.fare[0].adult.tax;
                              const childTax =
                                selectedFlightModal.fare[1].child.tax;
                              const infantTax =
                                selectedFlightModal.fare[2].infant.tax;

                              return (
                                <div>
                                  <div className="entitiesSeparteBreakdown">
                                    <h6>Adult Ticket: ({AD})</h6>
                                    <h6>
                                      {selectedFlightModal?.fare_currency}{" "}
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
                                        {selectedFlightModal?.fare_currency}{" "}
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
                                        {selectedFlightModal?.fare_currency}{" "}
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
                                        {selectedFlightModal?.fare_currency} 0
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
                                          {selectedFlightModal?.fare_currency}{" "}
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
                                            {selectedFlightModal?.fare_currency}{" "}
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
                                            {selectedFlightModal?.fare_currency}{" "}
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
                                            {
                                              selectedFlightModal?.fare_currency
                                            }{" "}
                                            0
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
                                          {selectedFlightModal?.fare_currency}{" "}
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
                                            {selectedFlightModal?.fare_currency}{" "}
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
                                            {selectedFlightModal?.fare_currency}{" "}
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
                                            {
                                              selectedFlightModal?.fare_currency
                                            }{" "}
                                            0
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal One Way 2 Stop*/}
      <div
        className="modal fade"
        id="exampleModal2"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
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
              {selectedFlightModalTwoStop && (
                <div className="flightDetailModalTitle">
                  <div className="flightDetailModalTitleRight">
                    <h6>One-Way</h6>
                    <h5>
                      {originAirportSegment1TwoStop
                        ? originAirportSegment1TwoStop.city
                        : "Unknown City"}{" "}
                      to{" "}
                      {destinationAirportSegment3TwoStop
                        ? destinationAirportSegment3TwoStop.city
                        : "Unknown City"}
                    </h5>
                    <p>
                      {new Date(
                        selectedFlightModalTwoStop.segments[0].departure_date
                      )
                        .toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                        .replace(/^(\w+)\s/, "$1, ")}
                    </p>
                  </div>
                  <div className="flightDetailModalTitleLeft">
                    <div className="flightsListingBookTicketDiv1">
                      <div className="flightsListingBookTicketPricePerson">
                        <h1>
                          {selectedFlightModalTwoStop?.fare_currency}{" "}
                          {selectedFlightModalTwoStop.pax.AD +
                            selectedFlightModalTwoStop.pax.CD +
                            selectedFlightModalTwoStop.pax.IN >
                            0 &&
                            new Intl.NumberFormat("en-US").format(
                              selectedFlightModalTwoStop.total_fare
                                // /
                                // (selectedFlightModalTwoStop.pax.AD +
                                //   selectedFlightModalTwoStop.pax.CD +
                                //   selectedFlightModalTwoStop.pax.IN)
                                .toFixed(2)
                            )}
                        </h1>
                        <h5>Total Price</h5>
                      </div>
                      <button
                        data-bs-dismiss="modal"
                        onClick={() =>
                          handleBookTicket(selectedFlightModalTwoStop)
                        }
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
                  {selectedFlightModalTwoStop && activeTab === "Itinerary" && (
                    <div>
                      <div className="flightDetailsTabsContentainer1Stop">
                        <h1>Departure</h1>
                        <div className="flightDetailsDepartBorder"></div>
                        {selectedFlightModalTwoStop && (
                          <div className="flightDetailsTimeLocationContainer">
                            <div className="flightDetailsTimeDiv">
                              {selectedFlightModalTwoStop.segments.map(
                                (segment, index) => (
                                  <React.Fragment key={index}>
                                    <div className="flightDetailsDestinationTime">
                                      <h6>
                                        {segment.departure_time
                                          .split(":")
                                          .slice(0, 2)
                                          .join(":")}{" "}
                                        -{" "}
                                        {segment.arrival_time
                                          .split(":")
                                          .slice(0, 2)
                                          .join(":")}
                                      </h6>
                                      <p>
                                        {new Date(
                                          segment.arrival_date
                                        ).toLocaleDateString("en-GB", {
                                          day: "numeric",
                                          month: "short",
                                        })}
                                      </p>
                                    </div>
                                    <div className="flightDetailTimeAndType1 flightDetailTimeAndTypeOnestop">
                                      <div className="flightDetailTime">
                                        {segment.estimate_time}
                                      </div>
                                      {index <
                                        selectedFlightModalTwoStop.segments
                                          .length -
                                          1 && (
                                        <div className="flightDetailsTyper">
                                          Indirect Flight
                                        </div>
                                      )}
                                    </div>
                                  </React.Fragment>
                                )
                              )}
                            </div>
                            <div className="flightDetailsTimeline">
                              {selectedFlightModalTwoStop.segments.map(
                                (_, index) => (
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

                                    {index <
                                      selectedFlightModalTwoStop.segments
                                        .length -
                                        1 && (
                                      <div className="flightDetailsTimelineBorderLineD"></div>
                                    )}
                                  </React.Fragment>
                                )
                              )}
                              <div className="flightDetailsTimelineBorderLine1"></div>
                            </div>
                            <div className="flightDetailsAirportAirlineDiv">
                              {selectedFlightModalTwoStop.segments.map(
                                (segment, index) => (
                                  <React.Fragment key={index}>
                                    <div className="flightDetailsAirportAirlineDestination1Stop">
                                      <div className="flightDetailsAirportAirlineDestination">
                                        <h5>
                                          {(() => {
                                            const airportName =
                                              index === 0
                                                ? originAirportSegment1TwoStop?.name
                                                : index === 1
                                                ? originAirportSegment2TwoStop?.name
                                                : originAirportSegment3TwoStop?.name;
                                            return airportName
                                              ? airportName.length > 10
                                                ? `${airportName.substring(
                                                    0,
                                                    80
                                                  )}`
                                                : airportName
                                              : "Unknown Airport";
                                          })()}{" "}
                                          ({segment.origin})
                                        </h5>
                                        <p>
                                          {index === 0
                                            ? originAirportSegment1TwoStop?.city
                                            : index === 1
                                            ? originAirportSegment2TwoStop?.city
                                            : originAirportSegment3TwoStop?.city}
                                        </p>
                                      </div>
                                      <img
                                        src={FLIGHTS.Onestop}
                                        alt="Onestop"
                                      />
                                      <div className="flightDetailsAirportAirlineDestination">
                                        <h5>
                                          {(() => {
                                            const airportName =
                                              index === 0
                                                ? destinationAirportSegment1TwoStop?.name
                                                : index === 1
                                                ? destinationAirportSegment2TwoStop?.name
                                                : destinationAirportSegment3TwoStop?.name;
                                            return airportName
                                              ? airportName.length > 24
                                                ? `${airportName.substring(
                                                    0,
                                                    80
                                                  )}`
                                                : airportName
                                              : "Unknown Airport";
                                          })()}{" "}
                                          ({segment.destination})
                                        </h5>
                                        <p>
                                          {index === 0
                                            ? destinationAirportSegment1TwoStop?.city
                                            : index === 1
                                            ? destinationAirportSegment2TwoStop?.city
                                            : destinationAirportSegment3TwoStop?.city}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flightDetailsAirlineDetail1stop">
                                      <img
                                        src={`${flightsLogosUrl}${segment.operated_by}.png`}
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
                                        {selectedFlightModalTwoStop.cabin ===
                                          "economy" && "Economy Class"}
                                        {selectedFlightModalTwoStop.cabin ===
                                          "business" && "Business Class"}
                                        {selectedFlightModalTwoStop.cabin ===
                                          "first" && "First Class"}
                                      </h2>
                                    </div>
                                    {index <
                                      selectedFlightModalTwoStop.segments
                                        .length -
                                        1 && (
                                      <div className="layoverTimeLoc layoverTimeLocTwoStop">
                                        Layover: {segment.layover_time} in{" "}
                                        {index === 0
                                          ? destinationAirportSegment1TwoStop?.city
                                          : destinationAirportSegment2TwoStop?.city}
                                      </div>
                                    )}
                                  </React.Fragment>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {selectedFlightModalTwoStop && activeTab === "Fair Type" && (
                    <div>
                      {selectedFlightModalTwoStop && (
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
                            {selectedFlightModalTwoStop.segments.map(
                              (segment, index) => (
                                <React.Fragment key={index}>
                                  <tr>
                                    <td>
                                      <img
                                        src={`${flightsLogosUrl}${segment.operated_by}`}
                                        alt={segment.operated_by}
                                      />
                                    </td>
                                    <td>
                                      {segment.origin} - {segment.destination}
                                    </td>
                                    <td>Check-in Baggage</td>
                                    <td>
                                      {segment?.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "ADT"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {segment?.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "CHD"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {segment?.baggage_info?.checkin_baggage?.find(
                                        (baggage) => baggage.type === "INF"
                                      )?.value || "N/A"}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <img
                                        src={`${flightsLogosUrl}${segment.airline_image}`}
                                        alt={segment.operated_by}
                                      />
                                    </td>
                                    <td>
                                      {segment.origin} - {segment.destination}
                                    </td>
                                    <td>Cabin Baggage</td>
                                    <td>
                                      {segment?.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "ADT"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {segment?.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "CHD"
                                      )?.value || "N/A"}
                                    </td>
                                    <td>
                                      {segment?.baggage_info?.cabin_baggage?.find(
                                        (baggage) => baggage.type === "INF"
                                      )?.value || "N/A"}
                                    </td>
                                  </tr>
                                </React.Fragment>
                              )
                            )}
                          </tbody>
                        </table>
                      )}
                      <div className="baggageInfoDisclaimer">
                        The information presented above is as obtained from the
                        airline reservation system. Escapra does not guarantee
                        the accuracy of this information. The baggage allowance
                        may vary according to stop-overs connecting flights and
                        changes in airline rules.
                      </div>
                    </div>
                  )}
                  {selectedFlightModalTwoStop && activeTab === "Fare Rules" && (
                    <div>
                      <div className="baggageFlightFairBreakdownMain">
                        <div className="baggageFlightFairBreakdownTotal">
                          <div className="totalFairAmountBreakdown">
                            <h2>Total Amount</h2>
                            <p>Includes taxes and charges</p>
                          </div>
                          <div className="totalFairAmountBreakdownPrice">
                            {selectedFlightModalTwoStop?.fare_currency}{" "}
                            {currencyFormatter.format(
                              selectedFlightModalTwoStop.total_fare
                            )}
                          </div>
                        </div>
                        <div className="baggageFlightFairBreakdownTotalBorder"></div>
                        <div className="BreakdownFlightFairMain">
                          <div className="BreakDownSaparteEnitities">
                            {(() => {
                              const { AD, CD, IN } = selectedFlightModal.pax;
                              const adultFare =
                                selectedFlightModalTwoStop.fare[0].adult.total;
                              const childFare =
                                selectedFlightModalTwoStop.fare[1].child.total;
                              const infantFare =
                                selectedFlightModalTwoStop.fare[2].infant.total;

                              const adultTax =
                                selectedFlightModalTwoStop.fare[0].adult.tax;
                              const childTax =
                                selectedFlightModalTwoStop.fare[1].child.tax;
                              const infantTax =
                                selectedFlightModalTwoStop.fare[2].infant.tax;

                              return (
                                <div>
                                  <div className="entitiesSeparteBreakdown">
                                    <h6>Adult Ticket: ({AD})</h6>
                                    <h6>
                                      {
                                        selectedFlightModalTwoStop?.fare_currency
                                      }{" "}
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
                                        {
                                          selectedFlightModalTwoStop?.fare_currency
                                        }{" "}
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
                                        {
                                          selectedFlightModalTwoStop?.fare_currency
                                        }{" "}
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
                                        {
                                          selectedFlightModalTwoStop?.fare_currency
                                        }{" "}
                                        0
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
                                          {
                                            selectedFlightModalTwoStop?.fare_currency
                                          }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
                                            0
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
                                          {
                                            selectedFlightModalTwoStop?.fare_currency
                                          }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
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
                                            {
                                              selectedFlightModalTwoStop?.fare_currency
                                            }{" "}
                                            0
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

export default FlightListingPopUps;
