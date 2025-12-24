import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "../../Homepage/HomePage.css";
import NavbarWhite from "../../navbar/NavbarWhite";
import { useLocation } from "react-router-dom";
import Lottie from "lottie-react";
import flightLoader from "../../../assets/animation/FlightLoader.json";
import { GLOBAl } from "../../../config/constants";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../../config/loclStorageUtils";
import FeaturePartner from "../../Homepage/FeaturePartner";

import ChatSystem from "../../Homepage/ChatSystem";
import UmrahSearchForm from "../../Homepage/UmrahSearchForm";
import Footer from "../../footer/Footer";
import UmrahBookSteps from "./UmrahBookSteps";
import UmrahDeals from "./UmrahDeals";
import UmrahPoints from "./UmrahPoints";
import GetOurApps from "../../Homepage/GetOurApps";
import UmrahBlogs from "../UmrahBlogs/UmrahBlogs";

const UmrahLandingPage = () => {
  const [travelers, setTravelers] = useState(() => {
    const savedTravelers = getItemWithExpiry("travelers");
    return (
      savedTravelers || {
        adults: 1,
        children: 0,
        infants: 0,
      }
    );
  });

  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  useEffect(() => {
    startTransition(() => {
      setItemWithExpiry("travelers", travelers);
    });
  }, [travelers]);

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

  const [loading, setLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleErrorCloseModal = () => {
    setShowErrorModal(false);
  };

  const renderSearchForm = () => {
    return (
      <div className="content-transition">
        <UmrahSearchForm
          travelers={travelers}
          setTravelers={setTravelers}
          setLoading={setLoading}
          loading={loading}
          setErrorMessage={setErrorMessage}
          setShowErrorModal={setShowErrorModal}
        />
      </div>
    );
  };

  return (
    <>
      {loading && (
        <div className="flightLoadingOverlay">
          <Lottie animationData={flightLoader} loop autoplay />
        </div>
      )}

      <main className="homePage-page">
        {showErrorModal && (
          <div className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}>
            <div className="modal-content1">
              <button className="modal-close1" onClick={handleErrorCloseModal}>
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

        <section className="homePageF homePageU">
          <header className="headernav">
            <NavbarWhite />
          </header>
          <div className="homePageMain">
            <div className="homePageHead">
              <h4>
                Discover Affordable{" "}
                <span className="scrolling-textr">Umrah</span> Packages Designed
                For You. Save More, Pray Peacefully
              </h4>
              <div className="hotelPageTabs">
                <div className="homePageTab active">
                  Umrah
                  <span
                    className="homePageTabImg"
                    role="img"
                    aria-label="Umrah"
                  >
                    <svg
                      width="33"
                      height="33"
                      viewBox="0 0 33 33"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_18106_86108)">
                        <path
                          d="M21.0837 3.96582C21.0837 7.96982 12.0664 10.0635 12.0664 16.0713C12.0664 18.0733 13.061 20.167 14.062 20.167H28.0787C29.0807 20.167 30.0881 18.0733 30.0881 16.0713C30.0881 10.0626 21.0837 7.96982 21.0837 3.96582Z"
                          fill="var(--primary-color)"
                        />
                        <path
                          d="M32.084 30.9971C32.084 32.1035 31.8191 33 30.0811 33H12.0594C10.3223 33 10.084 32.1035 10.084 30.9971V20.9862C10.084 19.8807 10.3223 19.25 12.0603 19.25H30.082C31.8191 19.25 32.084 19.8807 32.084 20.9862V30.9971Z"
                          fill="#FFD983"
                        />
                        <path
                          d="M21.0827 31.167C21.0827 31.6532 20.8895 32.1195 20.5457 32.4634C20.2019 32.8072 19.7356 33.0003 19.2493 33.0003H2.74935C2.26312 33.0003 1.7968 32.8072 1.45299 32.4634C1.10917 32.1195 0.916016 31.6532 0.916016 31.167V30.2503C0.916016 29.7641 1.10917 29.2978 1.45299 28.954C1.7968 28.6101 2.26312 28.417 2.74935 28.417H19.2493C19.7356 28.417 20.2019 28.6101 20.5457 28.954C20.8895 29.2978 21.0827 29.7641 21.0827 30.2503V31.167Z"
                          fill="#FFD983"
                        />
                        <path
                          d="M23.834 26.5833C23.834 23.8333 22.096 22 21.084 22C20.072 22 18.334 23.8333 18.334 26.5833V33H23.834V26.5833ZM16.5007 28.7219C16.5007 26.8886 15.342 25.6667 14.6673 25.6667C13.9927 25.6667 12.834 26.8886 12.834 28.7219V33H16.5007V28.7219ZM29.334 28.7219C29.334 26.8886 28.1753 25.6667 27.5007 25.6667C26.826 25.6667 25.6673 26.8886 25.6673 28.7219V33H29.334V28.7219Z"
                          fill="#662113"
                        />
                        <path
                          d="M8.25 31.1667C8.25 31.6529 8.05684 32.1192 7.71303 32.463C7.36921 32.8068 6.9029 33 6.41667 33H4.58333C4.0971 33 3.63079 32.8068 3.28697 32.463C2.94315 32.1192 2.75 31.6529 2.75 31.1667V7.33333C2.75 6.8471 2.94315 6.38079 3.28697 6.03697C3.63079 5.69315 4.0971 5.5 4.58333 5.5H6.41667C6.9029 5.5 7.36921 5.69315 7.71303 6.03697C8.05684 6.38079 8.25 6.8471 8.25 7.33333V31.1667Z"
                          fill="#FFD983"
                        />
                        <path
                          d="M5.49639 0.298828C5.49639 1.98274 2.90039 2.97366 2.90039 5.50091C2.90039 6.34333 3.18639 7.33424 3.47514 7.33424H7.51031C7.79814 7.33424 8.08872 6.34333 8.08872 5.50091C8.08872 2.97366 5.49639 1.98274 5.49639 0.298828Z"
                          fill="var(--primary-color)"
                        />
                        <path
                          d="M9.16732 11.0003C9.16732 11.2434 9.07074 11.4766 8.89883 11.6485C8.72692 11.8204 8.49377 11.917 8.25065 11.917H2.75065C2.50754 11.917 2.27438 11.8204 2.10247 11.6485C1.93056 11.4766 1.83398 11.2434 1.83398 11.0003C1.83398 10.7572 1.93056 10.5241 2.10247 10.3521C2.27438 10.1802 2.50754 10.0837 2.75065 10.0837H8.25065C8.49377 10.0837 8.72692 10.1802 8.89883 10.3521C9.07074 10.5241 9.16732 10.7572 9.16732 11.0003ZM9.16732 7.33366C9.16732 7.57677 9.07074 7.80993 8.89883 7.98184C8.72692 8.15375 8.49377 8.25033 8.25065 8.25033H2.75065C2.50754 8.25033 2.27438 8.15375 2.10247 7.98184C1.93056 7.80993 1.83398 7.57677 1.83398 7.33366C1.83398 7.09054 1.93056 6.85739 2.10247 6.68548C2.27438 6.51357 2.50754 6.41699 2.75065 6.41699H8.25065C8.49377 6.41699 8.72692 6.51357 8.89883 6.68548C9.07074 6.85739 9.16732 7.09054 9.16732 7.33366Z"
                          fill="#FFAC33"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_18106_86108">
                          <rect width="33" height="33" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                </div>
              </div>
              <div className="search-bar-container">{renderSearchForm()}</div>
            </div>
          </div>
        </section>

        <section className="mainHomePage">
          <UmrahBookSteps />
          <div className="homePageBoderLineBottom"></div>
          <UmrahDeals />
          <div className="homePageBoderLineBottom"></div>
          <UmrahPoints />
          <div className="homePageBoderLineBottom"></div>
          <FeaturePartner />
          <div className="homePageBoderLineBottom"></div>
          <UmrahBlogs />
          <div className="homePageBorderLine"></div>
          <GetOurApps />
        </section>

        <div className="footerPart">
          <Footer />
        </div>
      </main>

      {/* NEW: Add the Chat System */}
      <ChatSystem isOpen={isChatOpen} toggleChat={toggleChat} />
    </>
  );
};

export default UmrahLandingPage;
