import { useEffect } from "react";

/* eslint-disable react/prop-types */
const BookingContactDetails = ({
  PhoneInput,
  handleContactDetailsChanges,
  formData,
  invalidFields,
}) => {
  // Auto-fill email from localStorage if available
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (
        storedUser &&
        !formData?.contactDetails?.email // don’t overwrite manual entry
      ) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser?.email) {
          handleContactDetailsChanges("email", parsedUser.email);
        }
      }
    } catch (err) {
      console.error("Error reading user from localStorage", err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="flightBookingPassengersDetailsCard">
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
                  invalidFields["contact-email"] ? "invalidPassenger" : ""
                }
                value={formData.contactDetails.email || ""} // Default to an empty string if undefined
                onChange={(e) =>
                  handleContactDetailsChanges("email", e.target.value)
                }
              />
            </div>
            <div className="flightBookingPassengersInputsRowWrapField">
              <label htmlFor="moreSpaceEmailField">
                Phone Number <span>*</span>
              </label>
              <PhoneInput
                country={"pk"}
                value={`${formData.contactDetails.countryCode}${formData.contactDetails.phoneNumber}`}
                onChange={(value, country) =>
                  handleContactDetailsChanges("phone", {
                    value,
                    country,
                  })
                }
                className={`ReactTelNumber phoneInputBookingDetails ReactTelNumberSignUp ${
                  invalidFields["contact-phoneNumber"]
                    ? "invalidPassengerContactPhone"
                    : ""
                }`}
                inputProps={{
                  name: "phonenumber",
                  required: true,
                  className: invalidFields["contact-phoneNumber"] ? "" : "",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingContactDetails;
