/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./StaticPackagesCheckout.css";
import "react-datepicker/dist/react-datepicker.css";
import Lottie from "lottie-react";
import umrahLaoder from "../../../../assets/animation/Umrah Loader1.json";
import Navbar from "../../../navbar/Navbar";
import UmrahStaticBookingLeftSummary from "./UmrahStaticBookingLeftSummary";
import Footer from "../../../footer/Footer";
import UmrahStaticContactForm from "./UmrahStaticContactForm";
import PhoneInput from "react-phone-input-2";
import UmrahStaticPassengersForm from "./UmrahStaticPassengersForm";
import Select from "react-select";
import DatePicker from "react-datepicker";
import countriesData from "../../../../assets/Places/Countries.json";
import { debounce } from "lodash"; // Import debounce from lodash
import { HOTELS } from "../../../../config/constants";
import { Link } from "react-router-dom";

const StaticPackagesCheckout = () => {
  const travelers = (() => {
    const savedTravelers = localStorage.getItem("travelers");
    return savedTravelers
      ? JSON.parse(savedTravelers)
      : {
          adults: 1,
          children: 0,
          infants: 0,
        };
  })();

  const [isLoading, setIsLoading] = useState(false);
  const [bookingDetailData, setBookingDetailData] = useState();
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [isPaymentButtonEnabled, setIsPaymentButtonEnabled] = useState(false);

  const [formData, setFormData] = useState({
    adults: Array.from({ length: bookingDetailData?.pax?.AD }, () => ({})),
    children: Array.from({ length: bookingDetailData?.pax?.CD }, () => ({})),
    infants: Array.from({ length: bookingDetailData?.pax?.IN }, () => ({})),
    contactDetails: {},
  });
  const [invalidFields, setInvalidFields] = useState({}); // State for invalid fields
  const passengersInputsRef = useRef(null);

  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  useEffect(() => {
    setIsLoading(true); // show loader only on mount
    const t = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const handleContactDetailsChanges = (field, data) => {
    if (field === "phone") {
      const { value, country } = data;
      const countryCode = `+${country.dialCode}`;
      const phoneNumber = value.replace(country.dialCode, "");

      setFormData((prevState) => {
        const updatedContactDetails = {
          ...prevState.contactDetails,
          countryCode,
          phoneNumber,
        };
        const isAllFieldsFilled =
          updatedContactDetails.phoneNumber &&
          updatedContactDetails.email &&
          updatedContactDetails.countryCode;

        // Prepare the payload including the booking ID
        const payload = {
          // booking_id: selectedHotelData?.booking_id, // Add booking ID to the payload
          CountryCode: countryCode, // Use the desired key format
          PhoneNumber: phoneNumber, // Use the desired key format
          Email: updatedContactDetails.email, // Use the desired key format
        };

        // Call the debounced API function only if all fields are filled
        // if (isAllFieldsFilled) {
        //   debouncedApiCall(payload);
        // }

        return {
          ...prevState,
          contactDetails: updatedContactDetails,
        };
      });

      // Clear validation errors for both fields
      if (
        invalidFields["contact-countryCode"] ||
        invalidFields["contact-phoneNumber"]
      ) {
        setInvalidFields((prev) => ({
          ...prev,
          "contact-countryCode": false,
          "contact-phoneNumber": false,
        }));
      }
    } else {
      setFormData((prevState) => {
        const updatedContactDetails = {
          ...prevState.contactDetails,
          [field]: data, // Update the specific field
        };
        const isAllFieldsFilled =
          updatedContactDetails.phoneNumber &&
          updatedContactDetails.email &&
          updatedContactDetails.countryCode;

        const payload = {
          // booking_id: selectedHotelData?.booking_id, // Add booking ID to the payload
          CountryCode: updatedContactDetails.countryCode, // Use the desired key format
          PhoneNumber: updatedContactDetails.phoneNumber, // Use the desired key format
          Email: updatedContactDetails.email, // Use the desired key format
        };
        // Call the debounced API function only if all fields are filled
        // if (isAllFieldsFilled) {
        //   debouncedApiCall(payload);
        // }

        return {
          ...prevState,
          contactDetails: updatedContactDetails,
        };
      });

      // Clear validation error for the specific field
      if (invalidFields[`contact-${field}`]) {
        setInvalidFields((prev) => ({
          ...prev,
          [`contact-${field}`]: false,
        }));
      }
    }
  };
  const nationalities = countriesData.map((country) => ({
    value: country.code.toLowerCase(),
    label: country.name,
  }));
  const titleOptions = [
    { value: "Mr", label: "Mr" },
    { value: "Mrs", label: "Mrs" },
    { value: "Ms", label: "Ms" },
    { value: "Miss", label: "Miss" },
    { value: "Mstr", label: "Mstr" },
  ];
  const titleOptionsCI = [
    { value: "Mr", label: "Mr" },
    { value: "Miss", label: "Miss" },
    { value: "Mstr", label: "Mstr" },
  ];
  const genderOptions = [
    { value: "M", label: "Male" },
    { value: "F", label: "Female" },
    { value: "U", label: "Others" },
  ];
  const handleInputChange = (category, index, field, value) => {
    // console.log(value, "valueIS");

    setFormData((prevState) => {
      const newState = { ...prevState };
      newState[category][index] = {
        ...newState[category][index],
        [field]:
          value && typeof value === "object" && "value" in value
            ? value.value
            : value,
      };

      const isValidDate = (date) => date && !isNaN(new Date(date).getTime());

      const mapPassengerData = (passenger, type) => ({
        PassengerType: type,
        Gender: passenger.gender || "",
        PassengerTitle: passenger.title || "",
        PassengerFirstName: passenger.firstName || "",
        PassengerLastName: passenger.lastName || "",
        DateOfBirth: isValidDate(passenger.dateOfBirth)
          ? new Date(passenger.dateOfBirth).toISOString().split("T")[0]
          : "",
        PassportNumber: passenger.passportNumber || "",
        PassportExpiryDate: isValidDate(passenger.passportExpiryDate)
          ? new Date(passenger.passportExpiryDate).toISOString().split("T")[0]
          : "",
        PassportCountry: passenger.passportCountry || "",
        PassengerNationality: passenger.passportCountry || "",
        NationalID: passenger.passportCountry || "",
      });

      const isPassengerValid = (passenger) =>
        passenger.DateOfBirth &&
        passenger.Gender &&
        passenger.NationalID &&
        passenger.PassengerFirstName &&
        passenger.PassengerLastName &&
        passenger.PassengerNationality &&
        passenger.PassengerTitle &&
        passenger.PassengerType &&
        passenger.PassportCountry &&
        passenger.PassportExpiryDate &&
        passenger.PassportNumber;

      // Collect mapped passengers
      const adults = (newState.adults || []).map((p) =>
        mapPassengerData(p, "AD")
      );
      const children = (newState.children || []).map((p) =>
        mapPassengerData(p, "CD")
      );
      const infants = (newState.infants || []).map((p) =>
        mapPassengerData(p, "IN")
      );

      const allPassengers = [...adults, ...children, ...infants];

      const allAdultsValid =
        adults.length > 0 && adults.every(isPassengerValid);
      const allChildrenValid =
        children.length === 0 || children.every(isPassengerValid);
      const allInfantsValid =
        infants.length === 0 || infants.every(isPassengerValid);

      const payload = {
        // booking_id: id,
        TravelersInfo: allPassengers,
      };

      if (allAdultsValid && allChildrenValid && allInfantsValid) {
        // debouncedApiCallPassenger(payload);
      } else {
        // console.log("API call skipped: not all passengers valid");
      }

      return newState;
    });
  };
  return (
    <>
      <main className="hotelListing-page">
        <>
          {isLoading && (
            <div className="hotelLoadingOverlay umrahhloader">
              <Lottie animationData={umrahLaoder} loop autoplay />
            </div>
          )}
        </>
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
        </section>
        <section>
          <div className="flightBookingDetailsMain">
            <UmrahStaticBookingLeftSummary />
            <div className="hotelBookingDetailsSectionRight">
              <form>
                <UmrahStaticContactForm
                  PhoneInput={PhoneInput}
                  handleContactDetailsChanges={handleContactDetailsChanges}
                  formData={formData}
                  invalidFields={invalidFields}
                  passengersInputsRef={passengersInputsRef}
                />
                <UmrahStaticPassengersForm
                  Select={Select}
                  DatePicker={DatePicker}
                  nationalities={nationalities}
                  titleOptions={titleOptions}
                  titleOptionsCI={titleOptionsCI}
                  genderOptions={genderOptions}
                  handleInputChange={handleInputChange}
                  travelers={travelers}
                  formData={formData}
                  invalidFields={invalidFields}
                  passengersInputsRef={passengersInputsRef}
                />
                {/* <MarketingCard /> */}

                <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1">
                  <div className="passengerCardDetailsForm">
                    {paymentDetails &&
                    paymentDetails.state.toLowerCase() === "pending" ? (
                      <div id="revolut-pay" style={{ display: "none" }}></div>
                    ) : null}
                    <div className="revoltPaymentMain">
                      <p>
                        We don’t hold your card details so its fully secure.
                      </p>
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
                  <div className="FlightDetailsAgreements">
                    <div className="flightBookingPassengersCheckBoxes">
                      <div className="flightBookingPassengersCheckBoxesRow"></div>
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
                            <Link to="/terms&Conditions" target="_blank">
                              Terms & Conditions
                            </Link>{" "}
                            and{" "}
                            <Link to="/privacyPolicy" target="_blank">
                              Privacy Policy
                            </Link>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* {paymentDetails?.state.toLowerCase() === "pending" ||
                paymentDetails?.state.toLowerCase() === "authorised" ? ( */}
                <div className="FlightDetailsEndingDiv umrahStaticEndingDivCheckout">
                  <button type="submit">Check Out </button>
                </div>
                {/* ) : null} */}
              </form>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default StaticPackagesCheckout;
