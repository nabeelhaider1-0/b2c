/* eslint-disable react/prop-types */

import { useNavigate } from "react-router-dom";

const HotelBookingLeftSummary = ({ selectedHotelData }) => {
  const navigate = useNavigate();

  return (
    <>
      <div
        className="hotelBookingDetailsSectionLeft"
        id="hotelSummaryLeftMobile"
      >
        <div className="hotelBookingDetailsPriceSummaryCard">
          <div className="hotelBookingDetailsHeading">
            <h5>Price Summary</h5>
          </div>
          <div className="hotelBookingDetailsBorder"></div>
          <div className="hotelPriceBookingSummaryDetail">
            <h6>Price</h6>
            <div className="pricerHotelrSummary">
              <h1>
                {selectedHotelData?.hotelinfo?.searchedRoomDetails?.currency}{" "}
                {selectedHotelData?.hotelinfo?.searchedRoomDetails?.price}
              </h1>
              <div
                className="changeHotelSelectionButton"
                data-bs-toggle="modal"
                data-bs-target="#exampleModaler"
              >
                View Policy
              </div>
            </div>
            <h5>
              From{" "}
              {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
                ?.ratePolicy?.checkinTime || "3:00 PM"}
            </h5>
            {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.fare?.components?.some(
              (component) => component.type === "tax"
            ) && (
              <h3>
                Includes taxes and fees:{" "}
                {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.fare?.components
                  ?.filter((component) => component.type === "tax")
                  .reduce((total, tax) => total + tax.amount, 0)}{" "}
                {selectedHotelData?.currency}
              </h3>
            )}
          </div>
          <div className="hotelPriceBookingSummaryDetailBorder"></div>
          <div className="hotelPriceBookingSummaryDetailBreakdown">
            <div className="hotelPriceInfoAndSelection">
              <p>Price Information</p>
              <div
                className="changeHotelSelectionButton"
                onClick={() => navigate(-2)}
              >
                Change Selection
              </div>
            </div>
            {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.fare
              ?.components && (
              <>
                <div className="hotelExcludesFeeSection">
                  {/* <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.1755 4.22225C14.1766 2.99445 11.6731 2 8.58832 2C5.50357 2 3.00224 2.99557 3 4.22225M3 4.22225C3 5.45004 5.50133 6.44449 8.58832 6.44449C11.6753 6.44449 14.1766 5.45004 14.1766 4.22225L14.1766 12.8445M3 4.22225V17.5556C3.00112 18.7834 5.50245 19.7779 8.58832 19.7779C10.0849 19.7779 11.4361 19.5412 12.4387 19.1601M3.00112 8.66672C3.00112 9.89451 5.50245 10.889 8.58944 10.889C11.6764 10.889 14.1778 9.89451 14.1778 8.66672M12.5057 14.6946C11.4976 15.0891 10.115 15.3335 8.58832 15.3335C5.50245 15.3335 3.00112 14.3391 3.00112 13.1113M20.5272 13.4646C22.4909 15.4169 22.4909 18.5836 20.5272 20.5358C18.5635 22.4881 15.3781 22.4881 13.4144 20.5358C11.4507 18.5836 11.4507 15.4169 13.4144 13.4646C15.3781 11.5124 18.5635 11.5124 20.5272 13.4646Z"
                       stroke: "var(--primary-color)",
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg> */}
                  <h4>
                    {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.fare?.components
                      ?.filter((component) => component.type === "tax")
                      .map((tax) => (
                        <span key={tax.name}>
                          {tax.included ? "Includes" : "Excludes"}{" "}
                          {tax.currency} {tax.amount} {tax.name}
                        </span>
                      ))}
                  </h4>
                </div>
                {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules?.fare?.components
                  ?.filter((component) => {
                    // Filter out supplier price and total, validate component structure
                    return (
                      component?.name?.toLowerCase() !== "supplierprice" &&
                      //  component?.name?.toLowerCase() !== 'total' &&
                      component?.amount != null &&
                      component?.currency
                    );
                  })
                  .sort((a, b) => {
                    // Sort included charges first, then non-included charges
                    if (a.included === b.included) return 0;
                    return a.included ? -1 : 1;
                  })
                  .map((component) => (
                    <div className="hotelSummaryTax" key={component.name}>
                      <p>
                        {component.name}{" "}
                        <strong>
                          {component.included ? "(Included)" : "(Pay at Hotel)"}
                        </strong>
                      </p>
                      <p>
                        {component.currency}{" "}
                        {Number(component.amount).toFixed(2)}
                      </p>
                    </div>
                  ))}
              </>
            )}
          </div>
          <div className="hotelPriceBookingSummaryDetailBorder"></div>
          <div className="roomRateComments">
            {
              selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules
                ?.ratePolicy?.paxComments
            }
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelBookingLeftSummary;
