/* eslint-disable react/no-unescaped-entities */

import { useLayoutEffect, useState } from "react";
import "./MyBookingsSignOut.css";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { useNavigate } from "react-router-dom";

import axios from "axios";
// import { GLOBAl } from "../../config/constants";

const MyBookings = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName(
      "myBookingsSignOut-page"
    );

    if (aboutBgElements.length > 0) {
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    confirmationCode: "",
  });
  const [emailValid, setEmailValid] = useState(true);
  const [confirmationCodeValid, setConfirmationCodeValid] = useState(true);
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "confirmationCode" ? value.toUpperCase() : value,
    }));

    // Reset validation state when user starts typing
    if (name === "email") {
      setEmailValid(true);
    } else if (name === "confirmationCode") {
      setConfirmationCodeValid(true);
    }
  };

  // const [showModal, setShowModal] = useState(false);
  const apiBookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  // const [showBookResponse, setShowBookResponse] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const handleHotelSubmit = async (event) => {
    event.preventDefault();
    const isEmailValid = formData.email !== "";
    const isConfirmationCodeValid = formData.confirmationCode !== "";
    setEmailValid(isEmailValid); // Update email validation state
    setConfirmationCodeValid(isConfirmationCodeValid); // Update confirmation code validation state

    if (isEmailValid && isConfirmationCodeValid) {
      try {
        setIsLoading(true);
        const response = await axios.get(
          `${apiBookingBaseUrl}book/getBookingDetails/${formData.confirmationCode}`
        );
        if (response.data.statusCode === 200) {
          // Navigate directly based on service type
          if (response.data.data?.service_type === "Flight") {
            navigate(`/FlightPaymentDetails/${formData.confirmationCode}`);
          } else {
            navigate(`/HotelBookingOverview/${formData.confirmationCode}`);
          }
        } else {
          console.log(
            response.data.message || "Failed to fetch booking details"
          );
        }
      } catch (error) {
        console.error("Error fetching booking details:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // const handleCloseModal = () => {
  //   setShowModal(false);
  // };

  return (
    <>
      <main className="myBookingsSignOut-page">
        {/* {showModal && (
          <div className="modal-overlay1 active">
            <div className="modal-content11">
              <button className="modal-close11" onClick={handleCloseModal}>
                <i className="fas fa-times"></i>
              </button>
              <img
                src={GLOBAl.warningmodalPic}
                alt="Clock icon"
                className="modal-icon"
              />
              <h2 className="guestPopUpHeading">
                Register or Sign In to View Everything
              </h2>
              <p className="guestPopUpPara">
                Don’t worry, it’s painless, A click of the mouse, a few key
                taps, and you’ll enjoy free, unlimited access to our website,
                plus other exclusive benefits.
              </p>
              <Link to="/login">
                <button className="modalButtonGoTo modalButtonGoTo1">
                  Sign In Now
                </button>
              </Link>
              <Link
                to={
                  showBookResponse?.service_type === "Flight"
                    ? `/FlightPaymentDetails/${formData?.confirmationCode}`
                    : `/HotelBookingOverview/${formData?.confirmationCode}`
                }
              >
                <button className="modalButtonGuestsGo">
                  Continue as Guest
                </button>
              </Link>
            </div>
          </div>
        )} */}
        <section className="myBookingsSignOutPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="guestFlowMain">
            <div className="guestFlowHead">
              <h4>Find Booking</h4>
              <div className="search-bar-container guestSearchContainer">
                <div className="content-transition">
                  <form onSubmit={handleHotelSubmit}>
                    <div className="guestFieldsContainer">
                      <div className="guestFlowFields guestFlowFieldsFirst ">
                        <label htmlFor="email">
                          Email Address <span>*</span>
                        </label>
                        <input
                          name="email"
                          className={!emailValid ? "invalidErrorGuest" : ""}
                          placeholder="Your email address here"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                        {!emailValid && (
                          <div className="invalidGuestMessage">
                            Please enter email address
                          </div>
                        )}
                      </div>
                      <div className="guestFlowFields guestFlowFieldsSecond">
                        <label htmlFor="confirmationCode">
                          Booking Id /PNR /Booking or Hotel Confirmation{" "}
                          <span>*</span>
                        </label>
                        <input
                          type="text"
                          className={
                            !confirmationCodeValid ? "invalidErrorGuest" : ""
                          }
                          id="confirmationCode"
                          name="confirmationCode"
                          placeholder="Confirmation Code"
                          value={formData.confirmationCode}
                          onChange={handleInputChange}
                        />
                        {!confirmationCodeValid && (
                          <div className="invalidGuestMessage">
                            Please enter Booking Id /PNR /Booking or Hotel
                            Confirmation
                          </div>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="search-button"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <span className="loading-texter">
                            <span className="loading-spinnerr"></span>
                            Finding Booking...
                          </span>
                        ) : (
                          "Search"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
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

export default MyBookings;
