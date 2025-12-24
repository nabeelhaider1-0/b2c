/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useLayoutEffect, useState } from "react";
import Navbar from "../../navbar/Navbar";
import "../../Hotels/HotelListing.css";
import "react-datepicker/dist/react-datepicker.css";
import Lottie from "lottie-react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../footer/Footer";
import umrahLoader from "../../../assets/animation/Umrah Loader1.json";
import { HOTELS } from "../../../config/constants";
import UmrahStaticLeftFilter from "./UmrahStaticLeftFilter";
import UmrahStaticTopFilters from "./UmrahStaticTopFilters";
import UmrahStaticPackagesListingCards from "./UmrahStaticPackagesListingCards";

const UmrahStaticPackagesListing = () => {
  const [error, setError] = useState(false);

  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false); // 🔹 overlay when clicking "View Details"
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  // 🔹 Dummy loading: hide after 3 seconds
  useEffect(() => {
    setLoading(true); // show loader only on mount
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);
  const handleViewDetails = () => {
    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      navigate("/UmrahStaticPackagesDetails");
    }, 3000);
  };

  // Add toggle function
  const toggleFilters = () => {
    setShowFilters(!showFilters);
    // console.log("Filters toggled:", showFilters);
  };
  const [sortConfig, setSortConfig] = useState({
    key: "price",
    direction: "asc",
  });

  const handleSort = (filterName, direction) => {
    setSortConfig({ key: filterName, direction });

    const sortedHotels = [...filteredHotels].sort((a, b) => {
      let compareResult = 0;

      switch (filterName) {
        case "price": {
          // Wrap case content in blocks to allow variable declarations
          let priceA = parseFloat(a.price_per_night || a.price || 0);
          let priceB = parseFloat(b.price_per_night || b.price || 0);
          compareResult =
            direction === "asc" ? priceA - priceB : priceB - priceA;
          break;
        }

        case "starRating": {
          let ratingA = parseInt(a.category) || 0;
          let ratingB = parseInt(b.category) || 0;
          compareResult =
            direction === "asc" ? ratingA - ratingB : ratingB - ratingA;
          break;
        }

        default:
          compareResult = 0;
      }

      return compareResult;
    });
  };
  return (
    <>
      <main className="hotelListing-page">
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
        </section>

        {loading ? (
          <div className="hotelLoader umrahhloader">
            <Lottie animationData={umrahLoader} loop autoplay />
          </div>
        ) : error ? (
          <div className="insurancePageHead BookingCOnfirmationCenter">
            <img src={HOTELS.hotelNotFound} alt="comingSoon" />
            <h4>Hotels Not found</h4>
            <p>
              No Hotels match your search criteria. Please adjust your search
              and try again
            </p>
            <Link to="/en/hotels">
              <button type="button">Search Again</button>
            </Link>
          </div>
        ) : (
          <>
            {/* 🔹 Booking click overlay loader */}
            {bookingLoading && (
              <div className="hotelLoadingOverlay umrahhloader">
                <Lottie animationData={umrahLoader} loop autoplay />
              </div>
            )}
            <section className="hotelListingMain">
              <UmrahStaticLeftFilter
                showFilters={showFilters}
                toggleFilters={toggleFilters}
              />
              <div
                className={`hotelListingFilterDetailsSection ${
                  showFilters ? "hide" : ""
                }`}
              >
                <div className="hotelListingFilterDetailContainer">
                  <div className="flightProgress">
                    <div className="depFlightName">
                      We have found 100 Packages for you!
                    </div>
                  </div>

                  <UmrahStaticTopFilters
                    toggleFilters={toggleFilters}
                    onSort={handleSort}
                    activeSort={sortConfig}
                  />

                  <>
                    <div className="hotelListingFilterResults">
                      <UmrahStaticPackagesListingCards
                        handleViewDetails={handleViewDetails}
                      />
                    </div>
                  </>
                </div>
              </div>
            </section>
          </>
        )}

        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default UmrahStaticPackagesListing;
