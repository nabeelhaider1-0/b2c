/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { HOTELS } from "../../../config/constants";

const PaymentGatewayCard = ({
  paymentMethod,
  handlePaymentFieldChange,
  // handlePaymentMethodChange,
  invalidFields,
  paymentFields,
}) => {
  return (
    <>
      <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1">
        <div className="flightBookingDetailsHeading">
          <h5>Enter Payment Details</h5>
        </div>
        <div className="flightBookingDetailsBorder"></div>
        {/* <div className="flightBookingPaymentMethod">
          <div
            className={`flightBookingPaymentMethods ${
              paymentMethod === "Debit/Credit" ? "active" : ""
            }`}
            onClick={() => handlePaymentMethodChange("Debit/Credit")}
          >
            <i className="fa-regular fa-credit-card"></i>

            <span>Debit/Credit</span>
          </div>
          <div
            className={`flightBookingPaymentMethods ${
              paymentMethod === "Google Pay" ? "active" : ""
            }`}
            onClick={() => handlePaymentMethodChange("Google Pay")}
          >
            <i className="fa-brands fa-google-pay"></i>
            <span>Google Pay</span>
          </div>

          <div
            className={`flightBookingPaymentMethods ${
              paymentMethod === "Apple Pay" ? "active" : ""
            }`}
            onClick={() => handlePaymentMethodChange("Apple Pay")}
          >
            <i className="fa-brands fa-apple"></i>
            <span className="applePayDivTransaction">Apple Pay</span>
          </div>
        </div> */}

        {paymentMethod === "Debit/Credit" && (
          <div className=" passengerCardDetailsForm">
            <div className="passengerCardDetails">
              <div className="passengerCardFields">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="0000 0000 0000 0000"
                  className={
                    invalidFields["payment-cardNumber"]
                      ? "invalidPassenger1"
                      : ""
                  }
                  value={paymentFields.cardNumber}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,12}$/.test(value)) {
                      handlePaymentFieldChange("cardNumber", value);
                    }
                  }}
                  pattern="\d{12}"
                  inputMode="numeric"
                />
              </div>
              <div className="passengerCardRow">
                <div className="passengerCardFields">
                  <label>Card Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className={
                      invalidFields["payment-cardExpiry"]
                        ? "invalidPassenger1"
                        : ""
                    }
                    value={paymentFields.cardExpiry}
                    onChange={(e) =>
                      handlePaymentFieldChange("cardExpiry", e.target.value)
                    }
                  />
                </div>
                <div className="passengerCardFields">
                  <label>CVC</label>
                  <input
                    type="text"
                    placeholder="000"
                    className={
                      invalidFields["payment-cvc"] ? "invalidPassenger1" : ""
                    }
                    value={paymentFields.cvc}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (/^\d{0,3}$/.test(value)) {
                        handlePaymentFieldChange("cvc", value);
                      }
                    }}
                    pattern="\d{3}"
                    inputMode="numeric"
                  />
                </div>
              </div>
              <div className="passengerCardFields">
                <label>Cardholder's Name</label>
                <input
                  type="text"
                  className={
                    invalidFields["payment-cardholderName"]
                      ? "invalidPassenger1"
                      : ""
                  }
                  value={paymentFields.cardholderName}
                  onChange={(e) =>
                    handlePaymentFieldChange("cardholderName", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="revoltPaymentMain">
              <p>We don’t hold your card details so its fully secure.</p>
              <div className="revoltPaymentSSL">
                <img src={HOTELS.SSLPIC} alt="sslPic" />
                <p>SSL certificate is on on the site </p>
              </div>
              <div className="poweredBy">
                <p>
                  Powered by <span>Revolut</span>
                </p>
              </div>
            </div>
          </div>
        )}
        {paymentMethod === "Google Pay" && (
          <div className=" passengerCardDetailsForm">
            <div className=" passengerCardDetails">
              <div className="passengerCardRow">
                <div className="passengerCardFields">
                  <label>Google User Name</label>
                  <input type="text" placeholder="Enter name" />
                </div>
                <div className="passengerCardFields">
                  <label>Google Number</label>
                  <input type="text" placeholder="Enter number" />
                </div>
              </div>
              <div className="passengerCardRow">
                <div className="passengerCardFields">
                  <label>Google Expiry</label>
                  <input type="text" placeholder="MM/YY" />
                </div>
                <div className="passengerCardFields">
                  <label>Google</label>
                  <input type="text" placeholder="Enter number" />
                </div>
              </div>
            </div>
            <div className="revoltPaymentMain">
              <p>We don’t hold your card details so its fully secure.</p>
              <div className="revoltPaymentSSL">
                <img src={HOTELS.SSLPIC} alt="sslPic" />
                <p>SSL certificate is on on the site </p>
              </div>
              <div className="poweredBy">
                <p>
                  Powered by <span>Revolut</span>
                </p>
              </div>
            </div>
          </div>
        )}
        {paymentMethod === "Apple Pay" && (
          <div className=" passengerCardDetailsForm">
            <div className=" passengerCardDetails">
              <div className="passengerCardRow">
                <div className="passengerCardFields">
                  <label>Apple User Name</label>
                  <input type="text" placeholder="Enter name" />
                </div>
                <div className="passengerCardFields">
                  <label>Apple Number</label>
                  <input type="text" placeholder="Enter number" />
                </div>
              </div>
              <div className="passengerCardRow">
                <div className="passengerCardFields">
                  <label>Apple Expiry</label>
                  <input type="text" placeholder="MM/YY" />
                </div>
                <div className="passengerCardFields">
                  <label>Apple</label>
                  <input type="text" placeholder="Enter number" />
                </div>
              </div>
            </div>
            <div className="revoltPaymentMain">
              <p>We don’t hold your card details so its fully secure.</p>
              <div className="revoltPaymentSSL">
                <img src={HOTELS.SSLPIC} alt="sslPic" />
                <p>SSL certificate is on on the site </p>
              </div>
              <div className="poweredBy">
                <p>
                  Powered by <span>Revolut</span>
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="flightBookingDetailsBorder"></div>
        <div className="FlightDetailsAgreements">
          <div className="flightBookingPassengersCheckBoxes">
            <div className="flightBookingPassengersCheckBoxesRow">
              <div className="flightBookingPassengersCheckCol">
                <input
                  className="flightBookingPassCheckboxes"
                  type="checkbox"
                  defaultValue
                  id="saveLaterCheckbox"
                />
                <label
                  className="flightBookingPassCheckboxesLabel"
                  // htmlFor="saveLaterCheckbox"
                >
                  Save my details for later{" "}
                </label>
              </div>
            </div>
            <div className="flightBookingPassengersCheckBoxesRow">
              <div className="flightBookingPassengersCheckCol">
                <input
                  className="flightBookingPassCheckboxes"
                  type="checkbox"
                  defaultValue
                  id="agreementCheckbox"
                />
                <label
                  className="flightBookingPassCheckboxesLabel"
                  htmlFor="agreementCheckbox"
                >
                  I agree with the{" "}
                  <Link
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal11"
                  >
                    Booking Notes
                  </Link>
                </label>
              </div>
            </div>
            <div className="flightBookingPassengersCheckBoxesRow">
              <div className="flightBookingPassengersCheckCol">
                <input
                  className="flightBookingPassCheckboxes"
                  type="checkbox"
                  defaultValue
                  id="cancelCheckbox"
                />
                <label
                  className="flightBookingPassCheckboxesLabel"
                  htmlFor="cancelCheckbox"
                >
                  I agree with the{" "}
                  <Link
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal1"
                  >
                    Cancellation Terms & Conditions
                  </Link>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentGatewayCard;
