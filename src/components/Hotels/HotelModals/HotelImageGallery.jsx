import { HOTELS } from "../../../config/constants";

/* eslint-disable react/prop-types */
const HotelImageGallery = ({
  selectedHotel,
  handlePrev,
  handleNext,
  activeSlide,
  setActiveSlide,
  swiperRef,
  Swiper,
  SwiperSlide,
  Navigation,
  getVisibleThumbnails,
  handleHotelRefetch,
}) => {
  // console.log("Selected Hotel:", selectedHotel);
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;
  const handleSeeAvailability = async (hotel) => {
    try {
      await handleHotelRefetch(hotel);
    } catch (error) {
      console.error("Error checking availability:", error);
    }
  };
  // console.log("Selected Hotel Images:", selectedHotel);

  return (
    <>
      <div
        className="modal fade"
        id="hotelDetails"
        tabIndex={-1}
        aria-labelledby="hotelDetails"
        aria-hidden="true"
      >
        <div className="modal-dialog hotelDetailModalDialoger">
          <div className="modal-content hotelDetailModalContent">
            <div className="modal-header hotelDetailModalHeader">
              <div className="hotelInfoModal">
                <h3>{selectedHotel?.name || "Hotel Name"}</h3>
                <div className="hotelInfoModalRating">
                  {Array.from({ length: 5 }, (_, index) => {
                    const rating = parseFloat(selectedHotel?.category) || 0; // Use parseFloat for decimal ratings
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
              </div>
              <div className="PriceAndAvailRoom">
                <div className="hotelInfoModalPrice">
                  <h3>
                    {selectedHotel?.currency} {selectedHotel?.price}
                  </h3>
                  <p>Total Price</p>
                </div>
                <button
                  className="hotelInfoModalAvailabilityBtn"
                  onClick={() => handleSeeAvailability(selectedHotel)}
                  data-bs-dismiss="modal"
                >
                  See Availability
                </button>
              </div>

              <i
                className="fa-solid fa-xmark close-btn"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="pictureGalleryBorder"></div>
            <div className="modal-body pictureGalleryBody">
              {selectedHotel?.images?.length > 1 && (
                <div className="customHotelNavigation">
                  <button
                    className="customHotelNavigationPrev"
                    onClick={handlePrev}
                    // disabled={activeSlide === 0}
                    // style={{
                    //   opacity: activeSlide === 0 ? 0.5 : 1,
                    //   cursor: activeSlide === 0 ? "not-allowed" : "pointer",
                    // }}
                  >
                    <i className="fa-solid fa-chevron-left"></i>
                  </button>
                  <button
                    className="customHotelNavigationNext"
                    onClick={handleNext}
                    // disabled={activeSlide === selectedHotel?.images?.length - 1}
                    // style={{
                    //   opacity:
                    //     activeSlide === selectedHotel?.images?.length - 1
                    //       ? 0.5
                    //       : 1,
                    //   cursor:
                    //     activeSlide === selectedHotel?.images?.length - 1
                    //       ? "not-allowed"
                    //       : "pointer",
                    // }}
                  >
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              )}
              <Swiper
                modules={[Navigation]}
                navigation={false}
                spaceBetween={0}
                slidesPerView={1}
                loop={(selectedHotel?.images?.length || 0) > 1}
                className="hotel-swiper"
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveSlide(swiper.realIndex);
                }}
              >
                {selectedHotel?.images?.length > 0 &&
                  selectedHotel.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={`${
                          selectedHotel.api === "JUNIPER" ? "" : hotelImgURL
                        }${image.url}`}
                        alt={`${selectedHotel.name} - ${image.caption}`}
                      />
                      <div className="slide-counter">
                        {index + 1} of {selectedHotel.images.length}
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
              {selectedHotel?.images?.length > 3 && (
                <div className="thumbnail-container">
                  <div className="thumbnail-wrapper">
                    {getVisibleThumbnails(
                      activeSlide,
                      selectedHotel?.images?.length || 0
                    )
                      .filter((index) => !isNaN(index) && index >= 0) // Filter out invalid indices
                      .map((index) => (
                        <div
                          key={`thumb-${index}`} // Add prefix to ensure unique keys
                          className={`thumbnail ${
                            activeSlide === index ? "active" : ""
                          }`}
                          onClick={() => {
                            if (
                              swiperRef.current &&
                              index < selectedHotel?.images?.length
                            ) {
                              swiperRef.current.slideTo(index);
                              setActiveSlide(index);
                            }
                          }}
                        >
                          {selectedHotel?.images?.[index]?.url ? (
                            <img
                              src={`${hotelImgURL}${selectedHotel.images[index].url}`}
                              alt={
                                selectedHotel.images[index]?.caption ||
                                `Thumbnail ${index + 1}`
                              }
                              onError={(e) => {
                                e.target.src = HOTELS.hotelListingFallback;
                                e.target.onerror = null;
                              }}
                            />
                          ) : (
                            <img
                              src={HOTELS.hotelListingFallback}
                              alt={`Thumbnail ${index + 1}`}
                            />
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelImageGallery;
