/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "./HomePage.css";
import Footer from "../footer/Footer";
import NavbarWhite from "../navbar/NavbarWhite";
import { Link, useLocation } from "react-router-dom";
import hotelLoader from "../../assets/animation/hotelLoader.json";
import Lottie from "lottie-react";
import HotelsSearchForm from "./HotelsSearchForm";
import { GLOBAl } from "../../config/constants";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../config/loclStorageUtils";
import DestinationMain from "./DestinationMain";
import FeaturePartner from "./FeaturePartner";
import HomeExplore from "./HomeExplore";
import HomeDiscoveryDiscountsHotels from "./HomeDiscoveryDiscountsHotels";
import ChatSystem from "./ChatSystem";
import GetOurApps from "./GetOurApps";

const HotelsHomepage = () => {
  const [hotelTravelers, setHotelTravelers] = useState(() => {
    const savedHotelTravelers = getItemWithExpiry("hotelTravelers");
    // Return saved data if valid, otherwise return default state
    return (
      savedHotelTravelers || {
        rooms: [
          {
            adults: 1,
            children: 0,
            children_ages: [], // Match API format
          },
        ],
      }
    );
  });
  // NEW: Add chat state
  const [isChatOpen, setIsChatOpen] = useState(false);

  // NEW: Toggle chat function
  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };
  // Update localStorage whenever hotel travelers state changes
  useEffect(() => {
    startTransition(() => {
      setItemWithExpiry("hotelTravelers", hotelTravelers); // Uses default 1 hour TTL
    });
  }, [hotelTravelers]);
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("homePage-page");
    if (aboutBgElements.length > 0) {
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const appSectionRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToAppSection) {
      appSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.state]);

  const [hotelLoading, setHotelLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleErrorCloseModal = () => {
    setShowErrorModal(false);
  };
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: type === "checkbox" ? checked : value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [id]: false,
    }));
  };
  const handleSubmiter = (e) => {
    e.preventDefault();

    const newErrors = {};
    for (const [key, value] of Object.entries(formData)) {
      if (key !== "privacy" && !value) {
        newErrors[key] = true;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // console.log(formData);
    // Clear form data
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      tel: "",
      message: "",
    });
  };
  // Render Form

  const renderSearchForm = () => {
    return (
      <div className="content-transition">
        <HotelsSearchForm
          hotelTravelers={hotelTravelers}
          setHotelTravelers={setHotelTravelers}
          setHotelLoading={setHotelLoading}
          hotelLoading={hotelLoading}
          setErrorMessage={setErrorMessage}
          setShowErrorModal={setShowErrorModal}
        />
      </div>
    );
  };
  return (
    <>
      {hotelLoading && (
        <div className="hotelLoadingOverlay">
          <Lottie animationData={hotelLoader} loop autoplay />
        </div>
      )}
      <main className="homePage-page">
        <img
          src={GLOBAl.homePageBGMidRight}
          className="homePageBGMidRight"
          alt="homePageBGTopLeft"
        />
        {showErrorModal && (
          <div className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}>
            <div className="modal-content11">
              <button className="modal-close11" onClick={handleErrorCloseModal}>
                <i className="fas fa-times"></i>
              </button>
              <img
                src={GLOBAl.sessionExpired}
                alt="Clock icon"
                className="modal-icon"
              />
              <h2>{errorMessage}</h2>
            </div>
          </div>
        )}
        <section className="homePageH">
          <header className="headernav">
            <NavbarWhite />
          </header>
          <div className="homePageMain">
            <div className="homePageHead">
              <h4>
                Find Unbeatable <span className="scrolling-textr">Hotels</span>{" "}
                Deals Tailored to Your Budget.
              </h4>
              <div className="hotelPageTabs">
                <div className="homePageTab active">
                  Hotels
                  <span
                    className="homePageTabImg"
                    role="img"
                    aria-label="Hotels"
                  >
                    <img src={GLOBAl.hotelTabIcon} alt="Hotels" />
                  </span>
                </div>
              </div>
              <div className="search-bar-container">{renderSearchForm()}</div>
            </div>
          </div>
        </section>
        <section className="mainHomePage">
          <HomeDiscoveryDiscountsHotels />
          <div className="homePageBoderLineBottom"></div>
          <DestinationMain />
          <div className="homePageBoderLineBottom"></div>
          <FeaturePartner />
          <div className="homePageBoderLineBottom"></div>
          <HomeExplore />
          <div className="homePageBoderLineBottom"></div>
          <div className="homePageOffers">
            <h5>Exciting Upcoming Updates</h5>
            <p>Deals, packages, airport transfer and so much more</p>
            <div className="homePageOffersRow row">
              <div className="homePageOffersCol col-md-6">
                <div className="homePageOffersLeft">
                  <h6>Book Airport Transfer at 3000+ Airports Soon</h6>
                  <Link>
                    <button
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                    >
                      Inquire Now
                    </button>
                  </Link>
                </div>
              </div>
              <div className="homePageOffersCol col-md-6">
                <div className="homePageOffersRight">
                  <img
                    src={GLOBAl.attractionsPackages}
                    alt="Attractions Packages"
                  />
                  <div className="homePageOffersPackages">
                    <h6>
                      Dive into our exclusive package tailored to suit your
                      needs soon
                    </h6>
                    <p>
                      Save 15% or more when we introduce our package details
                      here.
                    </p>
                    <Link>
                      <button
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                      >
                        Inquire Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="homePageBorderLine"></div>
          <GetOurApps />
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
      {/* Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog inquiryModalDialog">
          <div className="modal-content inquiryModalContent">
            <div className="modal-header inquiryModalHeader">
              <i
                className="fas fa-times"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body inquiryModalBody">
              <h2 className="inquiryModaltitle">Inquiry Form</h2>
              <div className="inquiryFormBorder"></div>
              <form
                className="inquiryFormOfficial inquiryFormModal"
                onSubmit={handleSubmiter}
              >
                <div className="inquiryNameFields">
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
                    <label htmlFor="firstName">First name</label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`inquiryConatctformfields ${
                        errors.firstName ? "inquiryContactError" : ""
                      }`}
                      placeholder="First name"
                    />
                  </div>
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
                    <label htmlFor="lastName">Last name</label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`inquiryConatctformfields ${
                        errors.lastName ? "inquiryContactError" : ""
                      }`}
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div className="IquiryContactFields">
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
                    <label htmlFor="tel">Phone number</label>
                    <input
                      type="tel"
                      id="tel"
                      value={formData.tel}
                      onChange={handleChange}
                      className={`inquiryConatctformfields ${
                        errors.tel ? "inquiryContactError" : ""
                      }`}
                      placeholder="(000) 000-0000"
                    />
                  </div>
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`inquiryConatctformfields ${
                        errors.email ? "inquiryContactError" : ""
                      }`}
                      placeholder="ex: myname@example.com"
                    />
                  </div>
                </div>
                <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
                  <label htmlFor="message" className="conatactMessage">
                    Leave Your Inquiry
                  </label>
                  <textarea
                    id="message"
                    className={`inquiryConatctformfields ${
                      errors.message ? "inquiryContactError" : ""
                    }`}
                    placeholder="Your Inquiry Here"
                    value={formData.message}
                    onChange={handleChange}
                    rows={8}
                  ></textarea>
                </div>

                <button type="submit" className="conatactSubmitButton">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* NEW: Add the Chat System */}
      <ChatSystem isOpen={isChatOpen} toggleChat={toggleChat} />
    </>
  );
};

export default HotelsHomepage;
