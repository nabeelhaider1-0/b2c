/* eslint-disable react/prop-types */
import { useState } from "react";
import { SVGS } from "../../config/constants";

const HotelTopFilters = ({ toggleFilters, onSort, activeSort }) => {
  // State for tracking active filter and sort directions
  const [activeFilter, setActiveFilter] = useState(activeSort.key);
  const [sortDirections, setSortDirections] = useState({
    popularity: "asc",
    price: activeSort.direction,
    starRating: "asc",
    guestRating: "asc",
    specialOffer: "asc",
  });

  // Handle filter click
  const handleFilterClick = (filterName) => {
    if (activeFilter === filterName) {
      const newDirection =
        sortDirections[filterName] === "asc" ? "desc" : "asc";
      setSortDirections((prev) => ({
        ...prev,
        [filterName]: newDirection,
      }));
      onSort(filterName, newDirection);
    } else {
      setActiveFilter(filterName);
      onSort(filterName, sortDirections[filterName]);
    }
  };

  // Helper function to get appropriate icon
  const getIcon = (filterName) => {
    if (activeFilter !== filterName) return SVGS.Neutral;
    return sortDirections[filterName] === "asc" ? SVGS.OneUp : SVGS.OneDown;
  };

  // Helper function to get sort direction text
  const getSortText = (filterName) => {
    if (activeFilter !== filterName) return "";

    switch (filterName) {
      case "price":
        return sortDirections[filterName] === "asc"
          ? "(Lowest Price First)"
          : "(Highest Price First)";
      case "starRating":
      case "guestRating":
        return sortDirections[filterName] === "asc"
          ? "(Low to High)"
          : "(High to Low)";
      case "popularity":
        return sortDirections[filterName] === "asc"
          ? "(Most Popular)"
          : "(Least Popular)";
      case "specialOffer":
        return sortDirections[filterName] === "asc"
          ? "(Best Offers First)"
          : "(Standard Offers First)";
      default:
        return "";
    }
  };

  return (
    <div className="DepartureSelectWithFilters">
      <div className="allLeftFilterButton" id="Mobiler">
        <button onClick={toggleFilters}>
          All Filters <i className="fa-solid fa-sliders"></i>
        </button>
      </div>

      <div className="sorting-filter-bar">
        <div className="sort-optionName">Sort By</div>
        <div
          className={`sort-option sort-optionH ${
            activeFilter === "popularity" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("popularity")}
        >
          Popularity{" "}
          {activeFilter === "popularity" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("popularity")}
            </span>
          )}
          <img src={getIcon("popularity")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH ${
            activeFilter === "price" ? "selectedDefaultSort" : ""
          }`}
          onClick={() => handleFilterClick("price")}
        >
          Price{" "}
          {activeFilter === "price" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("price")}
            </span>
          )}
          <img src={getIcon("price")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH ${
            activeFilter === "starRating" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("starRating")}
        >
          Star Rating{" "}
          {activeFilter === "starRating" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("starRating")}
            </span>
          )}
          <img src={getIcon("starRating")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH ${
            activeFilter === "guestRating" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("guestRating")}
        >
          Guest Rating{" "}
          {activeFilter === "guestRating" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("guestRating")}
            </span>
          )}
          <img src={getIcon("guestRating")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH sortOptionHer ${
            activeFilter === "specialOffer" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("specialOffer")}
        >
          Special Offer{" "}
          {activeFilter === "specialOffer" && (
            <span
              className="sort-direction sort-optionHHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("specialOffer")}
            </span>
          )}
          <img src={getIcon("specialOffer")} alt="Sort Icon" />
        </div>
      </div>
    </div>
  );
};

export default HotelTopFilters;
