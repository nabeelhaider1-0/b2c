/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GLOBAl, HOTELS } from "../../../config/constants";

const HotelListingCards = ({
  filteredHotels,
  openHotelModal,
  handleHotelRefetch,
  handleOpenMap,
  selectedRateType,
  isPriceLoading,
  isMapOpen,
  selectedHotel,
}) => {
  // console.log("Filtered Hotels:", filteredHotels); // Debugging line
  const hotelImgURL = import.meta.env.VITE_API_HOTELS_IMAGES_URL;
  const handleSeeAvailability = async (hotel) => {
    try {
      await handleHotelRefetch(hotel);
    } catch (error) {
      console.error("Error checking availability:", error);
    }
  };
  const iconMapping = {
    "free wifi": GLOBAl.FreeWifi,
    "free self parking": GLOBAl.SelfParking,
    "free valet parking": GLOBAl.ValetParking,
    "free parking": GLOBAl.Parking,
    parking: GLOBAl.Parking,
    "room only": GLOBAl.BedOnly,
    "free high-speed internet": GLOBAl.hightSpeedInternet,
    "free welcome drink": GLOBAl.FreeDrink,
    "welcome drink": GLOBAl.FreeDrink,
    "free pool access": GLOBAl.SwimmingPool,
    "bed and breakfast": GLOBAl.bedAndBreakfast,
    "bed&breakfast": GLOBAl.bedAndBreakfast,
    "buffet breakfast": GLOBAl.buffetBreakfast,
    "breakfast buffet": GLOBAl.buffetBreakfast,
    "couple friendly": GLOBAl.Couplefriendly,
    "cable tv channels": GLOBAl.cableAndTvChannels,
    breakfast: GLOBAl.BreakfastFor2,
    "free airport shuttle": GLOBAl.airShuttle,
    "bed and breakfast for 1": GLOBAl.bedAndBreafastFor1,
    "half board": GLOBAl.halfBoard,
    "express check-in": GLOBAl.expressCheckIn,
    "breakfast for 2": GLOBAl.BreakfastFor2,
    "breakfast for 2 included": GLOBAl.BreakfastFor2,
    "free water park passes": GLOBAl.waterParkPasses,
    "free fitness center access": GLOBAl.freeFitness,
    halal: GLOBAl.halal,
    "outside food delivery allowed": GLOBAl.outsideFoodDelivery,
    "coffee & tea": GLOBAl.coffeeAndTea,
    "half board for 1": GLOBAl.halfBoardFor1,
    // Add more mappings as needed
  };
  // Inside your component
  const [hoveredHotelIndex, sethoveredHotelIndex] = useState(null);

  // Handlers for mouse events
  const handleMouseEnter = (index) => {
    sethoveredHotelIndex(index);
  };

  const handleMouseLeave = () => {
    sethoveredHotelIndex(null);
  };
  return (
    <>
      <div>
        {filteredHotels?.map((hotel, index) => (
          <div
            className="hotelListingFilterResultsCard"
            key={hotel.hotel_search_id ?? `${hotel.api}-${hotel.hotel_code}`}
          >
            <div className="hotelListingImageFavorite">
              {/* Promotional Tag */}
              {hotel.promotions && hotel.promotions.length > 0 && (
                <div
                  className={`promotionTag ${
                    isMapOpen ? "promotionTagIsMapOpen" : ""
                  }`}
                >
                  {hotel.promotions[0]}
                </div>
              )}
              <div className="hotelListingFilterResultsCardHeartContainer"></div>
              {hotel.images.length > 0 ? (
                <img
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#hotelDetails"
                  onClick={() => openHotelModal(hotel)}
                  src={`${hotel.api === "JUNIPER" ? "" : hotelImgURL}${
                    hotel.images.find((img) => img.main_image === "Y")?.url ||
                    hotel.images[0]?.url
                  }`}
                  onError={(e) => {
                    const img = e.target;
                    if (img.src !== HOTELS.hotelListingFallback) {
                      img.onerror = null; // prevent infinite loop
                      img.src = HOTELS.hotelListingFallback;
                    }
                  }}
                  alt={hotel.name}
                  className={`hotelListingFilterResultsImage ${
                    isMapOpen ? "hotelListingFilterResultsImageMapOpen" : " "
                  }`}
                />
              ) : (
                <img
                  src={HOTELS.hotelListingFallback}
                  alt="Fallback"
                  className={`hotelListingFilterResultsImage ${
                    isMapOpen ? "hotelListingFilterResultsImageMapOpen" : " "
                  }`}
                />
              )}
            </div>
            <div className="hotelListingFilterResultDetails">
              <div className={`hotelListingFilterResultLabels`}>
                {hotel?.non_refundable !== null && (
                  <span
                    className={`hotelListingResultLabel ${
                      hotel?.non_refundable
                        ? "non-cancellation"
                        : "cancellation"
                    } ${
                      isMapOpen ? "hotelListingFilterResultLabelsMapOpen" : ""
                    }`}
                  >
                    {hotel?.non_refundable ? "Non-Refundable" : "Refundable"}
                  </span>
                )}
              </div>
              <div className="hotelStartnerNamer">
                <h3
                  className={`hotelListingResultTitle ${
                    isMapOpen ? "hotelListingResultTitleMapOpen" : ""
                  }`}
                >
                  {hotel.name.length > 50
                    ? `${hotel.name.substring(0, 50)}...`
                    : hotel.name}
                </h3>
                <div
                  className={`rating-stars ${
                    isMapOpen ? "rating-starsMapOpen" : ""
                  }`}
                >
                  {Array.from({ length: 5 }, (_, index) => {
                    const rating = parseFloat(hotel.category) || 0; // Use parseFloat for decimal ratings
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
                </div>{" "}
              </div>
              <div
                className={`hotelListingResultLocation ${
                  isMapOpen ? "hotelListingResultLocationMapOpen" : ""
                }`}
              >
                <p>{hotel?.address} </p>
                <Link to="">
                  <span
                    className="hotelListingResultLocationMap"
                    onClick={() => handleOpenMap(hotel)}
                    style={{ cursor: "pointer" }}
                  >
                    {" "}
                    Show on Map
                  </span>
                </Link>
              </div>
              <div className="hotelListingResultCategories">
                <div
                  className={`hotelListingCategoriesPoints ${
                    isMapOpen ? "hotelListingCategoriesPointsMapOpen" : ""
                  }`}
                >
                  {hotel?.facilities?.slice(0, 2).map((facility, index) => (
                    <React.Fragment key={index}>
                      {index > 0 &&
                        (window.innerWidth <= 768 ? (
                          index % 3 === 0 ? (
                            <br />
                          ) : (
                            " • "
                          )
                        ) : index === 2 || index === 4 ? (
                          <br />
                        ) : (
                          " • "
                        ))}
                      {facility}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="hotelListingOtherInclusionsMain">
                {hotel?.other_inclusions
                  ?.slice(0, 2)
                  ?.map((inclusion, index) => {
                    const normalizedInclusion = inclusion.trim().toLowerCase();
                    const iconsrc = iconMapping[normalizedInclusion];
                    return (
                      <div
                        className={`hotelListingOtherInclusions ${
                          isMapOpen
                            ? "hotelListingOtherInclusionslsMapOpen"
                            : ""
                        }`}
                        key={index}
                      >
                        <img
                          src={iconsrc}
                          alt={inclusion}
                          className="inclusionIcon"
                        />
                        <span>{inclusion}</span>
                      </div>
                    );
                  })}
              </div>
              <div className="hotelListingOtherInclusionsMain">
                {hotel?.boarding_details
                  ?.slice(0, 2)
                  ?.map((boardings, index) => {
                    const normalizedInclusion = boardings.trim().toLowerCase();
                    const iconsrc = iconMapping[normalizedInclusion];
                    return (
                      <div
                        className={`hotelListingOtherInclusions ${
                          isMapOpen
                            ? "hotelListingOtherInclusionslsMapOpen"
                            : ""
                        }`}
                        key={index}
                      >
                        <img
                          src={iconsrc}
                          alt={boardings}
                          className="inclusionIcon"
                        />
                        <span>{boardings}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
            <div
              className={`hotelListingResultPrice ${
                isMapOpen ? "hotelListingResultPriceMapOpen" : ""
              }`}
            >
              <p className="hotelscardsPricer">
                {selectedRateType === "nightly"
                  ? "Price per night from"
                  : "Total Price"}
              </p>
              {/* <h5 className="diagonal-strikethroughHotel">
                <span>{hotel?.currency}</span>{" "}
                {selectedRateType === "nightly"
                  ? (hotel.price_per_night || 0).toFixed(2)
                  : (hotel.price || 0).toFixed(2)}{" "}
              </h5> */}
              <h2 className="hotelListingResultPricePrice">
                {isPriceLoading ? (
                  <span>Loading price...</span> // Show loading text if prices are still loading
                ) : (
                  <>
                    <span>{hotel?.currency}</span>{" "}
                    {selectedRateType === "nightly"
                      ? (hotel.price_per_night || 0).toFixed(2)
                      : (hotel.price || 0).toFixed(2)}{" "}
                  </>
                )}
                <img
                  src={GLOBAl.InfoIcon}
                  alt="InfoIcon"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                />
              </h2>
              {/* {hoveredHotelIndex === index && (
                <div className="priceBreakdownPopup priceBreakdownPopupListing">
                  <div className="breakDownBorder">
                    {hotel?.fare?.components
                      ?.filter((component) => {
                        // Filter out supplier price and total, validate component structure
                        return (
                          component?.name?.toLowerCase() !== "supplierprice" &&
                          //  component?.name?.toLowerCase() !== 'total' &&
                          component?.amount != null &&
                          component?.currency
                        );
                      })
                      .sort((a, b) => {
                        // Sort included charges first, then non-included charges
                        if (a.included === b.included) return 0;
                        return a.included ? -1 : 1;
                      })
                      .map((component, index) => (
                        <div className="listingBreakdownMain" key={index}>
                          <div className="listingTaxsName">
                            {component.name}{" "}
                            {component.included
                              ? "(included)"
                              : "(Pay at Hotel)"}
                          </div>
                          <div className="listingTaxsPrice">
                            {component.currency}{" "}
                            {Number(component.amount).toFixed(2)}
                          </div>
                        </div>
                      ))}
                  </div>
                  <div className="listingHotelTotalFare">
                    <h6>Total</h6>
                    <h5>
                      {hotel?.currency} {Number(hotel?.price).toFixed(2)}
                    </h5>
                  </div>
                </div>
              )} */}
              {hoveredHotelIndex === index && (
                <div className="priceBreakdownPopup priceBreakdownPopupListing">
                  <div className="breakDownBorder">
                    {hotel?.fare?.components
                      ?.filter((component) => {
                        return (
                          component?.name?.toLowerCase() !== "supplierprice" &&
                          component?.amount != null &&
                          component?.currency
                        );
                      })
                      .sort((a, b) => {
                        if (a.included === b.included) return 0;
                        return a.included ? -1 : 1;
                      })
                      .map((component, index) => (
                        <div className="listingBreakdownMain" key={index}>
                          <div className="listingTaxsName">
                            {component.name}{" "}
                            {component.included
                              ? "(included)"
                              : "(Pay at Hotel)"}
                          </div>
                          <div className="listingTaxsPrice">
                            {component.currency}{" "}
                            {selectedRateType === "nightly"
                              ? (
                                  Number(component.amount) /
                                  (hotel.no_of_nights || 1)
                                ).toFixed(2)
                              : Number(component.amount).toFixed(2)}
                          </div>
                        </div>
                      ))}
                  </div>
                  <div className="listingHotelTotalFare">
                    <h6>
                      Total{selectedRateType === "nightly" ? " per night" : ""}
                    </h6>
                    <h5>
                      {hotel?.currency}{" "}
                      {selectedRateType === "nightly"
                        ? (
                            Number(hotel?.price) / (hotel.no_of_nights || 1)
                          ).toFixed(2)
                        : Number(hotel?.price).toFixed(2)}
                    </h5>
                  </div>
                </div>
              )}
              <div className="hotelListingResultPriceBorder"></div>

              <button
                type="button"
                className="hotelListingResultAvailabilityButton"
                onClick={(e) => {
                  e.preventDefault(); // Prevent immediate navigation
                  handleSeeAvailability(hotel);
                }}
                disabled={isPriceLoading}
              >
                See Availability
              </button>
              {/* <p className="hotelListingResultPriceBorderVatIncluded">
                (VAT and Taxes Excluded)
              </p> */}
            </div>
          </div>
        ))}
        {/* Static Hotel Section After 6th Result */}
        <div className="staticHotelSection">
          {/* <h1>Some more perfect hotels for you</h1> */}

          {/* <div className="unlockDiscountPromos">
            <div className="leftUnlockDiscountText">
              <h4>Your Savings Start Here</h4>
              <p>Unlock discounts, promos and so much more</p>
            </div>
            <button>Register Now</button>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default HotelListingCards;
