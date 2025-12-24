import "./UmrahStaticBookingLeftSummary.css";
import { FLIGHTS } from "../../../../config/constants";
import { useNavigate } from "react-router-dom";

/* eslint-disable react/prop-types */
const UmrahStaticBookingLeftSummary = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="flightBookingDetailsSectionLeft">
        <div className="flightBookingDetailsSectionContainer">
          <div className="flightBookingDetailsHeading umrahStaticBookingDetailsHeading">
            <h5>Umrah Package</h5>
            <h4 onClick={() => navigate(-2)}>Change Package</h4>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightsBookingSummaryPlaceType">
            <h5>Karachi to Dubai</h5>
            <h6>Return</h6>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightLegSummary">
            <div className="flightSummaryDurationFlightName">
              <div className="flightSummaryDetail">
                <div className="flightSummaryDetailDepartDate">
                  <h5>Departure</h5>
                  <h6>Tue - May 18</h6>
                </div>
              </div>
            </div>
            <div className="flightBookingSummaryFlightPic">
              <img src="/em.png" alt="em" />
            </div>
            <div className="flightsBookingSummaryDestination">
              <div className="flightsBookingSummaryLocationArrival">
                <h5>KHI</h5>
                <p>08:00 AM</p>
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
                  <h5>2h 10m</h5>
                  <div className="flightsBookingSummaryTypeBorder"></div>
                  <h6>Direct Flight</h6>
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
                <h5>DXB</h5>
                <p>12:00 PM</p>
              </div>
            </div>
            <div className="flightSummaryDashedBorder"></div>
          </div>
          <div className="flightLegSummary">
            <div className="flightSummaryDurationFlightName">
              <div className="flightSummaryDetail">
                <div className="flightSummaryDetailDepartDate">
                  <h5>Return</h5>
                  <h6>Tue - May 18</h6>
                </div>
              </div>
            </div>
            <div className="flightBookingSummaryFlightPic">
              <img src="/em.png" alt="em" />
            </div>
            <div className="flightsBookingSummaryDestination">
              <div className="flightsBookingSummaryLocationArrival">
                <h5>KHI</h5>
                <p>08:00 AM</p>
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
                  <h5>2h 10m</h5>
                  <div className="flightsBookingSummaryTypeBorder"></div>
                  <h6>Direct Flight</h6>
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
                <h5>DXB</h5>
                <p>12:00 PM</p>
              </div>
            </div>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="umrahBookingSummaryPlaceTypeMain">
            <div className="flightsBookingSummaryPlaceType">
              <h5>Hotels</h5>
            </div>
            <div className="flightBookingDetailsBorder"></div>
            <div className="umrahStaticPackageHotelNameSummary">
              Hilton Hotel
            </div>
            <div className="hotelCheckInOutMain">
              <div className="hotelCheckInOutDetails umrahStaticCheckInOutDetails">
                <h6>Check In</h6>
                <h3>Wed, Sep 24, 2025</h3>
                <h4>From 2:00 PM</h4>
              </div>
              <div className="hotelCheckInOutDetails umrahStaticCheckInOutDetails">
                <h6>Check Out</h6>
                <h3>Thu, Sep 25, 2025</h3>
                <h4>Until 12:00 PM</h4>
              </div>
            </div>
            <div className="hotelTotalStayLength umrahStaticTotalStayLength">
              <h6>Total length of stay:</h6>
              <h4>1 Night</h4>
            </div>
            <div className="flightBookingDetailsBorder"></div>
            <div className="hotelYourSelectionsBreakdown umrahStaticYourSelectionsBreakdown">
              <div>
                <p>2 x Double or Twin Room with View</p>
                <p>3 x Standard King Room</p>
                <p>5 rooms </p>
              </div>
            </div>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="umrahBookingSummaryPlaceTypeMain">
            <div className="umrahStaticPackageHotelNameSummary">
              Hilton Hotel
            </div>
            <div className="hotelCheckInOutMain">
              <div className="hotelCheckInOutDetails umrahStaticCheckInOutDetails">
                <h6>Check In</h6>
                <h3>Wed, Sep 24, 2025</h3>
                <h4>From 2:00 PM</h4>
              </div>
              <div className="hotelCheckInOutDetails umrahStaticCheckInOutDetails">
                <h6>Check Out</h6>
                <h3>Thu, Sep 25, 2025</h3>
                <h4>Until 12:00 PM</h4>
              </div>
            </div>
            <div className="hotelTotalStayLength umrahStaticTotalStayLength">
              <h6>Total length of stay:</h6>
              <h4>1 Night</h4>
            </div>
            <div className="flightBookingDetailsBorder"></div>
            <div className="hotelYourSelectionsBreakdown umrahStaticYourSelectionsBreakdown">
              <div>
                <p>2 x Double or Twin Room with View</p>
                <p>3 x Standard King Room</p>
                <p>5 rooms </p>
              </div>
            </div>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightsBookingSummaryPlaceType">
            <h5>Transfers</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>

          <div className="umrahStaticTransfersSummaryMain">
            <h5>Electric Sedan</h5>
            <p>Jeddah to Voco Hotel Makkah</p>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightsBookingSummaryPlaceType">
            <h5>Ziaraats</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightsBookingSummaryPlaceType">
            <h5>Jabal al Noor</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>
          <div className="flightsBookingSummaryPlaceType">
            <h5>Price Breakdown</h5>
          </div>
          <div className="flightBookingDetailsBorder"></div>

          <div className="umarhStaticPriceBreakdownLeftSummaryMain">
            <div className="umarhStaticPriceBreakdownLeftSummary">
              <h5>Flights</h5>
              <h6>
                5000x3 = <span>USD 15,000</span>
              </h6>
            </div>
            <div className="umarhStaticPriceBreakdownLeftSummary">
              <h5>Hotel Stay</h5>
              <h6>
                5000x3 = <span>USD 15,000</span>
              </h6>
            </div>
            <div className="umarhStaticPriceBreakdownLeftSummary">
              <h5>Transfers</h5>
              <h6>
                5000x3 = <span>USD 15,000</span>
              </h6>
            </div>
            <div className="umarhStaticPriceBreakdownLeftSummary">
              <h5>Total Amount</h5>
              <h6>
                <span className="umarhStaticPriceBreakdownLeftSummaryTotal">
                  USD 1300.000
                </span>
              </h6>
            </div>
            <div className="umarhStaticPriceBreakdownLeftSummary">
              <h5>Tax</h5>
              <h6>
                <span className="umarhStaticPriceBreakdownLeftSummaryTotal">
                  USD 25.00
                </span>
              </h6>
            </div>
          </div>
          <div className="flightSummaryDashedBorder"></div>
          <div className="umarhStaticPriceBreakdownLeftSummaryFullTotal">
            <h5>Total (incl. VAT)</h5>
            <h6>
              <span className="umarhStaticPriceBreakdownLeftSummaryTotal">
                USD 1325.00
              </span>
            </h6>
          </div>
        </div>
      </div>
    </>
  );
};

export default UmrahStaticBookingLeftSummary;
