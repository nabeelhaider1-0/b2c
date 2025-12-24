/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useLayoutEffect, useState } from "react";
import "./StaticPackagesDetails.css";
import { Link, useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import Lottie from "lottie-react";
import umrahLoader from "../../../../assets/animation/Umrah Loader1.json";
import { GLOBAl, HOTELS } from "../../../../config/constants";
import Navbar from "../../../navbar/Navbar";
import Footer from "../../../footer/Footer";
import PacakagesInclusion from "./PacakagesInclusion";
import OutboundInbound from "./OutboundInbound";
import UmrahStaticIternerary from "./UmrahStaticIternerary";
import TraverlersCountDropdown from "./TraverlersCountDropdown";

const StaticPackagesDetails = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  // 🔹 Dummy loading: hide after 3 seconds
  useEffect(() => {
    setIsLoading(true); // show loader only on mount
    const t = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);
  useLayoutEffect(() => {
    const aboutBgElements =
      document.getElementsByClassName("hotelListing-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const navigate = useNavigate();
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showTravellersModal, setShowTravellersModal] = useState(false);
  // 1) Click "Book Now" → just open the popup
  const handleBookNow = () => {
    setShowTravellersModal(true);
  };
  // 2) Popup "Continue" → close popup, show loader, then navigate
  const handleTravellersContinue = () => {
    setShowTravellersModal(false);
    setBookingLoading(true);
    const t = setTimeout(() => {
      setBookingLoading(false);
      navigate("/StaticPackagesCheckout");
    }, 3000);
    // optional: cleanup if component unmounts early
    return () => clearTimeout(t);
  };
  // 3) Popup close (X or outside)
  const handleTravellersClose = () => setShowTravellersModal(false);
  return (
    <>
      <main className="hotelListing-page">
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
        </section>
        {showTravellersModal && (
          <div
            className={`modal-overlay1 ${showTravellersModal ? "active" : ""}`}
          >
            <div className="modal-content11 umrahModelTravelers">
              <button className="modal-close11" onClick={handleTravellersClose}>
                <i className="fas fa-times"></i>
              </button>

              <svg
                width="86"
                height="86"
                viewBox="0 0 86 86"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_16745_47212)">
                  <path
                    d="M74.1763 63.581V52.0591C74.1724 48.2262 71.0662 45.12 67.233 45.1154H57.4494C57.9486 44.1978 58.3687 43.2394 58.705 42.2505L59.0514 42.2298C59.0867 42.2317 59.1221 42.2329 59.1583 42.2329C62.2491 42.2352 64.7556 39.7317 64.7579 36.6416C64.7586 35.8044 64.5714 34.9777 64.2101 34.2225C63.8489 33.4673 63.3227 32.8027 62.6705 32.2779C62.911 31.3225 63.1052 30.3561 63.2521 29.3819L67.1257 29.1966C67.7369 29.1654 68.3228 28.9424 68.8003 28.5595C69.2777 28.1765 69.6224 27.6529 69.7855 27.063C69.9486 26.4731 69.9218 25.8468 69.709 25.273C69.4961 24.6991 69.108 24.2069 68.5996 23.866L61.1335 18.8599C60.8309 17.6105 60.3892 15.7909 59.9198 13.8699L59.9194 13.8672L59.6338 12.6997C57.6101 4.43507 57.6101 4.43507 57.1496 4.13329C55.2301 2.87734 47.6924 1.44531 43 1.44531C38.3076 1.44531 30.7695 2.87695 28.8504 4.13329C28.3899 4.43507 28.3899 4.43507 26.3662 12.6997C25.8639 14.7525 25.364 16.8059 24.8665 18.8599L17.4004 23.866C16.8923 24.207 16.5043 24.6993 16.2916 25.273C16.0789 25.8468 16.0522 26.473 16.2153 27.0628C16.3784 27.6526 16.723 28.1761 17.2002 28.5591C17.6775 28.9421 18.2632 29.1651 18.8743 29.1966L22.7479 29.3819C22.8944 30.3615 23.0912 31.3272 23.3295 32.2779C20.9218 34.2154 20.5405 37.7376 22.4776 40.1454C23.0025 40.7977 23.6671 41.3238 24.4224 41.6851C25.1777 42.0464 26.0045 42.2336 26.8418 42.2329C26.8894 42.2329 26.9359 42.2306 26.9794 42.2271C27.029 42.2259 27.0786 42.2213 27.1278 42.214L27.1593 42.209C27.4981 43.2126 27.9229 44.1849 28.4291 45.1154H18.7667C14.9338 45.1192 11.8276 48.2258 11.823 52.0591V63.5814C7.29124 69.3575 5 76.8175 5 85.8449C5 86.1507 5.12151 86.4441 5.3378 86.6604C5.55408 86.8767 5.84743 86.9982 6.15331 86.9982H79.8467C80.1526 86.9982 80.4459 86.8767 80.6622 86.6604C80.8785 86.4441 81 86.1507 81 85.8449C81 76.8175 78.7088 69.3572 74.1763 63.581ZM43 62.8217C48.9126 62.8217 53.1979 59.7608 54.9137 54.3741C55.5223 54.5248 56.1301 54.6901 56.7371 54.8708C54.4574 61.3524 49.6162 64.9035 42.9996 64.9035C36.3831 64.9035 31.5423 61.3524 29.2626 54.8704C29.8688 54.6905 30.4766 54.5248 31.0859 54.3737C32.8017 59.7609 37.087 62.8214 42.9996 62.8214L43 62.8217ZM43 60.5151C40.1513 60.5151 35.2728 59.6178 33.348 53.8686C34.2929 53.6902 35.2671 53.5468 36.257 53.4238C38.6882 54.9785 41.1124 55.8592 42.937 55.8592C44.7669 55.8592 47.2004 54.9731 49.6388 53.4107C50.6653 53.5361 51.6737 53.6841 52.6517 53.869C50.7272 59.6178 45.8483 60.5151 43 60.5151ZM42.937 53.553C38.6643 53.553 28.6129 46.6177 28.6129 37.1245L28.5821 29.6614L42.2792 30.3176C42.7595 30.3408 43.2406 30.3408 43.7208 30.3176L57.4064 29.6622L57.2614 37.1291C57.2614 46.617 47.2096 53.5526 42.9373 53.5526L42.937 53.553ZM59.3124 39.9197C59.4808 39.0067 59.5661 38.0802 59.5677 37.1518L59.6407 33.3797C60.4499 33.4987 61.1857 33.9149 61.7045 34.547C62.2234 35.1792 62.4882 35.982 62.4472 36.7988C62.4062 37.6156 62.0624 38.3879 61.4828 38.9649C60.9032 39.5419 60.1294 39.8823 59.3124 39.9197ZM60.5549 31.2168C60.2699 31.1417 59.9794 31.0894 59.6861 31.0604L59.7149 29.5515L60.8963 29.4949C60.8002 30.0743 60.6864 30.6479 60.5549 31.2168ZM28.1219 15.2312L41.7694 14.0871C42.6188 14.0158 43.4727 14.0158 44.3221 14.0871L57.8758 15.2231C58.1272 16.2534 58.3655 17.2337 58.5728 18.0872L44.2583 16.8877C43.4209 16.8181 42.5791 16.8181 41.7417 16.8877L27.4273 18.0876C27.6583 17.1353 27.8899 16.1832 28.1219 15.2312ZM30.447 5.88517C32.3192 5.02518 38.5848 3.75155 43 3.75155C47.4153 3.75155 53.68 5.02518 55.553 5.88517C55.8263 6.89431 56.5172 9.6734 57.2983 12.86L44.5143 11.7886C43.537 11.7071 42.5545 11.7071 41.5772 11.7886L28.6994 12.8681C29.4813 9.67802 30.1733 6.8947 30.447 5.88517ZM18.985 26.8927C18.8583 26.89 18.736 26.8454 18.6373 26.7658C18.5386 26.6862 18.4691 26.5762 18.4395 26.4529C18.4005 26.3297 18.4034 26.197 18.4479 26.0756C18.4923 25.9542 18.5758 25.851 18.6852 25.7821L26.6046 20.4715L41.9343 19.1867C42.6435 19.1273 43.3565 19.1273 44.0657 19.1867L59.3951 20.4715L67.3148 25.7817C67.4242 25.8506 67.5075 25.9539 67.5519 26.0753C67.5963 26.1966 67.5992 26.3293 67.5601 26.4525C67.4998 26.7062 67.2756 26.8869 67.015 26.8923L43.6105 28.0133C43.2049 28.0325 42.7939 28.0325 42.3899 28.0133L18.985 26.8927ZM25.1033 29.4949L26.2751 29.5511L26.2812 31.0619C25.9988 31.0921 25.7192 31.1439 25.4447 31.2168C25.3129 30.6465 25.199 30.0725 25.1033 29.4949ZM23.5483 36.6332C23.5497 35.856 23.8257 35.1043 24.3275 34.5109C24.8293 33.9175 25.5247 33.5205 26.2909 33.3901L26.3062 37.1291C26.3078 38.0625 26.3939 38.9936 26.563 39.912C25.7414 39.8417 24.9761 39.466 24.4179 38.859C23.8598 38.2519 23.5495 37.4578 23.5483 36.6332ZM17.282 61.2686V84.6916H7.32123C7.56919 74.6754 11.0672 66.7092 17.282 61.2686ZM26.1525 84.6916H19.5894V54.2453H26.1528L26.1525 84.6916ZM26.342 51.9391H19.3995C18.8382 51.9398 18.3001 52.1631 17.9032 52.56C17.5064 52.9569 17.2831 53.4949 17.2824 54.0562V58.24C16.9182 58.513 16.5604 58.7942 16.209 59.0835C15.4866 59.6828 14.7928 60.3159 14.13 60.9807V52.0591C14.1331 49.4991 16.2071 47.4247 18.7671 47.422H29.8857C30.9771 48.9187 32.2403 50.2823 33.6494 51.4847C33.0016 51.597 32.3665 51.7269 31.7368 51.8634C31.7087 51.8672 31.6814 51.8672 31.6537 51.8734C31.4281 51.9226 31.2016 51.9772 30.9756 52.031C30.7453 52.0848 30.5154 52.1417 30.2852 52.2001C29.5367 52.3861 28.7934 52.5924 28.0562 52.8187C27.8606 52.5467 27.6032 52.325 27.3052 52.172C27.0071 52.0191 26.677 51.9395 26.342 51.9391ZM28.4591 58.7213C31.445 64.1696 36.5592 67.2097 42.9996 67.2097C49.4401 67.2097 54.5546 64.1696 57.5405 58.7217V84.6916H28.4591V58.7213ZM66.4106 84.6916H59.8475V54.2453H66.4114L66.4106 84.6916ZM66.6006 51.9391H59.6576C59.3227 51.9395 58.9926 52.0194 58.6945 52.1723C58.3965 52.3252 58.1391 52.5468 57.9434 52.8187C57.2053 52.5919 56.4611 52.3853 55.7118 52.199C55.4838 52.1413 55.2562 52.0856 55.0286 52.0321C54.8011 51.9783 54.5735 51.9233 54.3463 51.8738C54.3163 51.8672 54.2871 51.8672 54.2571 51.8634C53.5898 51.7168 52.9195 51.5849 52.2465 51.4678C53.6484 50.2696 54.9055 48.9118 55.9924 47.422H67.2326C69.7925 47.4251 71.8666 49.4995 71.8696 52.0591V60.9803C71.2061 60.3164 70.5124 59.6835 69.7906 59.0835C69.4393 58.7943 69.0816 58.5131 68.7177 58.24V54.0562C68.717 53.4949 68.4938 52.9567 68.0969 52.5597C67.7 52.1628 67.1619 51.9398 66.6006 51.9391ZM68.7177 84.6916V61.269C74.9328 66.7095 78.4308 74.6758 78.6788 84.6916H68.7177Z"
                    fill="var(--primary-color-dark)"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_16745_47212">
                    <rect width="86" height="86" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              <h2>Travellers</h2>
              <p>Choose number of people travelling</p>

              <TraverlersCountDropdown />

              <button
                className="umrahModelTravelersContinueButton"
                onClick={handleTravellersContinue}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="hotelLoader umrahhloader">
            <Lottie animationData={umrahLoader} loop autoplay />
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
            {/* 🔹 Booking click overlay loader */}
            {bookingLoading && (
              <div className="hotelLoadingOverlay umrahhloader">
                <Lottie animationData={umrahLoader} loop autoplay />
              </div>
            )}
            <section className="hotelListingMain">
              <div className="hotelDetailBody">
                <div
                  className="hotelListingDetailHeadImagesRow1 row"
                  type="button"
                >
                  <div className="hotelListingDetailHeadImagesLeftCol1 col-md-6">
                    <img src="/um1.png" alt="Hotel" className="img-fluid" />
                  </div>
                  <div className="hotelListingDetailHeadImagesRightCol1 col-md-6">
                    <div className="hotelListingDetailHeaderRower row">
                      <div className="hotelListingDetailHeadImagesSubCol1 col-md-6">
                        <img src="/um2.png" alt="hoteldetail1" />
                      </div>
                      <div className="hotelListingDetailHeadImagesSubCol1 col-md-6">
                        <img src="/um3.png" alt="hoteldetail2" />
                      </div>
                      <div className="hotelListingDetailHeadImagesSubCol1 col-md-6">
                        <img src="/um4.png" alt="hoteldetail3" />
                      </div>
                      <div className="hotelListingDetailHeadImagesSubCol1 col-md-6">
                        <img src="/um5.png" alt="hoteldetail4" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hotelDetailHotelNamePrice1 umrahStaticPacakageDetailsNamePrice">
                  <div className="hotelDetailHotelName1">
                    <div className="hotelDetailHotelNameWithStar">
                      <h3>5 Star Umrah Package Crowne Plaza Jeddah Al Salam</h3>
                      <div className="rating-stars ratingHotelStar">
                        <span
                          className="fa-solid fa-star"
                          style={{ color: "#ffb700" }}
                        ></span>
                        <span
                          className="fa-solid fa-star"
                          style={{ color: "#ffb700" }}
                        ></span>
                        <span
                          className="fa-solid fa-star"
                          style={{ color: "#ffb700" }}
                        ></span>
                        <span
                          className="fa-solid fa-star"
                          style={{ color: "#ffb700" }}
                        ></span>
                        <span
                          className="fa-solid fa-star"
                          style={{ color: "#ffb700" }}
                        ></span>
                      </div>
                    </div>
                    <div className="umrahStaticLocAndReview">
                      <div className="hotelLocationMap1 umrahStaticLocationAndDistanceMain">
                        <div className="umrahStaticLocationAndDistance">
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
                          <span>Riyadh (RUH)</span>
                        </div>
                        <p>1.5 km from Haram</p>
                      </div>
                      <div className="umrahstaticReviewMain">
                        <div className="umrahstaticReviewCount">
                          <p>4.5</p>
                          <span>Very Good</span>
                        </div>
                        <div className="umrahstaticViewAllReviews">
                          View All 2457 Reviews
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hotelDetailHotelPriceStart1 umrahStaticPacakageDetailsPrice">
                    <div className="hotelDetailHeaderButton">
                      <button onClick={handleBookNow}>Book Now</button>
                    </div>
                    <h6>Price Per Person</h6>
                    <h1>USD 54</h1>
                  </div>
                </div>
                <div className="hotelSpecificDescription">
                  <h4>
                    Answer the call to the sacred with our all-inclusive Umrah
                    package designed to provide ease, comfort, and spiritual
                    focus. Departing from Riyadh, this 15-night journey takes
                    you to the holy city with all essential arrangements covered
                    — including Umrah visa processing, return flights,
                    accommodation, and airport transfers.Our goal is to ensure
                    that your sole focus remains on worship and reflection. With
                    comfortable 3-star hotel stays, seamless logistics, and
                    guided support, this package is ideal for pilgrims seeking a
                    stress-free and spiritually uplifting Umrah experience.
                  </h4>
                </div>
                <PacakagesInclusion />
                <OutboundInbound />
                <UmrahStaticIternerary />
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

export default StaticPackagesDetails;
