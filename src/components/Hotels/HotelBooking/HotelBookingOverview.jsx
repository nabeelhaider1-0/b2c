/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Navbar from "../../navbar/Navbar";
import "./HotelBookingPaymentDetails.css";
import "react-datepicker/dist/react-datepicker.css";
import Footer from "../../footer/Footer";
import HotelBookingPopups from "./HotelBookingPopUps";
import { HOTELS } from "../../../config/constants";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import hotelLoader from "../../../assets/animation/hotelLoader.json";
const HotelBookingOverview = () => {
  const apiBookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;
  const { bookingId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotelData, setSelectedHotelData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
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
  const getBookingDetails = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${apiBookingBaseUrl}book/getBookingDetails/${bookingId}`,
        {
          params: {
            currency_id: currencyId,
          },
        }
      );

      if (response.data.statusCode === 200) {
        setSelectedHotelData(response.data.data);
      } else if (response.data.statusCode === 404) {
        console.log("Booking not found");
        setSelectedHotelData(null);
      } else {
        console.log(response.data.message || "Failed to fetch hotel details");
        setSelectedHotelData(null);
      }
    } catch (error) {
      console.error("Error fetching hotel details:", error);
      setSelectedHotelData(null);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (bookingId && currencyId) {
      getBookingDetails();
    }
  }, [bookingId, currencyId]);
  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  // Cancel Booking APi
  const handleCancelBooking = async () => {
    setLoading(true);
    setError(null); // Reset error state
    setSuccessMessage(null); // Reset success message state

    try {
      const bookingId = selectedHotelData.booking_id,
        response = await axios.delete(
          `${apiBookingBaseUrl}book/cancelOrder/3/${bookingId}`
        );

      // Handle success response
      // console.log("Booking canceled successfully:", response.data);
      setSuccessMessage("Booking canceled successfully!"); // Set success message
      // Optionally, you can close the modal or show a success message here
      // Refresh the page after 3 seconds
      setTimeout(() => {
        getBookingDetails();
      }, 1000);
    } catch (err) {
      setError("Failed to cancel booking. Please try again."); // Set error message
      console.error("Error canceling booking:", err);
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  // const handleDownloadPDF = () => {
  //   const element = document.querySelector(".hotelBookingDetailsMainer");

  //   if (element) {
  //     const opt = {
  //       margin: 1,
  //       filename: `Hotel_Booking_GH79873292398.pdf`,
  //       image: { type: "jpeg", quality: 0.98 },
  //       html2canvas: {
  //         scale: 2,
  //         logging: true,
  //         dpi: 192,
  //         letterRendering: true,
  //         useCORS: true,
  //       },
  //       jsPDF: {
  //         unit: "mm",
  //         format: "a4",
  //         orientation: "portrait",
  //         compress: false,
  //         putOnlyUsedFonts: true,
  //       },
  //       enableLinks: true,
  //       pagebreak: { mode: "avoid-all" },
  //       enableTextSelection: true, // Add this line
  //     };

  //     element.classList.add("printing");

  //     html2pdf()
  //       .set(opt)
  //       .from(element)
  //       .save()
  //       .then(() => {
  //         element.classList.remove("printing");
  //       });
  //   }
  // };

  // Put this near your other constants (top of the component/file)

  const pageRef = useRef(null);
  const buttonDivRef = useRef(null);
  const LOGO_URL = "/companylogo.png";
  const handleDownloadPDF = async () => {
    const element = pageRef.current;
    if (!element) return;

    // Hide buttons while capturing
    buttonDivRef.current?.classList.add("hide-for-pdf");
    element.classList.add("pdf-canvas");

    // Capture DOM
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: "#FFFFFF",
      width: element.scrollWidth,
      height: element.scrollHeight,
      scrollX: 0,
      scrollY: 0,
    });

    // Restore UI
    element.classList.remove("pdf-canvas");
    buttonDivRef.current?.classList.remove("hide-for-pdf");

    const imgData = canvas.toDataURL("image/png", 1.0);

    // Create PDF
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // --- Header band + divider ---
    const headerHeight = 24; // space reserved for header
    pdf.setLineWidth(0.2);
    pdf.line(10, headerHeight, pdfWidth - 10, headerHeight);

    // Load and draw logo (keep aspect ratio, don’t block save if it fails)
    try {
      const toDataURL = (url) =>
        fetch(url, { mode: "cors" })
          .then((r) => r.blob())
          .then(
            (blob) =>
              new Promise((res, rej) => {
                const fr = new FileReader();
                fr.onload = () => res(fr.result);
                fr.onerror = rej;
                fr.readAsDataURL(blob);
              })
          );

      const logoDataUrl = await Promise.race([
        toDataURL(LOGO_URL),
        new Promise((_, rej) =>
          setTimeout(() => rej(new Error("logo-timeout")), 1500)
        ),
      ]);

      const imgEl = new Image();
      imgEl.src = logoDataUrl;
      await new Promise((res, rej) => {
        imgEl.onload = res;
        imgEl.onerror = rej;
      });

      // Keep aspect ratio within a max box
      const pxW = imgEl.naturalWidth || imgEl.width;
      const pxH = imgEl.naturalHeight || imgEl.height;
      const aspect = pxW / pxH;

      const maxWmm = 32; // <-- change to make logo wider
      const maxHmm = 16; // <-- change to make logo taller
      let drawW = maxWmm;
      let drawH = drawW / aspect;
      if (drawH > maxHmm) {
        drawH = maxHmm;
        drawW = drawH * aspect;
      }

      const logoX = 12; // left padding
      const logoY = (headerHeight - drawH) / 2; // vertically centered
      pdf.addImage(logoDataUrl, "PNG", logoX, logoY, drawW, drawH);
    } catch {
      pdf.setFontSize(12);
      pdf.text("Hotel Booking Confirmation", 12, 12);
    }

    // --- Content below header ---
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(
      pdfWidth / imgWidth,
      (pdfHeight - (headerHeight + 6)) / imgHeight
    );

    const x = 0;
    const y = headerHeight + 6;
    const width = imgWidth * ratio;
    const height = imgHeight * ratio;

    pdf.addImage(imgData, "PNG", x, y, width, height);

    pdf.save(`HotelBooking-${bookingId}`);
  };

  return (
    <>
      <main className="hotelListing-page">
        <>
          {isLoading && (
            <div className="hotelLoadingOverlay">
              <Lottie animationData={hotelLoader} loop autoplay />
            </div>
          )}
        </>
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
        </section>
        <section className="hotelBookingDetailsMainer" ref={pageRef}>
          <div className="flightBookingDetailsMain">
            <div className="flightBookingPassengersDetailsCardNew">
              <div className="flightBookingDetailsHeadingNew">
                <h5>ID- {selectedHotelData?.booking_id}</h5>
                <span>
                  {/* <span className="hotelBookingID">
                    <strong>Hotel Booking ID:</strong>{" "}
                    {selectedHotelData?.hotel_booking_id}
                  </span> */}
                  <strong> Booking Date:</strong>{" "}
                  {selectedHotelData?.booking_timestamps?.date &&
                    new Date(
                      selectedHotelData?.booking_timestamps?.date
                    ).toLocaleDateString("en-US", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  {/* <strong> | Booking Time: </strong>
                  {selectedHotelData?.booking_timestamps?.time &&
                    selectedHotelData?.booking_timestamps?.time.substring(0, 5)} */}
                </span>
              </div>

              <div className="hotelBookingdetailsHead">
                <div className="hotelBookingCancellationdetails">
                  <div className="overviewRefundTager">
                    <h3>Booking Details</h3>
                    {selectedHotelData?.hotelinfo?.searchedRoomDetails
                      ?.non_refundable === "false" && (
                      <div className="hotelDetailAvailableLabel1 refundable">
                        Refundable
                      </div>
                    )}
                    {selectedHotelData?.hotelinfo?.searchedRoomDetails
                      ?.non_refundable === "true" && (
                      <div className="hotelDetailAvailableLabel1 non-refundable">
                        Non Refundable
                      </div>
                    )}
                  </div>
                  {/* {selectedHotelData?.hotelinfo?.searchedRoomDetails?.api ===
                    "GRN" && (
                    <>
                      {selectedHotelData?.booking_status !== "cancelled" && (
                        <h4
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#hotelBookingCancellation"
                        >
                          Cancel Booking
                        </h4>
                      )}
                    </>
                  )} */}
                </div>

                <h2>Hotel Details</h2>
                <div className="guestTravelersHotel">
                  <h3>Guests</h3>
                  <h3>
                    {(() => {
                      const adultCount =
                        selectedHotelData?.passengers?.filter(
                          (p) => p.PassengerType === "AD"
                        ).length || 0;
                      const childCount =
                        selectedHotelData?.passengers?.filter(
                          (p) => p.PassengerType === "CD"
                        ).length || 0;

                      return `${adultCount} ${
                        adultCount === 1 ? "Adult" : "Adults"
                      }${
                        childCount > 0
                          ? `, ${childCount} ${
                              childCount === 1 ? "Child" : "Children"
                            }`
                          : ""
                      }`;
                    })()}
                  </h3>
                </div>
                <div className="hotelPaymentDetailFullDetail">
                  <img
                    src={
                      selectedHotelData?.hotelinfo?.searchHotelDetails?.images?.find(
                        (img) => img.main_image === "Y"
                      )?.url
                        ? `${
                            selectedHotelData?.hotelinfo?.searchHotelDetails
                              ?.type === "JUNIPER"
                              ? ""
                              : hotelImgURL
                          }${
                            selectedHotelData.hotelinfo.searchHotelDetails.images.find(
                              (img) => img.main_image === "Y"
                            ).url
                          }`
                        : HOTELS.hotelListingFallback
                    }
                    alt="hotelPayment"
                    onError={(e) => {
                      const img = e.target;
                      if (img.src !== HOTELS.hotelListingFallback) {
                        img.onerror = null; // prevent infinite loop
                        img.src = HOTELS.hotelListingFallback;
                      }
                    }}
                  />
                  <div className="hotelNameAddressAmenity">
                    <h5>
                      {selectedHotelData?.hotelinfo?.searchHotelDetails
                        ?.hotel_name || "N/A"}
                    </h5>
                    <p>
                      {selectedHotelData?.hotelinfo?.searchHotelDetails
                        ?.hotel_address || "N/A"}
                    </p>
                    {/* Map through all rooms */}
                    {selectedHotelData?.hotelinfo?.searchedRoomDetails?.rooms?.map(
                      (room, index) => (
                        <div key={index} className="room-details">
                          <h6>
                            Room {index + 1}:{" "}
                            {room.room_type || "Standard Room"}
                            {room.description && ` - ${room.description}`}
                          </h6>
                          <p>
                            {room.no_of_adults} Adult
                            {room.no_of_adults > 1 ? "s" : ""}
                            {room.no_of_children > 0 &&
                              `, ${room.no_of_children} Child${
                                room.no_of_children > 1 ? "ren" : ""
                              }`}
                          </p>
                        </div>
                      )
                    )}

                    <ul>
                      {selectedHotelData?.hotelinfo?.searchedRoomDetails?.boarding_details?.map(
                        (detail, index) => (
                          <li key={index}>{detail}</li>
                        )
                      )}
                    </ul>
                  </div>
                  <div className="hotelPaymentCheckInOut">
                    <h4>Check In</h4>
                    <h3>
                      {" "}
                      {selectedHotelData?.hotelinfo?.searchHotelDetails
                        ?.checkIn &&
                        new Date(
                          selectedHotelData.hotelinfo.searchHotelDetails.checkIn
                        ).toLocaleDateString("en-US", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                    </h3>
                  </div>
                  <div className="hotelPaymentCheckInOut">
                    <h4>Check Out</h4>
                    <h3>
                      {selectedHotelData?.hotelinfo?.searchHotelDetails
                        ?.checkOut &&
                        new Date(
                          selectedHotelData.hotelinfo.searchHotelDetails.checkOut
                        ).toLocaleDateString("en-US", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="hotelPaymentStatus">
                <h5>Booked By</h5>
                <div className="hotePaymentNameAddressMain">
                  <div className="hotePaymentNameAddress">
                    <p>
                      {selectedHotelData?.passengers?.find(
                        (p) => p.guest_type === "holder"
                      )?.PassengerFirstName || ""}{" "}
                      {selectedHotelData?.passengers?.find(
                        (p) => p.guest_type === "holder"
                      )?.PassengerLastName || ""}
                    </p>
                    <p>{selectedHotelData?.contact?.email || "N/A"}</p>
                    <p>
                      {(selectedHotelData?.contact?.countryCode || "") +
                        (selectedHotelData?.contact?.phoneNumber || "")}
                    </p>
                  </div>
                  <div className="hotePaymentNameAddressStatus">
                    <h4>Status</h4>
                    {selectedHotelData?.booking_status === "cancelled" ? (
                      <h3 style={{ color: "red" }}>
                        {selectedHotelData?.booking_status
                          .charAt(0)
                          .toUpperCase() +
                          selectedHotelData?.booking_status
                            .slice(1)
                            .toLowerCase() || "N/A"}
                      </h3>
                    ) : (
                      <h3>
                        {selectedHotelData?.booking_status
                          .charAt(0)
                          .toUpperCase() +
                          selectedHotelData?.booking_status
                            .slice(1)
                            .toLowerCase() || "N/A"}
                      </h3>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flightBookingDetailsMain">
            <div className="flightBookingPassengersDetailsCardNew flightBookingPassengersDetailsCardNewer">
              <div className="fareDetailsSection">
                <div className="fareDetailsSectionHeading">
                  <h5>Fare Details</h5>
                  <h5>Amount ({selectedHotelData?.currency})</h5>
                </div>
                <div className="fareBreakdown">
                  {/* Calculate number of nights */}
                  {(() => {
                    const checkIn = new Date(
                      selectedHotelData?.hotelinfo?.searchHotelDetails?.checkIn
                    );
                    const checkOut = new Date(
                      selectedHotelData?.hotelinfo?.searchHotelDetails?.checkOut
                    );
                    const nights = Math.ceil(
                      (checkOut - checkIn) / (1000 * 60 * 60 * 24)
                    );
                    const pricePerNight =
                      selectedHotelData?.hotelinfo?.searchedRoomDetails
                        ?.price_per_night || 0;

                    return (
                      <div className="fareRow">
                        <span>
                          {nights} x Nights ({selectedHotelData?.currency}{" "}
                          {pricePerNight?.toFixed(2)})
                        </span>
                        <span>
                          {selectedHotelData?.currency}{" "}
                          {(nights * pricePerNight)?.toFixed(2)}
                        </span>
                      </div>
                    );
                  })()}
                  {/* 
                  {selectedHotelData?.hotelinfo?.searchedRoomDetails?.boarding_details?.map(
                    (detail, index) => (
                      <div key={index} className="fareRow">
                        <span>{detail}</span>
                        <span>Included</span>
                      </div>
                    )
                  )} */}
                  {selectedHotelData?.hotelinfo?.searchedRoomDetails?.fare?.components
                    ?.filter((component) => component.name !== "SupplierPrice") // 👈 filter out SupplierPrice
                    .map((component, index) => (
                      <div key={index} className="fareRow">
                        <span>{component.name}</span>
                        <span>
                          {component.included
                            ? `${component.currency} ${component.amount.toFixed(
                                2
                              )} (Included)`
                            : `${component.currency} ${component.amount.toFixed(
                                2
                              )} (Pay at Hotel)`}
                        </span>
                      </div>
                    ))}

                  <div className="fareRowBorderNer"></div>
                  <div className="fareRow">
                    <span>Total</span>
                    <span>
                      {selectedHotelData?.currency}{" "}
                      {Number(selectedHotelData?.amount)?.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="fareRowBorderNer"></div>
              <div className="fareDetailsSection">
                <div className="fareDetailsSectionHeading">
                  <h5>Payment Details</h5>
                  <h5>Amount ({selectedHotelData?.currency})</h5>
                </div>
                <div className="fareBreakdown">
                  <div className="fareRow">
                    <span>Mode of Payment</span>
                    <span>
                      {selectedHotelData?.transactions?.[0]?.paymentMethod
                        ?.cardBrand &&
                        selectedHotelData.transactions[0].paymentMethod.cardBrand
                          .charAt(0)
                          .toUpperCase() +
                          selectedHotelData.transactions[0].paymentMethod.cardBrand.slice(
                            1
                          )}
                    </span>
                  </div>
                  <div className="fareRow">
                    <span>Card Number</span>
                    <span>
                      {selectedHotelData?.transactions?.[0]?.paymentMethod
                        ?.cardBrand
                        ? `**** ******** ${selectedHotelData?.transactions?.[0]?.paymentMethod?.cardLastFour}`
                        : "N/A"}
                    </span>
                  </div>
                  <div className="fareRow">
                    <span>Status</span>
                    <span className="statusCreditcard">
                      {selectedHotelData?.transactions?.[0]?.state
                        ? selectedHotelData.transactions[0].state
                            .charAt(0)
                            .toUpperCase() +
                          selectedHotelData.transactions[0].state.slice(1)
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flightBookingDetailsMain">
            <div className="flightBookingPassengersDetailsCardNew flightBookingPassengersDetailsCardNewer">
              <div className="fareDetailsSection">
                <div className="raterPlaner">
                  <Link to="/terms&Conditions" target="_blank">
                    <h5
                    // type="button"
                    // data-bs-toggle="modal"
                    // data-bs-target="#exampleModal1"
                    >
                      Terms and Conditions
                    </h5>
                  </Link>
                  <Link to="/privacyPolicy" target="_blank">
                    <h5
                    // type="button"
                    // data-bs-toggle="modal"
                    // data-bs-target="#exampleModal11"
                    >
                      Privacy Policy
                    </h5>
                  </Link>
                </div>
                <div className="fareRowBorderNer"></div>
                <div className="hotelSocialContacts">
                  <div className="hotelSocialContactsElements">
                    <i className="fa-solid fa-globe"></i>
                    <a href="https://www.escapra.com/" target="_blank">
                      www.escapra.com
                    </a>
                  </div>
                  <div className="hotelSocialContactsElements">
                    <i className="fa-solid fa-phone"></i>
                    <a href="tel:+97313302122">+973 13302122</a>
                  </div>
                  <div className="hotelSocialContactsElements">
                    <i className="fa-solid fa-envelope"></i>
                    <a href="mailto:support@escapra.com">support@escapra.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="FlightDetailsEndingDiv FlightDetailsEndingDiver1 FlightDetailsEndingDiverHotel"
            ref={buttonDivRef}
          >
            <button onClick={handleDownloadPDF}>Download PDF</button>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
      <HotelBookingPopups
        selectedHotelData={selectedHotelData}
        loading={loading}
        error={error}
        successMessage={successMessage}
        handleCancelBooking={handleCancelBooking}
      />
    </>
  );
};
export default HotelBookingOverview;
