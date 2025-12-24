/* eslint-disable react/prop-types */
import React from "react";
import { Link } from "react-router-dom";

const DownloadPdfContent = ({
  bookingResponse,
  id,
  bookingDateAndTime,
  isRoundTripOrMultiCity,
  flightData,
  baggageDetails,
  flightsLogosUrl,
  formatTime,
  mealDetails,
  handleDownloadPDF,
  buttonDivRef,
}) => {
  console.log("Booking Response is", bookingResponse);

  return (
    <>
      <div pageRef className="flightBookingPassengersDetailsCardNew">
        <div className="headingNewpageMain">
          <div className="flightBookingDetailsHeadingNew">
            <h5>ID# {id}</h5>{" "}
          </div>
          <div className="flightBookingDetailsHeadingRight">
            <h6>
              <strong>PNR:</strong>{" "}
              {bookingResponse?.pnr && typeof bookingResponse?.pnr === "object"
                ? bookingResponse?.pnr?.universalInfoLocator
                : bookingResponse?.pnr}
              <span>
                <strong> | Booking Date:</strong>{" "}
                {bookingDateAndTime?.date &&
                  new Date(bookingDateAndTime.date).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                <strong> | Booking Time: </strong>{" "}
                {bookingDateAndTime?.time &&
                  bookingDateAndTime.time.substring(0, 5)}
              </span>
            </h6>
          </div>
        </div>
        <div className="passenger-details-table">
          <h2>Passenger Details</h2>
          <table>
            <thead>
              <tr>
                <th>Names</th>
                <th>Seat Selection</th>
              </tr>
            </thead>
            <tbody>
              {bookingResponse?.paxdetails?.passengersInfo?.map(
                (passenger, passengerIndex) => (
                  <tr key={passengerIndex}>
                    <td>
                      <p className="passengerNameTd">
                        {passenger.PassengerTitle}{" "}
                        {passenger.PassengerFirstName}{" "}
                        {passenger.PassengerLastName}
                      </p>
                      {passengerIndex === 0 && (
                        <>
                          <p>
                            {
                              bookingResponse?.paxdetails?.contactInfo
                                ?.countryCode
                            }
                            {/* {bookingResponse?.paxdetails.AreaCode} */}
                            {
                              bookingResponse?.paxdetails?.contactInfo
                                ?.phoneNumber
                            }
                          </p>
                          <p>
                            {bookingResponse?.paxdetails?.contactInfo?.email}
                          </p>
                        </>
                      )}
                    </td>
                    <td>
                      {isRoundTripOrMultiCity
                        ? flightData?.legs.map((leg, legIndex) => (
                            <React.Fragment key={legIndex}>
                              <div>
                                <p>
                                  <strong>
                                    {leg[0].origin} -{" "}
                                    {leg[leg.length - 1].destination}
                                  </strong>
                                </p>
                                <p>
                                  <strong>Seat:</strong> Not assigned
                                </p>
                                <p>
                                  {leg[0].baggage_info.checkin_baggage.length >
                                  0
                                    ? leg[0].baggage_info.checkin_baggage.map(
                                        (baggage, index) => (
                                          <span key={index}>
                                            <strong>
                                              Checkin Baggage Type:
                                            </strong>{" "}
                                            ({baggage.type}) Value:{" "}
                                            {baggage.value}
                                            {index <
                                            leg[0].baggage_info.checkin_baggage
                                              .length -
                                              1
                                              ? ", "
                                              : ""}
                                          </span>
                                        )
                                      )
                                    : "No Checkin Baggage"}
                                </p>
                                <p>
                                  {leg[0].baggage_info.cabin_baggage.length > 0
                                    ? leg[0].baggage_info.cabin_baggage.map(
                                        (baggage, index) => (
                                          <span key={index}>
                                            <strong>Cabin Baggage Type:</strong>{" "}
                                            ({baggage.type})
                                            <strong>Value:</strong>{" "}
                                            {baggage.value}
                                            {index <
                                            leg[0].baggage_info.cabin_baggage
                                              .length -
                                              1
                                              ? ", "
                                              : ""}
                                          </span>
                                        )
                                      )
                                    : "No Cabin Baggage"}
                                </p>
                                <p>
                                  <strong>Extra Baggage:</strong>{" "}
                                  {Array.isArray(baggageDetails) &&
                                  baggageDetails[passengerIndex]
                                    ? baggageDetails[passengerIndex]
                                        .filter((baggage) => {
                                          return (
                                            baggage.behavior ===
                                            (legIndex === 0
                                              ? "PER_PAX_OUTBOUND" // For outbound leg
                                              : "PER_PAX_INBOUND") // For inbound leg
                                          );
                                        })
                                        .map((baggage, index) => (
                                          <span key={index}>
                                            {index > 0 && " | "}
                                            {baggage.description}
                                          </span>
                                        )) || "No baggage info"
                                    : "No Extra baggage info"}
                                </p>
                              </div>
                              {legIndex < flightData.legs.length - 1 && (
                                <div className="passengersTdBorder"></div>
                              )}
                            </React.Fragment>
                          ))
                        : flightData.segments.map((segment, segmentIndex) => (
                            <React.Fragment key={segmentIndex}>
                              <div>
                                <p>
                                  <strong>
                                    {segment.origin} - {segment.destination}
                                  </strong>
                                </p>
                                <p>
                                  <strong>Seat:</strong> Not assigned
                                </p>
                                <p>
                                  {segment.baggage_info.checkin_baggage.length >
                                  0
                                    ? segment.baggage_info.checkin_baggage.map(
                                        (baggage, index) => (
                                          <span key={index}>
                                            <strong>
                                              Checkin Baggage Type:
                                            </strong>{" "}
                                            ({baggage.type}) Value:{" "}
                                            {baggage.value}
                                            {index <
                                            segment.baggage_info.checkin_baggage
                                              .length -
                                              1
                                              ? ", "
                                              : ""}
                                          </span>
                                        )
                                      )
                                    : "No Checkin Baggage"}
                                </p>
                                <p>
                                  {segment.baggage_info.cabin_baggage.length > 0
                                    ? segment.baggage_info.cabin_baggage.map(
                                        (baggage, index) => (
                                          <span key={index}>
                                            <strong>Cabin Baggage Type:</strong>{" "}
                                            ({baggage.type}) Value:{" "}
                                            {baggage.value}
                                            {index <
                                            segment.baggage_info.cabin_baggage
                                              .length -
                                              1
                                              ? ", "
                                              : ""}
                                          </span>
                                        )
                                      )
                                    : "No Cabin Baggage"}
                                </p>
                                <p>
                                  <strong>Extra Baggage:</strong>{" "}
                                  {Array.isArray(baggageDetails) &&
                                  baggageDetails[passengerIndex] // Use passengerIndex here
                                    ? Object.values(
                                        baggageDetails[passengerIndex]
                                      ) // Access baggage details for the current passenger
                                        .filter(
                                          (item) =>
                                            typeof item === "object" &&
                                            item.description
                                        )
                                        .map((baggage, index) => (
                                          <span key={index}>
                                            {index > 0 && " | "}
                                            {baggage.description}
                                          </span>
                                        ))
                                    : "No Extra Baggage Available"}
                                </p>
                              </div>
                              {segmentIndex <
                                flightData.segments.length - 1 && (
                                <div className="passengersTdBorder"></div>
                              )}
                            </React.Fragment>
                          ))}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
        <div className="flight-details">
          <h2>Flight Details</h2>
          <table className="flight-info-table">
            <thead>
              <tr>
                <th>Airline</th>
                <th>Flight information</th>
                <th>Flight Number</th>
                <th>Cabin</th>
              </tr>
            </thead>
            <tbody>
              {isRoundTripOrMultiCity
                ? flightData.legs.map((leg, legIndex) => (
                    <tr key={legIndex}>
                      <td>
                        <img
                          src={`${flightsLogosUrl}${leg[0].airline_image}`}
                          alt={leg[0].operated_by}
                          className="airline-logo"
                        />
                      </td>
                      <td>
                        <div className="flight-route">
                          <div className="departure">
                            <p className="city">
                              {leg[0].origin} {leg[0].departure_time}
                            </p>
                            <p className="date">
                              {new Date(
                                leg[0].departure_date
                              ).toLocaleDateString("en-US", {
                                weekday: "short",
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                            {/* <p className="terminal">Terminal 2</p> */}
                          </div>
                          <div className="flight-duration">
                            <span className="arrow">→</span>
                            <p>{leg[leg.length - 1].total_time}</p>
                          </div>
                          <div className="arrival">
                            <p className="city">
                              {leg[leg.length - 1].destination}{" "}
                              {leg[leg.length - 1].arrival_time}
                            </p>
                            <p className="date">
                              {new Date(
                                leg[leg.length - 1].arrival_date
                              ).toLocaleDateString("en-US", {
                                weekday: "short",
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                            {/* <p className="terminal">Terminal 2</p> */}
                          </div>
                        </div>
                      </td>
                      <td>
                        <p className="flight-number">
                          {leg[0].operated_by}-{leg[0].flight_number}
                        </p>
                        <p className="flight-number">
                          ({leg[0].aircraft ? leg[0].aircraft : "NA"})
                        </p>
                      </td>
                      <td>
                        <p className="flight-number">
                          {flightData.cabin.charAt(0).toUpperCase() +
                            flightData.cabin.slice(1)}
                        </p>
                      </td>
                    </tr>
                  ))
                : flightData?.segments.map((segment, segmentIndex) => (
                    <React.Fragment key={segmentIndex}>
                      <tr>
                        <td className="testingPrint">
                          <img
                            src={`${flightsLogosUrl}${segment.airline_image}`}
                            alt={segment.operated_by}
                            className="airline-logo"
                          />
                        </td>
                        <td>
                          <div className="flight-route">
                            <div className="departure">
                              <p className="city">
                                {segment.origin}{" "}
                                {formatTime(segment.departure_time)}
                              </p>
                              <p className="date">
                                {new Date(
                                  segment.departure_date
                                ).toLocaleDateString("en-US", {
                                  weekday: "short",
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                              {/* <p className="terminal">Terminal 2</p> */}
                            </div>
                            <div className="flight-duration">
                              <span className="arrow">→</span>
                              <p>{segment.total_time}</p>
                            </div>
                            <div className="arrival">
                              <p className="city">
                                {segment.destination}{" "}
                                {formatTime(segment.arrival_time)}
                              </p>
                              <p className="date">
                                {new Date(
                                  segment.arrival_date
                                ).toLocaleDateString("en-US", {
                                  weekday: "short",
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                              {/* <p className="terminal">Terminal 2</p> */}
                            </div>
                          </div>
                        </td>
                        <td>
                          <p className="flight-number">
                            {segment.operated_by}-{segment.flight_number}
                          </p>
                          <p className="flight-number">
                            ({segment.aircraft ? segment.aircraft : "NA"})
                          </p>
                        </td>
                        <td>
                          <p className="flight-number">
                            {flightData.cabin.charAt(0).toUpperCase() +
                              flightData.cabin.slice(1)}
                          </p>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
            </tbody>
          </table>

          <h2>Baggage Details</h2>
          <table className="baggage-details-table">
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Flight Number</th>
                <th>Route</th>
                <th>Baggage Allowed</th>
                <th>Extra Baggage</th>
              </tr>
            </thead>
            <tbody>
              {bookingResponse?.paxdetails?.passengersInfo?.map(
                (passenger, passengerIndex) =>
                  isRoundTripOrMultiCity
                    ? flightData.legs.map((leg, legIndex) => (
                        <tr key={`${passengerIndex}-${legIndex}`}>
                          <td>
                            <p className="flight-number">
                              {passenger.PassengerTitle}{" "}
                              {passenger.PassengerFirstName}{" "}
                              {passenger.PassengerLastName}
                            </p>
                          </td>
                          <td>
                            <p className="flight-number">
                              {leg[0].operated_by}-{leg[0].flight_number}
                            </p>
                          </td>
                          <td>
                            <p className="flight-number">
                              {leg[0].origin}-{leg[leg.length - 1].destination}
                            </p>
                          </td>
                          <td>
                            <p className="flight-number">
                              {leg[0].baggage_info.checkin_baggage.length > 0
                                ? leg[0].baggage_info.checkin_baggage.map(
                                    (baggage, index) => (
                                      <span key={index}>
                                        ({baggage.type} ) Value: {baggage.value}
                                        {index <
                                        leg[0].baggage_info.checkin_baggage
                                          .length -
                                          1
                                          ? ", "
                                          : ""}
                                      </span>
                                    )
                                  )
                                : "No Checkin Baggage"}
                            </p>
                          </td>
                          <td>
                            <p className="flight-number">
                              {" "}
                              {Array.isArray(baggageDetails) &&
                              baggageDetails[passengerIndex]
                                ? baggageDetails[passengerIndex]
                                    .filter((baggage) => {
                                      return (
                                        baggage.behavior ===
                                        (legIndex === 0
                                          ? "PER_PAX_OUTBOUND" // For outbound leg
                                          : "PER_PAX_INBOUND") // For inbound leg
                                      );
                                    })
                                    .map((baggage, index) => (
                                      <span key={index}>
                                        {index > 0 && " | "}
                                        {baggage.description}
                                      </span>
                                    )) || "No baggage info"
                                : "No Extra baggage info"}
                            </p>
                          </td>
                        </tr>
                      ))
                    : flightData.segments.map((segment, segmentIndex) => (
                        <React.Fragment
                          key={`${passengerIndex}-${segmentIndex}`}
                        >
                          <tr>
                            <td>
                              <p className="flight-number">
                                {passenger.PassengerTitle}{" "}
                                {passenger.PassengerFirstName}{" "}
                                {passenger.PassengerLastName}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {segment.operated_by}-{segment.flight_number}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {segment.origin}-{segment.destination}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {segment.baggage_info.checkin_baggage.length > 0
                                  ? segment.baggage_info.checkin_baggage.map(
                                      (baggage, index) => (
                                        <span key={index}>
                                          ({baggage.type} ) Value:{" "}
                                          {baggage.value}
                                          {index <
                                          segment.baggage_info.checkin_baggage
                                            .length -
                                            1
                                            ? ", "
                                            : ""}
                                        </span>
                                      )
                                    )
                                  : "No Checkin Baggage"}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {Array.isArray(baggageDetails) &&
                                baggageDetails[passengerIndex] // Use passengerIndex here
                                  ? Object.values(
                                      baggageDetails[passengerIndex]
                                    ) // Access baggage details for the current passenger
                                      .filter(
                                        (item) =>
                                          typeof item === "object" &&
                                          item.description
                                      )
                                      .map((baggage, index) => (
                                        <span key={index}>
                                          {index > 0 && " | "}
                                          {baggage.description}
                                        </span>
                                      ))
                                  : "No Extra Baggage Available"}
                              </p>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))
              )}
            </tbody>
          </table>
          <div className="addONSDiv" style={{ display: "none" }}>
            <h2>Add Ons</h2>
            <table className="add-ons-table">
              <thead>
                <tr>
                  <th>Passenger</th>
                  <th>Flight Number</th>
                  <th>Route</th>
                  <th>Meal Selection</th>
                  <th>Travel Insurance</th>
                  <th>Tour Guide</th>
                </tr>
              </thead>
              <tbody>
                {bookingResponse?.paxdetails?.passengersInfo.map(
                  (passenger, passengerIndex) =>
                    isRoundTripOrMultiCity
                      ? flightData.legs.map((leg, legIndex) => (
                          <tr key={`${passengerIndex}-${legIndex}`}>
                            <td>
                              <p className="flight-number">
                                {passenger.PassengerTitle}{" "}
                                {passenger.PassengerFirstName}{" "}
                                {passenger.PassengerLastName}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {leg[0].operated_by}-{leg[0].flight_number}
                              </p>
                            </td>
                            <td>
                              <p className="flight-number">
                                {leg[0].origin}-
                                {leg[leg.length - 1].destination}
                              </p>
                            </td>
                            <td className="tdCenterPNR">
                              <p className="flight-number">
                                {Array.isArray(mealDetails) &&
                                mealDetails[passengerIndex]
                                  ? mealDetails[passengerIndex].filter(
                                      (meal) => {
                                        return (
                                          meal.behavior ===
                                          (isRoundTripOrMultiCity
                                            ? passengerIndex === 0
                                              ? "PER_PAX_OUTBOUND" // For outbound leg
                                              : "PER_PAX_INBOUND" // For inbound leg
                                            : "SINGLE_TRIP") // Adjust this based on your logic for single trips
                                        );
                                      }
                                    ).length > 0 // Check if there are any meals after filtering
                                    ? mealDetails[passengerIndex]
                                        .filter((meal) => {
                                          return (
                                            meal.behavior ===
                                            (isRoundTripOrMultiCity
                                              ? passengerIndex === 0
                                                ? "PER_PAX_OUTBOUND"
                                                : "PER_PAX_INBOUND"
                                              : "SINGLE_TRIP")
                                          );
                                        })
                                        .map((meal, index) => (
                                          <span key={index}>
                                            {index > 0 && " | "}
                                            {`${meal.description} (${flightData.fare_currency} ${meal.price})`}
                                          </span>
                                        ))
                                    : "-" // Show "-" if no meals are found
                                  : "-"}
                              </p>
                            </td>
                            <td className="tdCenterPNR">-</td>
                            <td className="tdCenterPNR">-</td>
                          </tr>
                        ))
                      : flightData.segments.map((segment, segmentIndex) => (
                          <React.Fragment
                            key={`${passengerIndex}-${segmentIndex}`}
                          >
                            <tr>
                              <td>
                                <p className="flight-number">
                                  {passenger.PassengerTitle}{" "}
                                  {passenger.PassengerFirstName}{" "}
                                  {passenger.PassengerLastName}
                                </p>
                              </td>
                              <td>
                                <p className="flight-number">
                                  {segment.operated_by}-{segment.flight_number}
                                </p>
                              </td>
                              <td>
                                <p className="flight-number">
                                  {segment.origin}-{segment.destination}
                                </p>
                              </td>
                              <td className="tdCenterPNR">
                                <p className="flight-number">
                                  {Array.isArray(mealDetails) &&
                                  mealDetails[passengerIndex] // Use passengerIndex here
                                    ? Object.values(mealDetails[passengerIndex]) // Access meal details for the current passenger
                                        .filter(
                                          (item) =>
                                            typeof item === "object" &&
                                            item.description &&
                                            item.description !==
                                              "No meal selected"
                                        )
                                        .map((meal, index) => (
                                          <span key={index}>
                                            {index > 0 && " | "}
                                            {meal.description}
                                          </span>
                                        )).length > 0
                                      ? Object.values(
                                          mealDetails[passengerIndex]
                                        ) // Access meal details for the current passenger again
                                          .filter(
                                            (item) =>
                                              typeof item === "object" &&
                                              item.description &&
                                              item.description !==
                                                "No meal selected"
                                          )
                                          .map((meal, index) => (
                                            <span key={index}>
                                              {index > 0 && " | "}
                                              {meal.description}
                                            </span>
                                          ))
                                      : "-"
                                    : "-"}
                                </p>
                              </td>
                              <td className="tdCenterPNR">-</td>
                              <td className="tdCenterPNR">-</td>
                            </tr>
                          </React.Fragment>
                        ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flightPaymentDetailsSectionRight">
            <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1 paymentFareDetailsPNR">
              {/* <div className="flightBookingPaymentTotalPrice">
                        <h3>
                          <span>
                            {" "}
                            {`${flightData.fare_currency} ${(
                              currentTotalFare +
                              // Calculate baggage total
                              (Array.isArray(baggageDetails) &&
                              baggageDetails.length > 0
                                ? baggageDetails.reduce(
                                    (total, baggageArray) => {
                                      // Handle nested array structure
                                      if (
                                        Array.isArray(baggageArray) &&
                                        baggageArray.length > 0
                                      ) {
                                        return (
                                          total +
                                          baggageArray.reduce(
                                            (subTotal, baggage) =>
                                              subTotal +
                                              parseFloat(baggage.price || 0),
                                            0
                                          )
                                        );
                                      }
                                      // Handle direct object with price
                                      if (baggageArray.price) {
                                        return (
                                          total + parseFloat(baggageArray.price)
                                        );
                                      }
                                      return total;
                                    },
                                    0
                                  )
                                : 0) +
                              // Calculate meal total
                              (Array.isArray(mealDetails) &&
                              mealDetails.length > 0
                                ? mealDetails.reduce((total, mealArray) => {
                                    // Handle nested array structure
                                    if (
                                      Array.isArray(mealArray) &&
                                      mealArray.length > 0
                                    ) {
                                      return (
                                        total +
                                        mealArray.reduce(
                                          (subTotal, meal) =>
                                            subTotal +
                                            parseFloat(meal.price || 0),
                                          0
                                        )
                                      );
                                    }
                                    // Handle direct object with price
                                    if (mealArray.price) {
                                      return (
                                        total + parseFloat(mealArray.price)
                                      );
                                    }
                                    return total;
                                  }, 0)
                                : 0)
                            ).toFixed(2)}`}
                          </span>
                        </h3>
                      </div> */}
              <div className="fareDetailsSection" style={{ display: "none" }}>
                <div className="fareDetailsSectionHeading">
                  <h5>Fare Details</h5>
                  <h5>Amount (USD)</h5>
                </div>
                <div className="fareBreakdown">
                  <div className="fareRow">
                    <span>Total Basic Fare:</span>
                    <span>
                      {" "}
                      {`${
                        flightData?.fare_currency
                      } ${flightData?.total_fare.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="fareRow">
                    <span>Other Charges:</span>
                    <span>USD 0</span>
                  </div>
                  <div className="fareRow">
                    <span>Discount:</span>
                    <span>USD 0</span>
                  </div>
                  <div className="fareRow">
                    <span>Insurance Fee:</span>
                    <span>USD 0</span>
                  </div>
                  <div className="fareRow">
                    <span>Meal Amount:</span>
                    <span>
                      {Array.isArray(mealDetails) && mealDetails.length > 0
                        ? `USD ${mealDetails
                            .reduce((total, mealArray) => {
                              // Handle the nested array/object structure
                              if (typeof mealArray === "object") {
                                // If it's an array, process each meal item
                                if (Array.isArray(mealArray)) {
                                  return (
                                    total +
                                    mealArray.reduce(
                                      (subTotal, meal) =>
                                        subTotal + parseFloat(meal.price || 0),
                                      0
                                    )
                                  );
                                }
                                // If it's an object with price property
                                return total + parseFloat(mealArray.price || 0);
                              }
                              return total;
                            }, 0)
                            .toFixed(2)}`
                        : "USD 0"}
                    </span>
                  </div>
                  <div className="fareRow">
                    <span>Bagg. Amount:</span>
                    <span>
                      {Array.isArray(baggageDetails) &&
                      baggageDetails.length > 0
                        ? `USD ${baggageDetails
                            .reduce((total, baggageArray) => {
                              // Handle the nested array structure
                              if (
                                Array.isArray(baggageArray) &&
                                baggageArray.length > 0
                              ) {
                                return (
                                  total +
                                  baggageArray.reduce(
                                    (subTotal, baggage) =>
                                      subTotal + parseFloat(baggage.price || 0),
                                    0
                                  )
                                );
                              }
                              return total;
                            }, 0)
                            .toFixed(2)}`
                        : "USD 0"}
                    </span>
                  </div>
                  <div className="fareRow">
                    <span>Seat. Amount:</span>
                    <span>USD 0</span>
                  </div>
                  <div className="fareRow">
                    <span>Reschedule Charges</span>
                    <span>USD 0</span>
                  </div>
                  <div className="fareRow">
                    <span>Cancellation Charges</span>
                    <span>USD 0</span>
                  </div>
                </div>
              </div>
              <div className="flightBookingDetailsBorder"></div>
              <div className="fareDetailsSection page-break-before keep-together">
                <div className="fareDetailsSectionHeading">
                  <h5>Fare Details</h5>
                  <h5>Amount ({flightData?.fare_currency})</h5>
                </div>
                <div className="fareBreakdown">
                  {flightData?.fare?.map((fareType, index) => {
                    const passengerType = Object.keys(fareType)[0]; // adult, child, or infant
                    const fareDetails = fareType[passengerType];
                    const count =
                      flightData?.pax[
                        passengerType === "adult"
                          ? "AD"
                          : passengerType === "child"
                          ? "CD"
                          : "IN"
                      ];

                    // Only render if there are passengers of this type
                    return count > 0 ? (
                      <React.Fragment key={index}>
                        <div className="fareRow">
                          <div className="fareRowHeading">
                            <h6>
                              <strong>
                                {passengerType.charAt(0).toUpperCase() +
                                  passengerType.slice(1)}{" "}
                                Total Fare: ({count})
                              </strong>
                            </h6>
                            <h6>Base Fare</h6>
                            <h6>Taxes and Fees</h6>
                          </div>
                          <div className="fareRowHeadingRight">
                            <h6>
                              <strong>
                                {flightData.fare_currency}{" "}
                                {(
                                  (fareDetails.total + fareDetails.tax) *
                                  count
                                ).toFixed(2)}
                              </strong>
                            </h6>
                            <h6>
                              {fareDetails.total.toFixed(2)}x{count} ={" "}
                              <strong>
                                {flightData.fare_currency}{" "}
                                {(fareDetails.total * count).toFixed(2)}
                              </strong>
                            </h6>
                            <h6>
                              {fareDetails.tax.toFixed(2)}x{count} ={" "}
                              <strong>
                                {flightData.fare_currency}{" "}
                                {(fareDetails.tax * count).toFixed(2)}
                              </strong>
                            </h6>
                          </div>
                        </div>
                        {index < flightData.fare.length - 1 && count > 0 && (
                          <div className="flightBookingDetailsBorder"></div>
                        )}
                      </React.Fragment>
                    ) : null;
                  })}
                </div>
              </div>
              <div className="fareDetailsSection">
                <div className="fareDetailsSectionHeading">
                  <h5>Payment Details</h5>
                </div>
                <div className="fareBreakdown">
                  <div className="fareRow">
                    <div className="fareRowHeading">
                      {/* <h6>Transaction No</h6> */}
                      <h6>Mode of Payment</h6>
                      <h6>Card Number</h6>
                      <h6>Status</h6>
                    </div>
                    <div className="fareRowHeadingRight">
                      <h6>
                        {bookingResponse?.transactions?.[0]?.paymentMethod
                          ?.cardBrand
                          ? bookingResponse.transactions[0].paymentMethod.cardBrand
                              .charAt(0)
                              .toUpperCase() +
                            bookingResponse.transactions[0].paymentMethod.cardBrand.slice(
                              1
                            )
                          : ""}
                      </h6>
                      <h6>
                        {"**** ******** " +
                          bookingResponse?.transactions?.[0]?.paymentMethod
                            ?.cardLastFour}
                      </h6>
                      <h6 className="statusCreditcard">
                        {bookingResponse?.transactions?.[0]?.state &&
                          bookingResponse.transactions[0].state
                            .charAt(0)
                            .toUpperCase() +
                            bookingResponse.transactions[0].state.slice(1)}
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
              <div className="RulesAndConditionsFare">
                <h4
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModalF"
                >
                  Fare Rules
                </h4>
                <Link to="/privacyPolicy" target="_blank">
                  <h4
                  // type="button"
                  // data-bs-toggle="modal"
                  // data-bs-target="#exampleModal11"
                  >
                    Privacy Policy
                  </h4>
                </Link>
                <Link to="/terms&Conditions" target="_blank">
                  <h4
                  // type="button"
                  // data-bs-toggle="modal"
                  // data-bs-target="#exampleModal1"
                  >
                    Terms & Conditions
                  </h4>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        ref={buttonDivRef}
        className="FlightDetailsEndingDiv FlightDetailsEndingDiver"
      >
        <button onClick={handleDownloadPDF}>Download PDF </button>
      </div>
    </>
  );
};

export default DownloadPdfContent;
