import { HOTELS } from "../../../config/constants";

/* eslint-disable react/prop-types */
const HotelDetailImageGalleryFullScreen = ({
  selectedHotel,
  handlePrev,
  handleNext,
  // activeSlide,
  setActiveSlide,
  swiperRef,
  Swiper,
  SwiperSlide,
  Navigation,
  // getVisibleThumbnails,
  scrollToRooms,
}) => {
  // console.log("Selected Hotel Data:", selectedHotel);
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;
  return (
    <>
      <div
        className="modal fade"
        id="hotelDetails"
        tabIndex={-1}
        aria-labelledby="hotelDetails"
        aria-hidden="true"
      >
        <div className="modal-dialog hotelDetailModalDialoger hotelDetailModalDialogerDetailer">
          <div className="modal-content hotelDetailModalContent hotelDetailModalContentDetailer">
            <div className="modal-header hotelDetailModalHeader hotelDetailModalHeaderDetailer">
              <div className="hotelInfoModal">
                <h3>{selectedHotel?.hotel?.hotel_name || "Hotel Name"}</h3>
                <div className="hotelInfoModalRating">
                  {Array.from({ length: 5 }, (_, index) => {
                    const rating =
                      parseFloat(selectedHotel?.hotel?.category) || 0; // Use parseFloat for decimal ratings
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
                    {selectedHotel?.hotel?.currency}{" "}
                    {selectedHotel?.hotel?.price}
                  </h3>
                  <p>Total Price</p>
                </div>
                <button
                  className="hotelInfoModalAvailabilityBtn"
                  data-bs-dismiss="modal"
                  onClick={scrollToRooms}
                >
                  Book Room
                </button>
              </div>

              <i
                className="fa-solid fa-xmark close-btn"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            {/* <div className="pictureGalleryBorder pictureGalleryBorderDetailer"></div> */}
            <div className="modal-body pictureGalleryBody">
              {selectedHotel?.hotel?.images?.length > 2 && (
                <div className="customHotelNavigation customHotelNavigationDetailer">
                  <button
                    className="customHotelNavigationPrev"
                    onClick={handlePrev}
                    // disabled={swiperRef.current?.realIndex === 0}
                    // style={{
                    //   opacity: swiperRef.current?.realIndex === 0 ? 0.5 : 1,
                    //   cursor:
                    //     swiperRef.current?.realIndex === 0
                    //       ? "not-allowed"
                    //       : "pointer",
                    // }}
                  >
                    <i className="fa-solid fa-chevron-left"></i>
                  </button>
                  <button
                    className="customHotelNavigationNext"
                    onClick={handleNext}
                    // disabled={
                    //   swiperRef.current?.realIndex ===
                    //   selectedHotel?.hotel?.images?.length - 1
                    // }
                    // style={{
                    //   opacity:
                    //     swiperRef.current?.realIndex ===
                    //     selectedHotel?.hotel?.images?.length - 1
                    //       ? 0.5
                    //       : 1,
                    //   cursor:
                    //     swiperRef.current?.realIndex ===
                    //     selectedHotel?.hotel?.images?.length - 1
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
                loop={(selectedHotel?.hotel?.images?.length || 0) > 1}
                className="hotel-swiper hotelSwiperDetailer"
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveSlide(swiper.realIndex);
                }}
              >
                {selectedHotel?.hotel?.images?.length > 0 &&
                  selectedHotel?.hotel?.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={`${
                          selectedHotel?.RoomsDetails[0]?.api === "JUNIPER"
                            ? ""
                            : hotelImgURL
                        }${image.url}`}
                        alt={`${selectedHotel.hotel?.hotel_name} - ${image.caption}`}
                        onError={(e) => {
                          const img = e.target;
                          if (img.src !== HOTELS.hotelListingFallback) {
                            img.onerror = null; // prevent infinite loop
                            img.src = HOTELS.hotelListingFallback;
                          }
                        }}
                      />
                      <div className="slideCountDetailer">
                        <div className="slide-counterr">{image.caption}</div>
                        <div className="slide-counter">
                          {index + 1} of {selectedHotel.hotel.images.length}
                        </div>
                      </div>
                      {/* {image.caption && (
                        <div className="image-caption">{image.caption}</div>
                      )} */}
                    </SwiperSlide>
                  ))}
              </Swiper>

              {/* <div className="thumbnail-container">
                <div className="thumbnail-wrapper">
                  {getVisibleThumbnails(
                    activeSlide,
                    selectedHotel?.hotel?.images?.length || 0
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
                            index < selectedHotel?.hotel?.images?.length
                          ) {
                            swiperRef.current.slideTo(index);
                            setActiveSlide(index);
                          }
                        }}
                      >
                        {selectedHotel?.hotel?.images?.[index]?.url ? (
                          <img
                            src={`${hotelImgURL}${selectedHotel.hotel.images[index].url}`}
                            alt={
                              selectedHotel.hotel.images[index]?.caption ||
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
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HotelDetailImageGalleryFullScreen;
