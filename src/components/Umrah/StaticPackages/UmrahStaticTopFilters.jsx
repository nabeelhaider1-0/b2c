/* eslint-disable react/prop-types */
import { useState } from "react";
import { SVGS } from "../../../config/constants";
import "./UmrahStaticTopFilters.css";

const UmrahStaticTopFilters = ({ toggleFilters, onSort, activeSort }) => {
  // State for tracking active filter and sort directions
  const [activeFilter, setActiveFilter] = useState(activeSort.key);
  const [sortDirections, setSortDirections] = useState({
    price: activeSort.direction,
    TopSellers: "asc",
    Rating: "asc",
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
      case "TopSellers":
      case "Rating":
        return sortDirections[filterName] === "asc"
          ? "(Low to High)"
          : "(High to Low)";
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
        <div className="sort-optionName umrahSortbyName">Sort By</div>

        <div
          className={`sort-option sort-optionH umrahSortOptions ${
            activeFilter === "TopSellers" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("TopSellers")}
        >
          Top Sellers{" "}
          {activeFilter === "TopSellers" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("TopSellers")}
            </span>
          )}
          <img src={getIcon("TopSellers")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH umrahSortOptions ${
            activeFilter === "Rating" ? "selectedDefaultSort1" : ""
          }`}
          onClick={() => handleFilterClick("Rating")}
        >
          Rating{" "}
          {activeFilter === "Rating" && (
            <span
              className="sort-direction sort-optionHH"
              id="priceSortDirectionMobile"
            >
              {getSortText("Rating")}
            </span>
          )}
          <img src={getIcon("Rating")} alt="Sort Icon" />
        </div>
        <div
          className={`sort-option sort-optionH umrahSortOptions ${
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
      </div>
    </div>
  );
};

export default UmrahStaticTopFilters;
