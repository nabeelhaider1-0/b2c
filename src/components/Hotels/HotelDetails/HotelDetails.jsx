/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Navbar from "../../navbar/Navbar";
import "./HotelDetails.css";
import { Link, useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import Footer from "../../footer/Footer";
import Lottie from "lottie-react";
import hotelLoader from "../../../assets/animation/hotelLoader.json";
import { useParams } from "react-router-dom";
import axios from "axios";
import HotelModifySearch from "../HotelModifySearch";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import "swiper/css/effect-fade";
import RoomImageGallery from "../HotelModals/RoomImageGallery";
import { FLIGHTS, GLOBAl, HOTELS } from "../../../config/constants";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../../config/loclStorageUtils";
import HotelDetailImageGalleryFullScreen from "../HotelModals/HotelDetailImageGalleryFullScreen";

const HotelDetails = () => {
  // Update useParams to get both IDs
  const { searchId, hotelId } = useParams();
  const [hotelTravelers, setHotelTravelers] = useState(() => {
    const savedHotelTravelers = getItemWithExpiry("hotelTravelers");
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

  // Update localStorage whenever hotel travelers state changes
  useEffect(() => {
    startTransition(() => {
      setItemWithExpiry("hotelTravelers", hotelTravelers); // Uses default 1 hour TTL
    });
  }, [hotelTravelers]);

  const hotelBaseUrl = import.meta.env.VITE_API_HOTELS_BASE_URL;
  const apiBookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotelData, setSelectedHotelData] = useState(null);
  const [error, setError] = useState(null);
  const [currencyId, setCurrencyId] = useState(() =>
    localStorage.getItem("selectedCurrencyId")
  );
  useEffect(() => {
    const handleCurrencyChange = () => {
      setCurrencyId(localStorage.getItem("selectedCurrencyId"));
    };
    window.addEventListener("currencyChanged", handleCurrencyChange);
    return () =>
      window.removeEventListener("currencyChanged", handleCurrencyChange);
  }, []);
  useEffect(() => {
    const fetchSelectedHotel = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(
          `${hotelBaseUrl}hotels/getselectedhotel/${searchId}/${hotelId}`,
          {
            params: {
              currency_id: currencyId,
            },
          }
        );

        if (response.data.statusCode === 200) {
          setSelectedHotelData(response.data.data);
          // console.log(response.data.data, "hotelData");

          setError(null);
        } else if (response.data.statusCode === 404) {
          setError("NOT_FOUND");
          setSelectedHotelData(null);
        } else {
          setError(response.data.message || "Failed to fetch hotel details");
          setSelectedHotelData(null);
        }
      } catch (error) {
        console.error("Error fetching hotel details:", error);
        setError(
          error.response?.status === 404
            ? "NOT_FOUND"
            : "Failed to load hotel details. Please try again."
        );
        setSelectedHotelData(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (searchId && hotelId && currencyId) {
      fetchSelectedHotel();
    }
  }, [searchId, hotelId, hotelBaseUrl, currencyId]);

  // Add these near your other state declarations
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Add this function to handle room modal opening
  const openRoomModal = (roomDetail, packageData) => {
    setSelectedRoom({
      ...roomDetail,
      currency: packageData.currency,
      price: packageData.price,
      no_of_rooms: packageData.no_of_rooms,
      bookData: {
        room_pkg_rate_id: packageData.room_pkg_rate_id,
        api: packageData.api,
      },
    });
  };
  // ... existing code ...

  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  // Add this function to handle scrolling to the Rooms section
  const scrollToRooms = () => {
    const roomsSection = document.getElementById("Rooms");
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  const swiperRef = useRef(null);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };
  const [activeSlide, setActiveSlide] = useState(0);
  // Add this state for total slides
  const totalSlides = 4;

  // Add this helper function to get visible thumbnails
  const getVisibleThumbnails = (activeIndex, total) => {
    let indices = [];
    for (let i = 0; i < 3; i++) {
      indices.push((activeIndex + i) % total);
    }
    return indices;
  };
  // Add this function to handle opening the modal
  const openHotelModal = (hotel) => {
    setSelectedHotelData(hotel);
    setActiveSlide(0);
  };
  const navigate = useNavigate();
  const [rateCheckLoading, setRateCheckLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  // Add this state to store the selected room
  const [selectedRoomData, setSelectedRoomData] = useState(null);

  const getLoggedInUserId = () => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // support a few possible shapes just in case
      return parsed?.id || parsed?.user?.id || parsed?.data?.id || null;
    } catch {
      return null;
    }
  };
  // Add this function inside your component before the return statement
  const handleBookClick = async (room) => {
    try {
      setRateCheckLoading(true);
      const requestBody = {
        room_pkg_rate_id: room.room_pkg_rate_id,
        api: room.api,
      };
      const userId = getLoggedInUserId();
      const response = await axios.post(
        `${hotelBaseUrl}hotels/raterecheck`,
        requestBody
      );
      // console.log(response, "rateCheckResponse");
      if (response.data.data && response.data.data.isupdated) {
        setSelectedRoomData(room);
        setRateCheckLoading(false);
        setShowModal(true);
      } else {
        setRateCheckLoading(true);
        const additionalPayload = {
          searchId: searchId,
          room_pkg_rate_id: room.room_pkg_rate_id,
          platform: "Web",
          ...(userId && { user_id: userId }), // 👈 include only if present
        };

        const bookingResponse = await axios.post(
          `${apiBookingBaseUrl}book/createBooking`,
          additionalPayload
        );

        const bookingID = bookingResponse?.data?.data?.booking_id;
        navigate(`/HotelBookingDetails/${bookingID}`, {
          state: {
            roomData: room,
            rateCheckData: response.data.data,
          },
        });
      }
    } catch (error) {
      setIsBookingLoading(false);
      if (error.response) {
        if (error.response.status === 400) {
          setErrorMessage(
            error.response.data.message ||
              "An error occurred during rate check. Please try again."
          );
        } else if (error.response.status === 500) {
          setErrorMessage(
            error.response.data.message ||
              "Internal Server Error. Please try again later."
          );
          setRateCheckLoading(false);
        }
        setShowErrorModal(true);
      }
    } finally {
      setIsBookingLoading(false);
    }
  };
  // Add handleContinue function
  const handleContinue = async () => {
    const userId = getLoggedInUserId();
    if (!selectedRoomData) {
      setErrorMessage("Room data not found");
      setShowErrorModal(true);
      setIsBookingLoading(false);
      return;
    }
    const additionalPayload = {
      searchId: searchId,
      room_pkg_rate_id: selectedRoomData.room_pkg_rate_id,
      platform: "Web",
      ...(userId && { user_id: userId }), // 👈 include only if present
    };
    // console.log(additionalPayload, "additionalPayload");

    setShowModal(false);
    setIsBookingLoading(true);

    try {
      setIsBookingLoading(true);
      const bookingResponse = await axios.post(
        `${apiBookingBaseUrl}book/createBooking`,
        additionalPayload
      );

      const bookingID = bookingResponse?.data?.data?.booking_id;
      navigate(`/HotelBookingDetails/${bookingID}`);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "An error occurred during booking. Please try again."
      );
      setShowErrorModal(true);
    } finally {
      setIsBookingLoading(false);
      setShowModal(false);
    }
  };

  // Add these handler functions
  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleErrorCloseModal = () => {
    setShowErrorModal(false);
  };
  // Add near other state declarations
  const [isRulesLoading, setIsRulesLoading] = useState(false);
  const [rulesData, setRulesData] = useState(null);
  // Add with other handler functions
  const handleGetRules = async (room) => {
    try {
      setIsRulesLoading(true);

      const requestBody = {
        room_pkg_rate_id: room.room_pkg_rate_id,
        api: room.api,
        currency_id: currencyId,
      };

      const response = await axios.post(
        `${hotelBaseUrl}hotels/fetchrules`,
        requestBody
      );
      // console.log(response, "rulesResponse");

      if (response.data.data) {
        setRulesData(response.data.data);
      } else {
        setErrorMessage("Unable to fetch room rules");
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error("Error fetching rules:", error);
      setErrorMessage(
        error.response?.data?.message ||
          "An error occurred while fetching room rules"
      );
      setShowErrorModal(true);
    } finally {
      setIsRulesLoading(false);
    }
  };
  const mainImage = selectedHotelData?.hotel?.images?.find(
    (image) => image.main_image === "Y"
  );
  const remainingImages =
    selectedHotelData?.hotel?.images?.filter((image) => image !== mainImage) ||
    [];
  const [roomBreakdown, setRoomBreakDown] = useState(null);
  const openRoomBreakDown = (room) => {
    setRoomBreakDown(room);
    // console.log(roomBreakdown, "Roomi is");
  };
  const iconMapping = {
    "free wifi": GLOBAl.FreeWifi,
    "free self parking": GLOBAl.SelfParking,
    "free valet parking": GLOBAl.ValetParking,
    "free parking": GLOBAl.Parking,
    "room only": GLOBAl.BedOnly,
    "free high-speed internet": GLOBAl.hightSpeedInternet,
    "breakfast buffet": GLOBAl.BreakFast,
    "free welcome drink": GLOBAl.FreeDrink,
    "free water park passes": GLOBAl.SwimmingPool,
    "bed and breakfast": GLOBAl.bedAndBreakfast,
    // Add more mappings as needed
  };
  // Inside your component
  const [hoveredRoomIndex, setHoveredRoomIndex] = useState(null);

  // Handlers for mouse events
  const handleMouseEnter = (index) => {
    setHoveredRoomIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredRoomIndex(null);
  };
  // console.log("Selected Hotel Data:", selectedHotelData);

  return (
    <>
      <main className="hotelListing-page">
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
          <div className="hotelListingPageMain">
            <HotelModifySearch
              setHotelTravelers={setHotelTravelers}
              hotelTravelers={hotelTravelers}
            />
            <div className="hotelListingModBorder"></div>
          </div>
        </section>

        {isLoading ? (
          <div className="hotelLoader">
            <Lottie animationData={hotelLoader} loop autoplay />
          </div>
        ) : error === "NOT_FOUND" ? (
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
            {rateCheckLoading && (
              <div className="hotelLoadingOverlay">
                <Lottie animationData={hotelLoader} loop autoplay />
              </div>
            )}

            {showModal && (
              <div className={`modal-overlay1 ${showModal ? "active" : ""}`}>
                <div className="modal-content11">
                  <button className="modal-close11" onClick={handleCloseModal}>
                    <i className="fas fa-times"></i>
                  </button>
                  <img
                    src={FLIGHTS.FareRepricing}
                    alt="Clock icon"
                    className="modal-icon"
                  />
                  <h2>Your Hotel’s Price Has Been Updated</h2>
                  <p>
                    Due to real time data your hotel’s price has now been
                    updated since the last time you tried to book.
                  </p>
                  <button className="modalButtonGoTo" onClick={handleContinue}>
                    Continue
                  </button>
                </div>
              </div>
            )}

            {showErrorModal && (
              <div
                className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}
              >
                <div className="modal-content11">
                  <button
                    className="modal-close11"
                    onClick={handleErrorCloseModal}
                  >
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

            {isBookingLoading && (
              <div className="hotelLoadingOverlay">
                <Lottie animationData={hotelLoader} loop autoplay />
              </div>
            )}

            <section className="hotelListingMain">
              <div className="hotelDetailBody">
                {selectedHotelData?.hotel?.images?.length > 0 && (
                  <div
                    className="hotelListingDetailHeadImagesRow1 row"
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#hotelDetails"
                    onClick={() => openHotelModal(selectedHotelData)}
                  >
                    <div className="hotelListingDetailHeadImagesLeftCol1 col-md-6">
                      {selectedHotelData?.hotel?.images?.length > 0 ? (
                        <img
                          src={`${
                            selectedHotelData?.RoomsDetails[0]?.api ===
                            "JUNIPER"
                              ? ""
                              : hotelImgURL
                          }${
                            mainImage?.url ||
                            selectedHotelData?.hotel?.images[0]?.url ||
                            HOTELS.hotelListingFallback
                          }`}
                          alt={selectedHotelData?.hotel_name || "Hotel Image"}
                          onError={(e) => {
                            const img = e.target;
                            if (img.src !== HOTELS.hotelListingFallback) {
                              img.onerror = null; // prevent infinite loop
                              img.src = HOTELS.hotelListingFallback;
                            }
                          }}
                          className="img-fluid"
                        />
                      ) : (
                        <img
                          src={HOTELS.hotelListingFallback}
                          alt="No image available"
                          className="img-fluid"
                        />
                      )}
                    </div>
                    <div className="hotelListingDetailHeadImagesRightCol1 col-md-6">
                      <div className="hotelListingDetailHeaderRower row">
                        {remainingImages.length > 0
                          ? remainingImages.slice(0, 4).map((image, index) => (
                              <div
                                key={index}
                                className="hotelListingDetailHeadImagesSubCol1 col-md-6"
                              >
                                <img
                                  src={`${hotelImgURL}${
                                    image.url || HOTELS.hotelListingFallback
                                  }`}
                                  alt={`hoteldetail${index + 1}`}
                                />
                              </div>
                            ))
                          : Array.from({ length: 4 }).map((_, index) => (
                              <div
                                key={index}
                                className="hotelListingDetailHeadImagesSubCol1 col-md-6"
                              >
                                <img
                                  style={{ objectFit: "initial" }}
                                  src={HOTELS.hotelListingFallback}
                                  alt={`fallbackImage${index + 1}`}
                                />
                              </div>
                            ))}
                        {/* {selectedHotelData?.hotel?.images?.length > 0 && (
                          <Link
                            type="button"
                            data-bs-toggle="modal"
                            data-bs-target="#hotelDetails"
                            onClick={() => openHotelModal(selectedHotelData)}
                          >
                            <div className="hotelListingImageCount hotelListingImageCountDetailer">
                              <img src={HOTELS.Gallery} alt="gallery" />
                              <div className="hotelListingImageCountText">
                                {selectedHotelData?.hotel?.images.length}
                              </div>
                            </div>
                          </Link>
                        )} */}
                      </div>
                    </div>
                  </div>
                )}

                <div className="hotelDetailAvailability1">
                  {selectedHotelData?.hotel?.non_refundable ? (
                    <div
                      className={`hotelDetailAvailableLabel1 non-refundable`}
                    >
                      Non Refundable
                    </div>
                  ) : (
                    <div className={`hotelDetailAvailableLabel1 refundable`}>
                      Refundable
                    </div>
                  )}
                  <div
                    className="hotelDetailViewOnMap1"
                    onClick={() => {
                      const element = document.getElementById("hotelDetailMap");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {/* <img src={HOTELS.LOCATIONVECTOR} alt="locationPin3" /> */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.8769 12.9619C12.0312 13.9128 11.1757 14.7134 10.5107 15.2783C10.1785 15.5605 9.89037 15.7879 9.67087 15.9463C9.56216 16.0247 9.46376 16.09 9.38278 16.1387C9.34308 16.1625 9.29888 16.1877 9.25485 16.208C9.23297 16.2181 9.20356 16.2304 9.16989 16.2412C9.14266 16.2499 9.07926 16.2685 8.99899 16.2686C8.91831 16.2686 8.85463 16.2501 8.82712 16.2412C8.79309 16.2302 8.76317 16.2173 8.74118 16.207C8.69709 16.1865 8.65294 16.1617 8.61325 16.1377C8.53226 16.0886 8.43488 16.0215 8.32614 15.9424C8.10672 15.7828 7.8175 15.5555 7.48532 15.2715C6.82044 14.7029 5.96565 13.8971 5.12009 12.9434C4.95417 12.7562 4.78929 12.562 4.62497 12.3633H2.58005L2.50583 12.3691C2.33639 12.3945 2.18907 12.5054 2.12009 12.666L0.194305 17.1592C0.128117 17.3136 0.144819 17.4915 0.237274 17.6318C0.329817 17.772 0.486292 17.8564 0.654266 17.8564H17.3437C17.5117 17.8564 17.6682 17.772 17.7607 17.6318C17.8531 17.4916 17.8698 17.3136 17.8037 17.1592L15.8779 12.666L15.8437 12.6006C15.7536 12.4546 15.5929 12.3633 15.4179 12.3633H13.3886C13.2189 12.5686 13.0484 12.7691 12.8769 12.9619ZM8.99899 0.140625C5.70744 0.140625 2.96204 2.88524 2.96188 6.17676C2.96188 7.23604 3.33079 8.29326 3.85251 9.26172C4.37596 10.2333 5.07013 11.1466 5.76266 11.9277C6.45626 12.71 7.15743 13.3703 7.70309 13.8369C7.97574 14.0701 8.21386 14.2586 8.39548 14.3906C8.48518 14.4558 8.56757 14.5119 8.63669 14.5537C8.67047 14.5742 8.70983 14.5965 8.74997 14.6152C8.76997 14.6245 8.7977 14.6361 8.83005 14.6465C8.85596 14.6548 8.91885 14.6738 8.99899 14.6738C9.0781 14.6738 9.14007 14.6557 9.16599 14.6475C9.19825 14.6372 9.22607 14.6254 9.24606 14.6162C9.28625 14.5976 9.32547 14.575 9.35934 14.5547C9.42859 14.5131 9.51065 14.4574 9.60056 14.3926C9.78224 14.2615 10.0202 14.0754 10.2929 13.8438C10.8389 13.38 11.5404 12.7227 12.2343 11.9424C12.9272 11.1633 13.6218 10.2512 14.1455 9.27734C14.6675 8.30639 15.0351 7.24488 15.0351 6.17676C15.035 2.88533 12.2904 0.14078 8.99899 0.140625ZM8.99802 4.33105C10.0172 4.33105 10.8437 5.15753 10.8437 6.17676C10.8436 7.19588 10.0172 8.02246 8.99802 8.02246C7.97898 8.02234 7.15244 7.1958 7.15231 6.17676C7.15231 5.15761 7.9789 4.33118 8.99802 4.33105Z"
                        fill="var(--primary-color)"
                      />
                    </svg>

                    <span>View On Map</span>
                  </div>
                </div>
                <div className="hotelDetailHotelNamePrice1">
                  <div className="hotelDetailHotelName1">
                    <div className="hotelDetailHotelNameWithStar">
                      <h3>
                        {selectedHotelData?.hotel?.hotel_name || "Hotel Name"}
                      </h3>
                      <div className="rating-stars ratingHotelStar">
                        {Array.from({ length: 5 }, (_, index) => {
                          const rating =
                            parseFloat(selectedHotelData?.hotel?.category) || 0; // Use parseFloat for decimal ratings
                          if (index < Math.floor(rating)) {
                            return (
                              <span
                                key={index}
                                className="fa-solid fa-star"
                                style={{ color: "#ffb700" }}
                              ></span>
                            );
                          } else if (
                            index === Math.floor(rating) &&
                            rating % 1 !== 0
                          ) {
                            // Check for half star
                            return (
                              <span
                                key={index}
                                className="fa-solid fa-star-half-alt"
                                style={{ color: "#ffb700" }}
                              ></span>
                            );
                          } else {
                            return (
                              <span
                                key={index}
                                className="fa-solid fa-star"
                                style={{ color: "gray" }}
                              ></span>
                            );
                          }
                        })}
                      </div>
                      <span
                        className="rating-number"
                        style={{ marginLeft: "8px", color: "black" }}
                      >
                        {/* {hotelData?.rating} */}
                      </span>
                    </div>
                    <div className="hotelLocationMap1" id="About">
                      {/* <img src={HOTELS.LOCATIONVECTOR} alt="locationvector" /> */}
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12.8769 12.9619C12.0312 13.9128 11.1757 14.7134 10.5107 15.2783C10.1785 15.5605 9.89037 15.7879 9.67087 15.9463C9.56216 16.0247 9.46376 16.09 9.38278 16.1387C9.34308 16.1625 9.29888 16.1877 9.25485 16.208C9.23297 16.2181 9.20356 16.2304 9.16989 16.2412C9.14266 16.2499 9.07926 16.2685 8.99899 16.2686C8.91831 16.2686 8.85463 16.2501 8.82712 16.2412C8.79309 16.2302 8.76317 16.2173 8.74118 16.207C8.69709 16.1865 8.65294 16.1617 8.61325 16.1377C8.53226 16.0886 8.43488 16.0215 8.32614 15.9424C8.10672 15.7828 7.8175 15.5555 7.48532 15.2715C6.82044 14.7029 5.96565 13.8971 5.12009 12.9434C4.95417 12.7562 4.78929 12.562 4.62497 12.3633H2.58005L2.50583 12.3691C2.33639 12.3945 2.18907 12.5054 2.12009 12.666L0.194305 17.1592C0.128117 17.3136 0.144819 17.4915 0.237274 17.6318C0.329817 17.772 0.486292 17.8564 0.654266 17.8564H17.3437C17.5117 17.8564 17.6682 17.772 17.7607 17.6318C17.8531 17.4916 17.8698 17.3136 17.8037 17.1592L15.8779 12.666L15.8437 12.6006C15.7536 12.4546 15.5929 12.3633 15.4179 12.3633H13.3886C13.2189 12.5686 13.0484 12.7691 12.8769 12.9619ZM8.99899 0.140625C5.70744 0.140625 2.96204 2.88524 2.96188 6.17676C2.96188 7.23604 3.33079 8.29326 3.85251 9.26172C4.37596 10.2333 5.07013 11.1466 5.76266 11.9277C6.45626 12.71 7.15743 13.3703 7.70309 13.8369C7.97574 14.0701 8.21386 14.2586 8.39548 14.3906C8.48518 14.4558 8.56757 14.5119 8.63669 14.5537C8.67047 14.5742 8.70983 14.5965 8.74997 14.6152C8.76997 14.6245 8.7977 14.6361 8.83005 14.6465C8.85596 14.6548 8.91885 14.6738 8.99899 14.6738C9.0781 14.6738 9.14007 14.6557 9.16599 14.6475C9.19825 14.6372 9.22607 14.6254 9.24606 14.6162C9.28625 14.5976 9.32547 14.575 9.35934 14.5547C9.42859 14.5131 9.51065 14.4574 9.60056 14.3926C9.78224 14.2615 10.0202 14.0754 10.2929 13.8438C10.8389 13.38 11.5404 12.7227 12.2343 11.9424C12.9272 11.1633 13.6218 10.2512 14.1455 9.27734C14.6675 8.30639 15.0351 7.24488 15.0351 6.17676C15.035 2.88533 12.2904 0.14078 8.99899 0.140625ZM8.99802 4.33105C10.0172 4.33105 10.8437 5.15753 10.8437 6.17676C10.8436 7.19588 10.0172 8.02246 8.99802 8.02246C7.97898 8.02234 7.15244 7.1958 7.15231 6.17676C7.15231 5.15761 7.9789 4.33118 8.99802 4.33105Z"
                          fill="var(--primary-color)"
                        />
                      </svg>
                      <span>
                        {selectedHotelData?.hotel?.address ||
                          "Location not available"}
                      </span>
                    </div>
                    {/* <p>1.5 km from Dubai mall</p> */}
                  </div>
                  <div className="hotelDetailHotelPriceStart1">
                    <h6>Start From</h6>
                    <h1>
                      {selectedHotelData?.hotel?.currency}{" "}
                      {selectedHotelData?.hotel?.price}
                    </h1>
                    <div className="hotelDetailHeaderButton">
                      <button onClick={scrollToRooms}>Book Rooms</button>
                    </div>
                  </div>
                </div>

                <div className="hotelSpecificDescription">
                  <h4
                    dangerouslySetInnerHTML={{
                      __html: selectedHotelData?.hotel?.description,
                    }}
                  />
                </div>
                {selectedHotelData?.hotel.facilities.length > 0 && (
                  <div className="hotelDetailPopularAmenitiesCard">
                    <h6>Facilities</h6>
                    <div className="hotelDetailAllAmenities">
                      {selectedHotelData?.hotel?.facilities?.map(
                        (facility, index) => (
                          <div className="hotelDetailAmenity" key={index}>
                            <h5>
                              <img
                                src={HOTELS.GREENTICK}
                                alt="greenTick"
                                className="greenTicker"
                              />{" "}
                              {facility}
                            </h5>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
                <div className="hotelRoomSelectionTable" id="Rooms">
                  <h6>Room Details</h6>
                  <div className="hotelRoomTableContainer">
                    <div className="hotelRoomTableWrapper">
                      <table className="hotelRoomTable">
                        <thead className="hotelRoomTableHeader">
                          <tr>
                            <th>Room Type</th>
                            <th>Number of Guests</th>
                            <th>Number of Rooms</th>
                            <th>Price</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody className="hotelRoomTableContent">
                          {selectedHotelData?.RoomsDetails?.map(
                            (room, index) => {
                              return (
                                <tr
                                  className="hotelRoomTableRow"
                                  key={room.room_pkg_rate_id}
                                >
                                  <td className="hotelRoomTypeDetails">
                                    {room.rooms.map((subRoom, index) => (
                                      <div key={index} className="roomSection">
                                        <div className="hotelRoomTypeDetailsImages">
                                          {/* Promotional Tag */}
                                          {room.promotions &&
                                            room.promotions.length > 0 && (
                                              <div className="promotionTagsRoom">
                                                {room.promotions[0]}{" "}
                                                {/* Display the first promotion */}
                                              </div>
                                            )}
                                          <img
                                            src={HOTELS.roomFallback}
                                            alt={subRoom.room_type}
                                          />
                                          <div
                                            style={{ display: "none" }}
                                            className="hotelListingImageCount"
                                            data-bs-toggle="modal"
                                            data-bs-target="#roomGalleryModal"
                                            onClick={() =>
                                              openRoomModal(subRoom, room)
                                            }
                                          >
                                            <img
                                              src={HOTELS.Gallery}
                                              alt="gallery"
                                            />
                                            <span className="hotelListingImageCountText">
                                              4
                                            </span>
                                          </div>
                                        </div>

                                        <div className="hotelRoomType">
                                          {room.non_refundable === "false" && (
                                            <div className="roomRefundTag">
                                              Refundable
                                            </div>
                                          )}
                                          <h4>{subRoom.room_type}</h4>
                                          <div className="roomDescriptions">
                                            {[
                                              ...new Set(
                                                room.rooms.map(
                                                  (r) => r.description
                                                )
                                              ),
                                            ].map((description, idx) => (
                                              <p key={idx}>{description}</p>
                                            ))}
                                          </div>
                                          {/* Add boarding details here */}
                                          {room.boarding_details &&
                                            room.boarding_details.length >
                                              0 && (
                                              <ul>
                                                {room.boarding_details.map(
                                                  (detail, index) => {
                                                    const normalizedDetail =
                                                      detail
                                                        .trim()
                                                        .toLowerCase();
                                                    const iconsrc =
                                                      iconMapping[
                                                        normalizedDetail
                                                      ]; // Get the icon source from the mapping
                                                    return (
                                                      <li
                                                        key={index}
                                                        className="boardingDetailItem"
                                                      >
                                                        {iconsrc && (
                                                          <img
                                                            src={iconsrc}
                                                            alt={detail}
                                                            className="boardingIcon"
                                                          />
                                                        )}{" "}
                                                        {/* Render the icon if it exists */}
                                                        {detail}
                                                      </li>
                                                    );
                                                  }
                                                )}
                                              </ul>
                                            )}
                                          {/* Add other inclusions here */}
                                          {subRoom.other_inclusions &&
                                            subRoom.other_inclusions.length >
                                              0 && (
                                              <ul className="otherInclusionsList">
                                                {" "}
                                                {/* Add a class for styling */}
                                                {subRoom.other_inclusions.map(
                                                  (inclusion, index) => {
                                                    const normalizedInclusion =
                                                      inclusion
                                                        .trim()
                                                        .toLowerCase();
                                                    const iconsrc =
                                                      iconMapping[
                                                        normalizedInclusion
                                                      ]; // Get the icon source from the mapping
                                                    return (
                                                      <li
                                                        key={index}
                                                        className="boardingDetailItem"
                                                      >
                                                        {iconsrc && (
                                                          <img
                                                            src={iconsrc}
                                                            alt={inclusion}
                                                            className="boardingIcon"
                                                          />
                                                        )}{" "}
                                                        {/* Render the icon if it exists */}
                                                        {inclusion}
                                                      </li>
                                                    );
                                                  }
                                                )}
                                              </ul>
                                            )}
                                        </div>
                                      </div>
                                    ))}
                                  </td>
                                  <td className="hotelRoomGuestCount">
                                    <div className="guestCount">
                                      <p>
                                        {room.rooms.reduce(
                                          (total, subRoom) =>
                                            total + subRoom.no_of_adults,
                                          0
                                        )}{" "}
                                        {room.rooms.reduce(
                                          (total, subRoom) =>
                                            total + subRoom.no_of_adults,
                                          0
                                        ) === 1
                                          ? "Adult"
                                          : "Adults"}
                                        {room.rooms.some(
                                          (subRoom) =>
                                            subRoom.no_of_children > 0
                                        ) &&
                                          `, ${room.rooms.reduce(
                                            (total, subRoom) =>
                                              total + subRoom.no_of_children,
                                            0
                                          )} ${
                                            room.rooms.reduce(
                                              (total, subRoom) =>
                                                total + subRoom.no_of_children,
                                              0
                                            ) === 1
                                              ? "Child"
                                              : "Children"
                                          }`}
                                      </p>
                                    </div>
                                  </td>
                                  <td className="hotelRoomGuestCount">
                                    <div className="totalRooms">
                                      {room.no_of_rooms}{" "}
                                      {room.no_of_rooms === 1
                                        ? "Room"
                                        : "Rooms"}
                                    </div>
                                    <p
                                      className="viewRoomPolicy"
                                      onClick={() => handleGetRules(room)}
                                      data-bs-toggle="modal"
                                      data-bs-target="#exampleModal"
                                    >
                                      View Policy
                                    </p>
                                  </td>
                                  <td className="hotelRoomGuestPrice">
                                    <h3 className="infoIconnerRoom">
                                      {room.currency} {room.price}
                                      <img
                                        src={GLOBAl.InfoIcon}
                                        alt="InfoIcon"
                                        onClick={() => openRoomBreakDown(room)}
                                        data-bs-toggle="modal"
                                        data-bs-target="#hotelBreakdown"
                                        onMouseEnter={() =>
                                          handleMouseEnter(index)
                                        } // Pass the index of the room
                                        onMouseLeave={handleMouseLeave}
                                      />
                                    </h3>
                                    {hoveredRoomIndex === index && (
                                      <div className="priceBreakdownPopup">
                                        <div className="breakDownBorder">
                                          {room?.fare?.components
                                            ?.filter((component) => {
                                              // Filter out supplier price and total, validate component structure
                                              return (
                                                component?.name?.toLowerCase() !==
                                                  "supplierprice" &&
                                                //  component?.name?.toLowerCase() !== 'total' &&
                                                component?.amount != null &&
                                                component?.currency
                                              );
                                            })
                                            .sort((a, b) => {
                                              // Sort included charges first, then non-included charges
                                              if (a.included === b.included)
                                                return 0;
                                              return a.included ? -1 : 1;
                                            })
                                            .map((component, index) => (
                                              <div
                                                className="listingBreakdownMain"
                                                key={index}
                                              >
                                                <div className="listingTaxsName">
                                                  {component.name}{" "}
                                                  {component.included
                                                    ? "(included)"
                                                    : "(Pay at Hotel)"}
                                                </div>
                                                <div className="listingTaxsPrice">
                                                  {component.currency}{" "}
                                                  {Number(
                                                    component.amount
                                                  ).toFixed(2)}
                                                </div>
                                              </div>
                                            ))}
                                        </div>
                                        <div className="listingHotelTotalFare">
                                          <h6>Total</h6>
                                          <h5>
                                            {room?.currency}{" "}
                                            {Number(room?.price).toFixed(2)}
                                          </h5>
                                        </div>
                                      </div>
                                    )}
                                    <p>
                                      {room.currency} {room.price} total for{" "}
                                      {room.no_of_rooms}{" "}
                                      {room.no_of_rooms === 1
                                        ? "room"
                                        : "rooms"}
                                    </p>
                                  </td>
                                  <td className="hotelRoomBookNowBtn">
                                    <button
                                      className="hotelRoombookNowBtn"
                                      onClick={() => handleBookClick(room)}
                                    >
                                      Book
                                    </button>
                                  </td>
                                </tr>
                              );
                            }
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div
                  className="hotelDetailPopularAmenitiesCard hoteldetailMapSection"
                  id="hotelDetailMap"
                >
                  <h6>Find Your Hotel</h6>
                  <div className="hotelDeatilsMapContainer">
                    <iframe
                      src={`https://www.google.com/maps/embed/v1/place?key=${
                        import.meta.env.VITE_API_GOOGLE_MAP
                      }&q=${selectedHotelData?.hotel?.latitude || 0},${
                        selectedHotelData?.hotel?.longitude || 0
                      }&zoom=15`}
                      allowFullScreen
                      title="Hotel Location"
                    ></iframe>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
        <div className="footerPart">
          <Footer />
        </div>
      </main>
      <RoomImageGallery
        selectedRoom={selectedRoom}
        handlePrev={handlePrev}
        handleNext={handleNext}
        activeSlide={activeSlide}
        totalSlides={totalSlides}
        setActiveSlide={setActiveSlide}
        swiperRef={swiperRef}
        Swiper={Swiper}
        SwiperSlide={SwiperSlide}
        Navigation={Navigation}
        getVisibleThumbnails={getVisibleThumbnails}
        handleBookClick={handleBookClick}
      />
      {/* Rules Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog viewRoomPolicyDialog">
          <div className="modal-content viewRoomPolicyContent">
            <div className="modal-header viewRoomPolicyHeader">
              <i
                className="fas fa-times"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body viewRoomPolicyBody">
              <h2 className="viewRoomPolicyTitle">Policies</h2>
              <div className="inquiryFormBorder viewRoomPolicyBorder"></div>

              {isRulesLoading ? (
                <div className="rules-loading-container">
                  <p>Loading Room Policies</p>
                </div>
              ) : rulesData ? (
                <div className="hotelDetailPopularAmenitiesCard">
                  <div className="hotelDetailPoliciesMain">
                    {rulesData.ratePolicy?.checkinTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-in</h6>
                        <p>
                          Check-in time starts at{" "}
                          {rulesData.ratePolicy.checkinTime}
                        </p>
                      </div>
                    )}
                    {rulesData.ratePolicy?.checkoutTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-out</h6>
                        <p>
                          Check-out time is {rulesData.ratePolicy.checkoutTime}
                        </p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.checkinEndTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-in End Time</h6>
                        <p>
                          Check-in End time is{" "}
                          {rulesData.ratePolicy.checkinEndTime}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="hotelDetailPoliciesMain">
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                      <h6>Cancellation Policy</h6>
                      {rulesData.cancellation_rules?.statusText && (
                        <p className="cancellation-status">
                          {rulesData.cancellation_rules.statusText}
                        </p>
                      )}
                      {rulesData.cancellation_rules
                        ?.noCancellationFeeMessage && (
                        <p>
                          {
                            rulesData.cancellation_rules
                              .noCancellationFeeMessage
                          }
                        </p>
                      )}
                      {rulesData.cancellation_rules?.amount_type && (
                        <p>
                          <strong>Amount Type: </strong>
                          {rulesData.cancellation_rules.amount_type
                            ? rulesData.cancellation_rules.amount_type
                                .charAt(0)
                                .toUpperCase() +
                              rulesData.cancellation_rules.amount_type
                                .slice(1)
                                .toLowerCase()
                            : ""}
                        </p>
                      )}
                    </div>
                    {/* <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                      <h6>Under Cancellation</h6>
                      <p>
                        {rulesData?.cancellation_rules?.underCancellation
                          ? "Yes"
                          : "No"}
                      </p>
                    </div> */}
                  </div>

                  {rulesData?.ratePolicy?.remarks && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Remarks</h6>
                      <div
                        className="viewRoomPolicyRemarks"
                        dangerouslySetInnerHTML={{
                          __html: rulesData.ratePolicy.remarks,
                        }}
                      />
                    </div>
                  )}
                  {rulesData?.ratePolicy?.comments && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Comments</h6>
                      <div
                        className="viewRoomPolicyRemarks"
                        dangerouslySetInnerHTML={{
                          __html: rulesData.ratePolicy.comments,
                        }}
                      />
                    </div>
                  )}
                  {rulesData?.ratePolicy?.paxComments && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Pax Comments</h6>
                      <div className="viewRoomPolicyRemarks">
                        {rulesData?.ratePolicy?.paxComments}
                      </div>
                    </div>
                  )}
                  <div className="hotelDetailPoliciesMain">
                    {rulesData?.ratePolicy?.promotions &&
                    rulesData.ratePolicy.promotions.length > 0 ? (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Promotions</h6>
                        <p>{rulesData.ratePolicy.promotions}</p>
                      </div>
                    ) : (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Promotions</h6>
                        <p>N/A</p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.boardType && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Board Type</h6>
                        <p>{rulesData.ratePolicy.boardType}</p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.mandatoryTaxNote && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Mandatory Tax Note</h6>
                        <p>{rulesData.ratePolicy.mandatoryTaxNote}</p>
                      </div>
                    )}
                  </div>
                  {rulesData?.ratePolicy?.mealplan && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Meal Plan</h6>
                      <div className="viewRoomPolicyRemarks">
                        {rulesData?.ratePolicy?.mealplan}
                      </div>
                    </div>
                  )}
                  {rulesData?.fare && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Rate Information</h6>
                      <p>
                        Base Price: {rulesData.fare.currency}{" "}
                        {rulesData.fare.basePrice}
                      </p>
                      <p>
                        Price Per Night: {rulesData?.fare.currency}{" "}
                        {rulesData.fare.pricePerNight}
                      </p>
                      {rulesData?.fare.components?.map((component, index) => (
                        <p key={index}>
                          {component.name}: {component.currency}{" "}
                          {component.amount}
                          <strong>
                            {component.included
                              ? " (Included)"
                              : " (Pay At Hotel)"}
                          </strong>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="no-rules-message">
                  <p>No policy information available for this room.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <HotelDetailImageGalleryFullScreen
        selectedHotel={selectedHotelData}
        handlePrev={handlePrev}
        handleNext={handleNext}
        activeSlide={activeSlide}
        setActiveSlide={setActiveSlide}
        swiperRef={swiperRef}
        Swiper={Swiper}
        SwiperSlide={SwiperSlide}
        Navigation={Navigation}
        getVisibleThumbnails={getVisibleThumbnails}
        scrollToRooms={scrollToRooms}
      />
    </>
  );
};

export default HotelDetails;
