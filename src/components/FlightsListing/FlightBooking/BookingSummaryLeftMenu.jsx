import { useState } from "react";
import { FLIGHTS, GLOBAl } from "../../../config/constants";
import airportData from "../../../assets/Places/commercialAirports.json";

/* eslint-disable react/prop-types */
const BookingSummaryLeftMenu = ({
  flightData,
  calculateTotalTax,
  calculateSubtotal,
  formatDate,
  formatTime,
  navigate,
  currentTotalFare,
  getCurrentFare,
  fareRules,
}) => {
  const flightsLogosUrl = import.meta.env.VITE_API_FLIGHTLOGOS_URL;
  // const [showPriceDetails, setShowPriceDetails] = useState(true);
  // console.log("flightData For lefti is", flightData);

  const [expandedRuleIndex, setExpandedRuleIndex] = useState(null);

  const toggleRule = (ruleIndex) => {
    setExpandedRuleIndex((prevIndex) =>
      prevIndex === ruleIndex ? null : ruleIndex
    );
  };
  const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "decimal", // Change this to "currency" if you want to keep the currency symbol
    currency: "USD", // This will be ignored if style is "decimal"
    minimumFractionDigits: 2, // Adjust the number of decimal places as needed
    maximumFractionDigits: 2,
  });
  // Helper function to handle NaN and format numbers
  const formatAmount = (amount) => {
    return isNaN(amount) || amount === null || amount === undefined
      ? 0
      : amount;
  };

  // Extract and validate passenger fares and taxes
  const { AD = 0, CD = 0, IN = 0 } = flightData?.pax || {};
  const adultFare = formatAmount(flightData?.fare[0]?.adult?.total);
  const childFare = formatAmount(flightData?.fare[1]?.child?.total);
  const infantFare = formatAmount(flightData?.fare[2]?.infant?.total);

  const adultTax = formatAmount(flightData?.fare[0]?.adult?.tax);
  const childTax = formatAmount(flightData?.fare[1]?.child?.tax);
  const infantTax = formatAmount(flightData?.fare[2]?.infant?.tax);

  // Calculate totals with validation
  const adultTotal = formatAmount((adultFare + adultTax) * AD);
  const childTotal = formatAmount((childFare + childTax) * CD);
  const infantTotal = formatAmount((infantFare + infantTax) * IN);
  const getCityName = (code) => {
    const airport = airportData.find((airport) => airport.code === code);
    return airport ? airport.city : "Unknown";
  };
  // console.log(flightData, "ggggg");

  return (
    <>
      <div className="flightBookingDetailsSectionLeft">
        <div className="flightBookingDetailsSectionContainer">
          <div className="flightBookingDetailsHeading">
            <h5>Booking Summary</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          {flightData?.segments ? (
            // One-way flight (using segments)
            <>
              <div className="flightsBookingSummaryPlaceType">
                <h5>{`${flightData.segments[0].origin} to ${
                  flightData.segments[flightData.segments.length - 1]
                    .destination
                }`}</h5>
                <h6>One Way</h6>
              </div>
              <div className="flightBookingDetailsBorder"></div>
              <div className="flightSummaryDurationFlightName">
                <div className="flightSummaryDetail">
                  <div className="flightSummaryDetailDepartDate">
                    <h5>Departure</h5>
                    <h6>{formatDate(flightData.segments[0].departure_date)}</h6>
                  </div>

                  <h4
                    className="flightSummaryChangeFlight"
                    onClick={() => navigate(-1)}
                    style={{ cursor: "pointer" }}
                  >
                    Change Flight
                  </h4>
                </div>
              </div>
              <div className="flightBookingSummaryFlightPic">
                <img
                  src={`${flightsLogosUrl}${flightData.segments[0].airline_image}`}
                  alt={flightData.segments[0].operated_by}
                />
              </div>

              <div className="flightsBookingSummaryDestination">
                <div className="flightsBookingSummaryLocationArrival">
                  <h5>{flightData.segments[0].origin}</h5>
                  <p>{formatTime(flightData.segments[0].departure_time)}</p>
                </div>
                <div className="flightsBookingSummaryFlightPointsDistance">
                  <img
                    src={FLIGHTS.destinationFlightPoints}
                    alt="destinationFlightPoints"
                  />
                  <div className="flightsBookingSummaryTimeAndFlightType">
                    <h5>{flightData.total_estimate_time}</h5>
                    <div className="flightsBookingSummaryTypeBorder"></div>
                    <h6>
                      {flightData.segments.length === 1
                        ? "Direct Flight"
                        : `${flightData.segments.length - 1} Stop`}
                    </h6>
                  </div>
                  <img
                    src={FLIGHTS.destinationFlightPoints}
                    alt="destinationFlightPoints"
                  />
                </div>
                <div className="flightsBookingSummaryLocationArrival">
                  <h5>
                    {
                      flightData.segments[flightData.segments.length - 1]
                        .destination
                    }
                  </h5>
                  <p>
                    {formatTime(
                      flightData.segments[flightData.segments.length - 1]
                        .arrival_time
                    )}
                  </p>
                </div>
              </div>
            </>
          ) : (
            // Round-trip or Multi-city flight (using legs)
            <>
              {flightData?.legs.length === 2 && (
                <div className="flightsBookingSummaryPlaceType">
                  <h5>{`${flightData.legs[0][0].origin} to ${
                    flightData.legs[0][flightData.legs[0].length - 1]
                      .destination
                  }`}</h5>
                  <h6>Round Trip</h6>
                </div>
              )}
              {flightData?.legs.length > 2 && (
                <div className="flightsBookingSummaryPlaceType">
                  <h5>{`${flightData.legs[0][0].origin} to ${
                    flightData.legs[flightData.legs.length - 1][
                      flightData.legs[flightData.legs.length - 1].length - 1
                    ].destination
                  }`}</h5>
                  <h6>Multi City</h6>
                </div>
              )}
              <div className="flightBookingDetailsBorder"></div>
              {flightData?.legs.map((leg, legIndex) => {
                // Calculate total time for the leg
                const totalMinutes = leg.reduce((total, segment) => {
                  const [hours, minutes] = segment.total_time.split("h ");
                  return total + parseInt(hours) * 60 + parseInt(minutes);
                }, 0);
                const totalHours = Math.floor(totalMinutes / 60);
                const remainingMinutes = totalMinutes % 60;
                const totalTime = `${totalHours}h ${remainingMinutes}m`;

                return (
                  <div key={legIndex} className="flightLegSummary">
                    <div className="flightSummaryDurationFlightName">
                      <div className="flightSummaryDetail">
                        <div className="flightSummaryDetailDepartDate">
                          <h5>
                            {flightData.legs.length === 2
                              ? legIndex === 0
                                ? "Departure"
                                : "Return"
                              : `Flight ${legIndex + 1}`}
                          </h5>
                          <h6>{formatDate(leg[0].departure_date)}</h6>
                        </div>
                        {/* Show Change Flight button only for the departure leg in round trips and for the first leg in multi-city */}
                        {(flightData.legs.length === 2 && legIndex === 0) ||
                        (flightData.legs.length > 2 && legIndex === 0) ? (
                          <h4
                            className="flightSummaryChangeFlight"
                            onClick={() => navigate(-1)}
                            style={{ cursor: "pointer" }}
                          >
                            Change Flight
                          </h4>
                        ) : null}
                      </div>
                    </div>
                    <div className="flightBookingSummaryFlightPic">
                      <img
                        src={`${flightsLogosUrl}${leg[0].airline_image}`}
                        alt={leg[0].operated_by}
                      />
                    </div>
                    <div className="flightsBookingSummaryDestination">
                      <div className="flightsBookingSummaryLocationArrival">
                        <h5>{leg[0].origin}</h5>
                        <p>{formatTime(leg[0].departure_time)}</p>
                      </div>
                      <div className="flightsBookingSummaryFlightPointsDistance">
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

                        <div className="flightsBookingSummaryTimeAndFlightType">
                          <h5>{totalTime}</h5>
                          <div className="flightsBookingSummaryTypeBorder"></div>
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
                      <div className="flightsBookingSummaryLocationArrival">
                        <h5>{leg[leg.length - 1].destination}</h5>
                        <p>{formatTime(leg[leg.length - 1].arrival_time)}</p>
                      </div>
                    </div>
                    {legIndex < flightData.legs.length - 1 && (
                      <div className="flightSummaryDashedBorder"></div>
                    )}
                  </div>
                );
              })}
            </>
          )}
          <div className="flightSummaryDashedBorder"></div>
          <div className="flightSummaryCheckedbaggages">
            <i className="fa-solid fa-suitcase-rolling" aria-hidden="true"></i>
            <h5>Check-In Baggage Included</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>

          <div className="flightBookingDetailsPriceInformation">
            <h5>Price breakdown</h5>
            <h6
              // onClick={() => setShowPriceDetails(!showPriceDetails)}
              // style={{ cursor: "pointer" }}
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModalF"
            >
              More Details
            </h6>
          </div>
          {/* {showPriceDetails && ( */}
          <div className="adderSummary">
            <div className="flightBookingDetailsTaxesAndTotal">
              <div className="flightBookingDetailsOverall">
                <h6>{`Adult(s) x ${flightData?.pax.AD}`}</h6>
                <h6>{`${flightData?.fare_currency} ${
                  (getCurrentFare("adult")?.total * flightData?.pax.AD).toFixed(
                    2
                  ) || `${flightData?.fare_currency}${" "}0.00`
                }`}</h6>
              </div>
              {flightData?.pax.CD > 0 && (
                <div className="flightBookingDetailsOverall">
                  <h6>{`Child(s) x ${flightData.pax.CD}`}</h6>
                  <h6>{`${flightData?.fare_currency} ${
                    (
                      getCurrentFare("child")?.total * flightData.pax.CD
                    ).toFixed(2) || `${flightData?.fare_currency}${" "}0.00`
                  }`}</h6>
                </div>
              )}
              {flightData?.pax.IN > 0 && (
                <div className="flightBookingDetailsOverall">
                  <h6>{`Infant(s) x ${flightData.pax.IN}`}</h6>
                  <h6>{`${flightData?.fare_currency} ${
                    (
                      getCurrentFare("infant")?.total * flightData.pax.IN
                    ).toFixed(2) || `${flightData?.fare_currency}${" "}0.00`
                  }`}</h6>
                </div>
              )}
              <div className="flightBookingDetailsOverall2">
                <h6>Total Amount</h6>
                <h6 className="flightBookingDetailsOverall2Total">
                  {`${flightData?.fare_currency} ${calculateSubtotal().toFixed(
                    2
                  )}`}
                </h6>
              </div>
              <div className="flightBookingDetailsOverall2">
                <h6>Tax</h6>
                <h6 className="flightBookingDetailsOverall2Total">
                  {`${flightData?.fare_currency} ${calculateTotalTax().toFixed(
                    2
                  )}`}
                </h6>
              </div>
              <div className="flightBookingDetailsOverall1">
                <h6>Total (incl. VAT)</h6>
                <h6 className="flightBookingDetailsOverallTotal1">
                  {`${flightData?.fare_currency} ${currentTotalFare?.toFixed(
                    2
                  )}`}
                </h6>
              </div>
            </div>
            <div className="flightBookingDetailsBorder"></div>
            <div className="secureYourPayment mb-2">
              <h5>Secure payment with</h5>
              <div className="secureYourPaymentImages">
                <img src={GLOBAl.secureVisa} alt="secureVisa" />
                <img src={GLOBAl.secureMaster} alt="secureMaster" />
                <img src={GLOBAl.secureAmerican} alt="secureAmerican" />
              </div>
            </div>
            {/* <div className="flightBookingDetailsBorder"></div> */}
          </div>
          {/* )} */}
          {/* <div className="flightBookingDetailsUpgradePlan">
            <h2>Upgrade your plan</h2>
            <p>
              Step up to Business Class: Elevate your plan for a premium
              experience at a slightly higher cost
            </p>
            <h5>Price</h5>
            <h3>USD 1785.00</h3>
            <h6>+USD 20 taxes and fees In property currency: USD 129</h6>
            <button>Upgrade Your Plan</button>
          </div> */}
          {/* <div className="flightBookingDetailsUpgradePlan">
            <h2>Choose Seats & Add-ons</h2>
            <p>
              You can choose your seats,extra luggage,travel insurance,airport
              lounges access and more.
            </p>
            <button>Choose Add-ons</button>
          </div> */}
        </div>
      </div>
      <div
        className="modal fade"
        id="exampleModalF"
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
              <div className="flightDetailModalTitle">
                {flightData?.segments ? (
                  <div className="flightDetailModalTitleRight">
                    <h6>One Way</h6>
                    <h5>
                      {getCityName(flightData.segments[0].origin)} to{" "}
                      {getCityName(
                        flightData.segments[flightData.segments.length - 1]
                          .destination
                      )}
                    </h5>
                    <p>
                      {new Date(flightData.segments[0].departure_date)
                        .toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                        .replace(/^(\w+)\s/, "$1, ")}
                    </p>
                  </div>
                ) : (
                  <div className="flightDetailModalTitleRight">
                    <h6>
                      {flightData?.legs.length === 2
                        ? "Round Trip"
                        : "Multi City"}
                    </h6>
                    {flightData &&
                      flightData.legs &&
                      flightData.legs.length > 0 && (
                        <>
                          <h5>
                            {getCityName(flightData.legs[0][0].origin)} to{" "}
                            {getCityName(
                              flightData.legs[flightData.legs.length - 1][
                                flightData.legs[flightData.legs.length - 1]
                                  .length - 1
                              ].destination
                            )}
                          </h5>
                          <p>
                            {new Date(
                              flightData.legs[0][0].departure_date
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
                )}
              </div>
              <div className="flightDetailFormBorder"></div>
              <div className="flightDetailsTabsContent">
                <div className="baggageFlightFairBreakdownMain">
                  <div className="baggageFlightFairBreakdownTotal">
                    <div className="totalFairAmountBreakdown">
                      <h2>Total Amount</h2>
                      <p>Includes taxes and charges</p>
                    </div>
                    <div className="totalFairAmountBreakdownPrice">
                      {flightData?.fare_currency}{" "}
                      {currencyFormatter.format(
                        formatAmount(flightData?.total_fare)
                      )}
                    </div>
                  </div>
                  <div className="baggageFlightFairBreakdownTotalBorder"></div>
                  <div className="BreakdownFlightFairMain">
                    <div className="BreakDownSaparteEnitities">
                      <div>
                        {/* Adult Section */}
                        <div className="entitiesSeparteBreakdown">
                          <h6>Adult Ticket: ({AD})</h6>
                          <h6>
                            {flightData?.fare_currency}{" "}
                            {currencyFormatter.format(adultTotal)}
                          </h6>
                        </div>
                        <div className="entitiesSeparteBreakdown">
                          <p>Flight Fare</p>
                          <p>
                            {adultFare} x {AD} ={" "}
                            <span>
                              {flightData?.fare_currency}{" "}
                              {currencyFormatter.format(adultFare * AD)}
                            </span>
                          </p>
                        </div>
                        <div className="entitiesSeparteBreakdown">
                          <p>Taxes and Fees</p>
                          <p>
                            {adultTax} x {AD} ={" "}
                            <span>
                              {flightData?.fare_currency}{" "}
                              {currencyFormatter.format(adultTax * AD)}
                            </span>
                          </p>
                        </div>
                        {/* <div className="entitiesSeparteBreakdown">
                          <p>Platform Service Fee</p>
                          <p>
                            0 = <span>{flightData?.fare_currency} 0</span>
                          </p>
                        </div> */}
                        <div className="baggageFlightFairBreakdownTotalBorder"></div>

                        {/* Child Section - Only show if there are children */}
                        {CD > 0 && (
                          <>
                            <div className="entitiesSeparteBreakdown">
                              <h6>Child Ticket: ({CD})</h6>
                              <h6>
                                {flightData?.fare_currency}{" "}
                                {currencyFormatter.format(childTotal)}
                              </h6>
                            </div>
                            <div className="entitiesSeparteBreakdown">
                              <p>Flight Fare</p>
                              <p>
                                {childFare} x {CD} ={" "}
                                <span>
                                  {flightData?.fare_currency}{" "}
                                  {currencyFormatter.format(childFare * CD)}
                                </span>
                              </p>
                            </div>
                            <div className="entitiesSeparteBreakdown">
                              <p>Taxes and Fees</p>
                              <p>
                                {childTax} x {CD} ={" "}
                                <span>
                                  {flightData?.fare_currency}{" "}
                                  {currencyFormatter.format(childTax * CD)}
                                </span>
                              </p>
                            </div>
                            {/* <div className="entitiesSeparteBreakdown">
                              <p>Platform Service Fee</p>
                              <p>
                                0 = <span>{flightData?.fare_currency} 0</span>
                              </p>
                            </div> */}
                            <div className="baggageFlightFairBreakdownTotalBorder"></div>
                          </>
                        )}

                        {/* Infant Section - Only show if there are infants */}
                        {IN > 0 && (
                          <>
                            <div className="entitiesSeparteBreakdown">
                              <h6>Infant Ticket: ({IN})</h6>
                              <h6>
                                {flightData?.fare_currency}{" "}
                                {currencyFormatter.format(infantTotal)}
                              </h6>
                            </div>
                            <div className="entitiesSeparteBreakdown">
                              <p>Flight Fare</p>
                              <p>
                                {infantFare} x {IN} ={" "}
                                <span>
                                  {flightData?.fare_currency}{" "}
                                  {currencyFormatter.format(infantFare * IN)}
                                </span>
                              </p>
                            </div>
                            <div className="entitiesSeparteBreakdown">
                              <p>Taxes and Fees</p>
                              <p>
                                {infantTax} x {IN} ={" "}
                                <span>
                                  {flightData?.fare_currency}{" "}
                                  {currencyFormatter.format(infantTax * IN)}
                                </span>
                              </p>
                            </div>
                            {/* <div className="entitiesSeparteBreakdown">
                              <p>Platform Service Fee</p>
                              <p>
                                0 = <span>{flightData?.fare_currency} 0</span>
                              </p>
                            </div> */}
                            <div className="baggageFlightFairBreakdownTotalBorder"></div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="baggageFlightFairRulesMain">
                  {fareRules && fareRules.length > 0 ? (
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
                                <p>{rule.ruleText}</p>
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
                        (Array.isArray(ruleGroup) ? ruleGroup : [ruleGroup])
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
                                  onClick={() => toggleRule(adjustedIndex)}
                                >
                                  <h2>{rule.category}</h2>
                                  <span className="rule-toggle-icon">
                                    {expandedRuleIndex === adjustedIndex ? (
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
                                        For detailed fare rules, please contact
                                        our support team at support@escapra.com
                                      </p>
                                    ) : (
                                      <p>{rule.ruleText}</p>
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingSummaryLeftMenu;
