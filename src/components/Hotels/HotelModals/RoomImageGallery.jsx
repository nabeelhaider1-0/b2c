/* eslint-disable react/prop-types */

const RoomImageGallery = ({
  selectedRoom,
  handlePrev,
  handleNext,
  activeSlide,
  setActiveSlide,
  totalSlides,
  swiperRef,
  Swiper,
  SwiperSlide,
  Navigation,
  getVisibleThumbnails,
  handleBookClick,
  // handleBookClick,
}) => {
  // console.log("Selected Room:", selectedRoom);
  return (
    <div
      className="modal fade"
      id="roomGalleryModal"
      tabIndex={-1}
      aria-labelledby="roomGalleryModal"
      aria-hidden="true"
    >
      <div className="modal-dialog hotelDetailModalDialoger">
        <div className="modal-content hotelDetailModalContent">
          <div className="modal-header hotelDetailModalHeader">
            <div className="hotelInfoModal">
              <h3>{selectedRoom?.room_type || "Room Type"}</h3>
              <div className="numOfGuests">
                {selectedRoom?.no_of_adults + selectedRoom?.no_of_children > 0
                  ? `${
                      selectedRoom?.no_of_adults + selectedRoom?.no_of_children
                    } ${
                      selectedRoom?.no_of_adults +
                        selectedRoom?.no_of_children ===
                      1
                        ? "Guest"
                        : "Guests"
                    }`
                  : "Number Of Guests"}
              </div>
            </div>
            <div className="PriceAndAvailRoom">
              <div className="hotelInfoModalPrice">
                <p>Starting From</p>
                <h3>
                  {selectedRoom?.currency} {selectedRoom?.price}
                </h3>
              </div>
              <button
                className="hotelInfoModalAvailabilityBtn"
                data-bs-dismiss="modal"
                onClick={() => handleBookClick(selectedRoom.bookData)}
              >
                Book {selectedRoom?.no_of_rooms} Rooms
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
          <div className="modal-body">
            <div className="customHotelNavigation">
              <button
                className="customHotelNavigationPrev"
                onClick={handlePrev}
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <button
                className="customHotelNavigationNext"
                onClick={handleNext}
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
            <Swiper
              modules={[Navigation]}
              navigation={false}
              spaceBetween={0}
              slidesPerView={1}
              loop={(selectedRoom?.images?.length || 0) > 1}
              className="hotel-swiper"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveSlide(swiper.realIndex);
              }}
            >
              {selectedRoom?.images?.length > 0
                ? selectedRoom.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={image.url}
                        alt={`${selectedRoom.room_type} view ${index + 1}`}
                      />
                      <div className="slide-counter">
                        {index + 1} of {selectedRoom.images.length}
                      </div>
                    </SwiperSlide>
                  ))
                : [...Array(4)].map((_, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={`roomdetail${index + 1}.png`}
                        alt={`Room view ${index + 1}`}
                      />
                      <div className="slide-counter">{index + 1} of 4</div>
                    </SwiperSlide>
                  ))}
            </Swiper>

            <div className="thumbnail-container">
              <div className="thumbnail-wrapper">
                {getVisibleThumbnails(activeSlide, totalSlides).map((index) => (
                  <div
                    key={index}
                    className={`thumbnail ${
                      activeSlide === index ? "active" : ""
                    }`}
                    onClick={() => {
                      swiperRef.current?.slideTo(index);
                      setActiveSlide(index);
                    }}
                  >
                    <img
                      src={
                        selectedRoom?.images?.[index]?.url ||
                        `roomdetail${index + 1}.png`
                      }
                      alt={`Thumbnail ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomImageGallery;
