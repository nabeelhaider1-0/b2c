/* eslint-disable react/no-unescaped-entities */
import { HOTELS } from "../../../config/constants";

const BookingNotesPopup = () => {
  return (
    <>
      {/* Modal For Booking Notes */}
      <div
        className="modal fade"
        id="exampleModal11"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog flightDetailModalDialog flightDetailModalDialog2">
          <div className="modal-content flightDetailModalContent flightDetailModalContent1">
            <div className="modal-header flightDetailModalHeader flightDetailModalHeader1 flightDetailModalHeaderNotes">
              <i
                className="fa-solid fa-xmark"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body flightDetailModalBody">
              <div className="PassengerDetailModalTitle">
                <div className="FlightPopBookingNotes">
                  <h4>Personalized Preferences For a Seamless Journey!</h4>
                  <h6>Fly in Style</h6>
                </div>
              </div>
              <div className="PasengerDetailFormBorder"></div>
              <div className="flightBookingNotesMainPointsCard">
                <div className="flightBookingNotesCardPoints">
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS1}
                      alt="BookingNotesPoints1"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Window Seat Preferred</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS2}
                      alt="BookingNotesPoints2"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Food Meal included</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                </div>
                <div className="flightBookingNotesCardPoints">
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS3}
                      alt="BookingNotesPoints3"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Wheelchair Assistance Required</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS3}
                      alt="BookingNotesPoints3"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Wheelchair Assistance Required</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                </div>
                <div className="flightBookingNotesCardPoints">
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS4}
                      alt="BookingNotesPoints4"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Pet Travel Arrangements</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                  <div className="flightBookingNotesCardPointsType">
                    <img
                      src={HOTELS.BOOKINGPOINTS4}
                      alt="BookingNotesPoints4"
                    />
                    <div className="flightBookingNotesCardPointsDescription">
                      <p>Pet Travel Arrangements</p>
                      <i className="fa-solid fa-check"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal For Terms And Conditions */}
      <div
        className="modal fade"
        id="exampleModal1"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog flightDetailModalDialog flightDetailModalDialog1">
          <div className="modal-content flightDetailModalContent flightDetailModalContent1">
            <div className="modal-header flightDetailModalHeader">
              <i
                className="fa-solid fa-xmark"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body flightDetailModalBody">
              <div className="PassengerDetailModalTitle">
                Terms & Conditions
              </div>
              <div className="PasengerDetailFormBorder"></div>
              <div className="flightsTermsPopUp">
                <h6>
                  The Tynan Company, LLC dba The Tynan Travel Company seeks to
                  offer the highest level of bespoke travel services for our
                  clients. We understand the unique travel needs of the
                  discerning private client and family office, and therefore
                  partner with the best in global luxury travel.
                </h6>
                <p className="flightsTermsPopUpFirstPara">
                  The Tynan Company, LLC dba Tynan Travel Company, is a Texas
                  Limited Liability (“Tynan Travel” “Tynan” “we” or “us”). In
                  this Agreement/Terms & Conditions references to "you” “client”
                  and "your" include the individual or associated entity listed
                  on this document or the first named person on the booking and
                  all persons on whose behalf a booking is made or any other
                  person to whom a booking is added or transferred. Tynan Travel
                  and you are sometimes referred to herein as a “Party” or
                  together as the “Parties.”
                </p>
                <h3>1. Agreement</h3>
                <p className="flightsTermsPopUpSecondPara">
                  As a client, any bookings you make with us are subject to the
                  following Client Terms and Conditions, our privacy policy and
                  any other written information we provide to you regarding your
                  bookings (this “Agreement”). This Agreement sets out important
                  rights as well as legal obligations you make when booking
                  travel with us. As such we request that you read this
                  agreement carefully. When you make a booking, you and all
                  guests traveling with you are agreeing to the entirety of the
                  terms below. Should you or any of your guests disagree with
                  any of the terms, you should notify us immediately. When you
                  make any booking with us you are representing that you have
                  legal authority for all those for whom the booking is made.
                </p>
                <h3>2.Price and Payment</h3>
                <p className="flightsTermsPopUpSecondPara">
                  Planning travel takes extensive time and resources. Our travel
                  experiences include the peace of mind that comes with using a
                  professional service. For us to perform these services, we may
                  charge a professional planning and design fee or retainer. If
                  this applies to your trip the fee schedule and details will be
                  attached hereto as Exhibit A. Because this planning and design
                  fee or retainer represents our time dedicated to planning your
                  trip, it is non-refundable even if you do not ultimately book
                  travel or if the trip is cancelled for any reason. We will
                  work with you to plan a personalized itinerary that meets your
                  travel needs. After any adjustments to your travel plans, you
                  will receive an itinerary (or similar documentation) which
                  will contain the price quote. Please note that prior to
                  payment, availability and prices may change. This can occur
                  due to fuel surcharges, changes in the exchange rate, supplier
                  increases, or other market conditions. We will notify you of
                  any such changes. Payment is due as indicated.
                </p>
                {/* <div className="continueTermPopButton">
                  <Link>
                    <button>Continue</button>
                  </Link>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingNotesPopup;
