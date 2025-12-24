/* eslint-disable react/prop-types */
const HotelBreakDownPopup = ({ selectedHotel }) => {
  // console.log("Selected Hotel:", selectedHotel);
  return (
    <>
      <div
        className="modal fade"
        id="hotelBreakdown"
        tabIndex={-1}
        aria-labelledby="hotelBreakdown"
        aria-hidden="true"
      >
        <div className="modal-dialog hotelDetailModalDialoger hotelDetailModalContentBreakDownDialoger">
          <div className="modal-content hotelDetailModalContent hotelDetailModalContentBreakDown">
            <div className="modal-header hotelDetailModalHeader">
              <div className="hotelInfoModal">
                <h3>Price Breakdown</h3>
              </div>

              <i
                className="fa-solid fa-xmark close-btn"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body breakDownBorderBody">
              <div className="breakDownBorder">
                {selectedHotel?.fare?.components.map((component, index) => (
                  <div className="listingBreakdownMain" key={index}>
                    <div className="listingTaxsName">
                      {component.name}{" "}
                      {component.included ? "(included)" : "(Pay at Hotel)"}
                    </div>
                    <div className="listingTaxsPrice">
                      {component.currency} {component.amount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="listingHotelTotalFare">
                <h6>Total</h6>
                <h5>
                  {selectedHotel?.currency} {selectedHotel?.price.toFixed(2)}
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelBreakDownPopup;
