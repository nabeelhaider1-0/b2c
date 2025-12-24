/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */

import { useState } from "react";
import "../../Hotels/HotelLeftFilters/HotelLeftFilter.css";

const UmrahStaticLeftFilter = ({ showFilters, toggleFilters }) => {
  // console.log(filteredHotels, "filteredHotels");

  const [selectedRating, setSelectedRating] = useState(0); // State to track selected rating
  // Add scroll to top helper function
  const scrollToTop = () => {
    const element = document.getElementsByClassName("hotelListing-page")[0];
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStarClick = (rating) => {
    const newRating = rating === selectedRating ? 0 : rating;
    setSelectedRating(newRating);
    onStarRatingChange(newRating); // Call the parent handler
    scrollToTop();
  };
  return (
    <div className={`hotelListingFilterSection ${showFilters ? "show" : ""}`}>
      <div className="hotelListingFilterSectionContainer">
        <div
          className="closerFilter closerFilterHotel"
          onClick={toggleFilters}
          id="Mobiler"
        >
          <i className="fas fa-times"></i>
        </div>
        <div className="hotelListingFilterHeading">
          <h5>Filter by:</h5>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div className="hotelFilterPriceRange">
          <h3>Price Range</h3>
          <div className="range-slider">
            <div className="range-track"></div>
            <div
              className="range-progress"
              style={{
                left: `${(0 / 1000) * 100}%`,
                width: `${((1000 - 0) / 1000) * 100}%`,
              }}
            ></div>
            <input
              type="range"
              min="0"
              max="1000"
              value="0"
              onChange={(e) => handlePriceChange(e, true)}
            />
            <input
              type="range"
              min="0"
              max="1000"
              value="1000"
              onChange={(e) => handlePriceChange(e, false)}
            />
          </div>
          <div className="price-labelss">
            <span>USD 0</span>
            <span>USD 1000</span>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Special Discounts</h4>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="deals"
                  />
                  <label className="hotelFilterCheckboxesLabel" htmlFor="deals">
                    Deals and Discounts
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian "
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="airlineSeachInputBar property-search-container">
              <h4>Star Rating</h4>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <span
                    key={rating}
                    className={`star ${
                      rating <= selectedRating ? "selected" : ""
                    }`}
                    onClick={() => handleStarClick(rating)}
                  >
                    <i className="fas fa-star"></i>{" "}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Guest Rating</h4>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Any"
                  />
                  <label className="hotelFilterCheckboxesLabel" htmlFor="Any">
                    Any
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Wonderful 9+"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Wonderful 9+"
                  >
                    Wonderful 9+
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Very Good 8+"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Very Good 8+"
                  >
                    Very Good 8+
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Good 7+"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Good 7+"
                  >
                    Good 7+
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Departure From</h4>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Lahore"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Lahore"
                  >
                    Lahore
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Islamabad"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Islamabad"
                  >
                    Islamabad
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Karachi"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Karachi"
                  >
                    Karachi
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="Peshawar"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="Peshawar"
                  >
                    Peshawar
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hotelListingFilterBorder"></div>
        <div
          className="accordion hotelListingAccordian"
          id="showResultsAccordion"
        >
          <div className="accordion-body hotelListingAccordianBody">
            <div className="property-search-container">
              <h4 className="refundLeftFilterHeading">Distance from Haram</h4>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="<2 km to Center"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="<2 km to Center"
                  >
                    {"<"}2 km to Center
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="2-5 km to Center"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="2-5 km to Center"
                  >
                    2-5 km to Center
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id="5-10 km to Center"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor="5-10 km to Center"
                  >
                    5-10 km to Center
                  </label>
                </div>
              </div>
              <div className="hotelFilterCheckboxesText">
                <div className="hotelFilterLeftText">
                  <input
                    className="hotelFilterCheckboxes"
                    type="checkbox"
                    id=">10 km to Center"
                  />
                  <label
                    className="hotelFilterCheckboxesLabel"
                    htmlFor=">10 km to Center"
                  >
                    {">"}10 km to Center
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UmrahStaticLeftFilter;
