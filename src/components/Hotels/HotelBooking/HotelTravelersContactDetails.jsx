import { useEffect, useState } from "react";

/* eslint-disable react/prop-types */
const BookingContactDetails = ({
  PhoneInput,
  handleContactDetailsChanges,
  formData,
  invalidFields,
  passengersInputsRef,
}) => {
  const [isEmailValid, setIsEmailValid] = useState(true); // State for email validity
  const [isPhoneValid, setIsPhoneValid] = useState(true); // State for phone validity
  // 🔹 Auto-fill email from localStorage if available
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.email) {
          handleContactDetailsChanges("email", parsedUser.email);
        }
      }
    } catch (err) {
      console.error("Error reading user from localStorage", err);
    }
  }, []);

  const validateEmail = (email) => {
    // Simple regex for email validation
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    // Simple validation for phone number (adjust regex as needed)
    const regex = /^\+?[0-9]{10,15}$/; // Example: allows 10 to 15 digits with optional leading +
    return regex.test(phone);
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    handleContactDetailsChanges("email", email);
    setIsEmailValid(validateEmail(email)); // Update email validity
  };

  const handlePhoneChange = (value, country) => {
    const phone = value; // Assuming value is the full phone number
    handleContactDetailsChanges("phone", { value: phone, country });
    setIsPhoneValid(validatePhone(phone)); // Update phone validity
  };
  return (
    <>
      <div
        className="flightBookingPassengersDetailsCard"
        ref={passengersInputsRef}
      >
        <div className="flightBookingDetailsHeading">
          <h5>Contact Details</h5>
        </div>
        <div className="flightBookingDetailsBorder"></div>
        <div className="flightBookingPassengersInputs inputersBookingDetailsContact">
          <div className="flightBookingPassengersInputsRow flightBookingPassengersInputsRowWrap">
            <div className="flightBookingPassengersInputsRowWrapField">
              <label htmlFor="moreSpaceEmailField">
                Email Address <span>*</span>
              </label>
              <input
                id="moreSpaceEmailField"
                type="email"
                placeholder="Email address"
                className={
                  invalidFields["contact-email"] || !isEmailValid
                    ? "invalidPassenger"
                    : ""
                }
                value={formData?.contactDetails.email || ""} // Default to an empty string if undefined
                onChange={(e) => {
                  handleEmailChange(e); // Call the validation handler
                  handleContactDetailsChanges("email", e.target.value); // Call the original handler
                }}
              />
              {!isEmailValid && (
                <span className="hotelContactErrorText">
                  Invalid email address
                </span>
              )}{" "}
              {/* Error message */}
            </div>
            <div className="flightBookingPassengersInputsRowWrapField">
              <label htmlFor="moreSpaceEmailField">
                Phone Number <span>*</span>
              </label>
              <PhoneInput
                country={"pk"}
                value={`${formData.contactDetails.countryCode}${formData.contactDetails.phoneNumber}`}
                onChange={(value, country) => {
                  handlePhoneChange(value, country); // Call the validation handler
                  handleContactDetailsChanges("phone", { value, country }); // Call the original handler
                }}
                className={`ReactTelNumber phoneInputBookingDetails ReactTelNumberSignUp ${
                  invalidFields["contact-phoneNumber"] || !isPhoneValid
                    ? "invalidPassengerContactPhone"
                    : ""
                }`}
                inputProps={{
                  name: "phonenumber",
                  required: true,
                  className: invalidFields["contact-phoneNumber"] ? "" : "",
                }}
              />
              {!isPhoneValid && (
                <span className="hotelContactErrorText">
                  Invalid phone number
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingContactDetails;
