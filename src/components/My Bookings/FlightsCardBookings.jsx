import { FLIGHTS } from "../../config/constants";

const FlightsCardBookings = () => {
  return (
    <div className="flightsListingFilterResults1">
      <div className="myBookingFlightsResultsCard">
        <div className="myBookingFlightsResultsType">
          <div className="myBookingFlightsResultsIdTypeClassDate">
            PNR #12345678
          </div>
          <div className="myBookingFlightsResultsIdTypeClassDate">
            Economy Class
          </div>
          <div className="myBookingFlightsResultsIdTypeClassDate">One-way</div>
          <div className="myBookingFlightsResultsIdTypeClassDate">
            <p>Apr 4, 2024 - 14:44</p>
          </div>
        </div>
        <div className="myBookingFlightsResultsCardTopBorder1"></div>
        <div className="myBookingFlightsResultsCardTop">
          <div className="myBookingFlightsResultsCardIMG">
            <img src={FLIGHTS.EmiratesLogo} alt="Emiratess" />
          </div>
          <div className="myBookingFlightsResultsCardDestination">
            <div className="myBookingTimeDateLocationArrival">
              <h5>06:10 PM</h5>
              <p>18th May</p>
              <h5>KHI</h5>
            </div>
            <div className="destinationFlightPointsDistance">
              <img
                src={FLIGHTS.destinationFlightPoints}
                alt="destinationFlightPoints"
              />
              <div className="distanceTimeAndFlightType">
                <h5>2h 10m</h5>
                <div className="myBookingDistanceTimeAndFlightTypeBorder"></div>
                <h6>Direct Flight</h6>
              </div>
              <img
                src={FLIGHTS.destinationFlightPoints}
                alt="destinationFlightPoints"
              />
            </div>
            <div className="myBookingTimeDateLocationDestination">
              <h5>08:12 PM</h5>
              <p>18th May</p>
              <h5>DXB</h5>
            </div>
          </div>
        </div>
        <div className="myBookingFlightsResultsCardTopBorder"></div>
        <div className="myBookingFlightsResultsCardBottom">
          <div className="myBookingFlightsResultsCardIncluded">
            <div className="flightsListingBaggageInculded">
              <h2>Karachi to Dubai</h2>
            </div>
            <div className="flightsListingBookTicketDiv">
              <h1>USD 334</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="myBookingFlightsResultsCard">
        <div className="myBookingFlightsResultsType">
          <div className="myBookingFlightsResultsIdTypeClassDate">
            PNR #12345678
          </div>
          <div className="myBookingFlightsResultsIdTypeClassDate">
            Economy Class
          </div>
          <div className="myBookingFlightsResultsIdTypeClassDate">One-way</div>
          <div className="myBookingFlightsResultsIdTypeClassDate">
            <p>Apr 4, 2024 - 14:44</p>
          </div>
        </div>
        <div className="myBookingFlightsResultsCardTopBorder1"></div>
        <div className="myBookingFlightsResultsCardTop">
          <div className="myBookingFlightsResultsCardIMG">
            <img src={FLIGHTS.EmiratesLogo} alt="Emiratess" />
          </div>
          <div className="myBookingFlightsResultsCardDestination">
            <div className="myBookingTimeDateLocationArrival">
              <h5>06:10 PM</h5>
              <p>18th May</p>
              <h5>KHI</h5>
            </div>
            <div className="destinationFlightPointsDistance">
              <img
                src={FLIGHTS.destinationFlightPoints}
                alt="destinationFlightPoints"
              />
              <div className="distanceTimeAndFlightType">
                <h5>2h 10m</h5>
                <div className="myBookingDistanceTimeAndFlightTypeBorder"></div>
                <h6>Direct Flight</h6>
              </div>
              <img
                src={FLIGHTS.destinationFlightPoints}
                alt="destinationFlightPoints"
              />
            </div>
            <div className="myBookingTimeDateLocationDestination">
              <h5>08:12 PM</h5>
              <p>18th May</p>
              <h5>DXB</h5>
            </div>
          </div>
        </div>
        <div className="myBookingFlightsResultsCardTopBorder"></div>
        <div className="myBookingFlightsResultsCardBottom">
          <div className="myBookingFlightsResultsCardIncluded">
            <div className="flightsListingBaggageInculded">
              <h2>Karachi to Dubai</h2>
            </div>
            <div className="flightsListingBookTicketDiv">
              <h1>USD 334</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightsCardBookings;
