import React, { useEffect, useRef, useState } from "react";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../../../config/loclStorageUtils";

const TraverlersCountDropdown = () => {
  const [travelers, setTravelers] = useState(() => {
    const savedTravelers = getItemWithExpiry("travelers");
    return (
      savedTravelers || {
        adults: 1,
        children: 0,
        infants: 0,
      }
    );
  });
  // ✅ persist to localStorage whenever travelers changes
  useEffect(() => {
    // keep for 24h (change ttl as you like)
    setItemWithExpiry("travelers", travelers, 24 * 60 * 60 * 1000);
  }, [travelers]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const notificationTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const showNotification = (message) => {
    if (notificationTimeoutRef.current) {
      clearTimeout(notificationTimeoutRef.current);
    }
    setNotification(message);
  };

  useEffect(() => {
    const notificationElement = document.querySelector(
      ".traveler-limit-message"
    );

    if (notification && notificationElement) {
      notificationElement.style.opacity = "0";
      notificationElement.style.visibility = "hidden";

      const fadeInTimeout = setTimeout(() => {
        notificationElement.style.visibility = "visible";
        requestAnimationFrame(() => {
          notificationElement.style.opacity = "1";
        });
      }, 10);

      notificationTimeoutRef.current = setTimeout(() => {
        if (notificationElement) {
          notificationElement.style.opacity = "0";
          setTimeout(() => {
            notificationElement.style.visibility = "hidden";
            setNotification(null);
          }, 500);
        }
      }, 3000);

      return () => {
        clearTimeout(fadeInTimeout);
        clearTimeout(notificationTimeoutRef.current);
      };
    }
  }, [notification]);
  const increment = (type) => {
    setTravelers((prev) => {
      const totalTravelersCount = prev.adults + prev.children + prev.infants;

      // Check total travelers limit first
      if (totalTravelersCount >= 9) {
        showNotification("Maximum 9 Travelers are allowed");
        return prev;
      }

      const newValue = prev[type] + 1;
      const updatedTravelers = { ...prev, [type]: newValue };

      return updatedTravelers;
    });
  };

  const decrement = (type) => {
    setTravelers((prev) => {
      // Prevent adults from going below 1
      if (type === "adults" && prev.adults <= 1) {
        return prev;
      }

      const newValue = prev[type] > 0 ? prev[type] - 1 : 0;
      const updatedTravelers = { ...prev, [type]: newValue };
      return updatedTravelers;
    });
  };

  const totalTravelers =
    travelers?.adults + travelers?.children + travelers?.infants;
  return (
    <div>
      <div className="homePageSearchFormGroup umrahstaticformTravelersDrop">
        <svg
          className="frontliner frontliner3 umrahFrontier"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 9.34873C9.17533 9.34873 8.469 9.03764 7.881 8.41546C7.293 7.79329 6.99933 7.04626 7 6.17436C7 5.30106 7.29367 4.55332 7.881 3.93115C8.46833 3.31038 9.17467 3 10 3C10.8253 3 11.5317 3.31038 12.119 3.93115C12.7063 4.55332 13 5.30106 13 6.17436C13 7.04696 12.7063 7.79399 12.119 8.41546C11.5317 9.03693 10.8253 9.34802 10 9.34873ZM3 16.9989V15.2583C3 14.8217 3.12 14.4132 3.36 14.033C3.60067 13.6521 3.924 13.3565 4.33 13.1463C5.274 12.6673 6.21833 12.3083 7.163 12.0692C8.10833 11.8293 9.054 11.7094 10 11.7094C10.9467 11.7094 11.8923 11.8293 12.837 12.0692C13.7817 12.309 14.7257 12.6681 15.669 13.1463C16.0757 13.3565 16.399 13.6521 16.639 14.033C16.8797 14.4132 17 14.8217 17 15.2583V17L3 16.9989Z"
            fill="var(--primary-color)"
          />
        </svg>
        <div className={`traveler-dropdown1`} ref={dropdownRef}>
          <button
            type="button"
            className={`travelerDropdownButton1 travelerDropdownButtonDemo `}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {totalTravelers} Traveler
            {totalTravelers >= 2 ? "s" : ""}{" "}
            <span className="fa-solid fa-chevron-down"></span>
          </button>

          {dropdownOpen && (
            <div className="travelerDropdownMenu1 umrahStaticdropMenu">
              <div className="travelerDropdownItem1">
                <div className="TravelersTextType1">
                  <h4>Adults</h4>
                  <h6>12 years and above</h6>
                </div>
                <div className="TravelersQuantity1 TravelersQuantityOnerow">
                  <button
                    type="button"
                    onClick={() => decrement("adults")}
                    className="fa-solid fa-minus"
                  ></button>
                  <span>{travelers?.adults}</span>
                  <button
                    type="button"
                    onClick={() => increment("adults")}
                    className="fa-solid fa-plus"
                  ></button>
                </div>
              </div>
              <div className="travelerDropdownItem1">
                <div className="TravelersTextType1">
                  <h4>Children</h4>
                  <h6>2 to 11 years</h6>
                </div>
                <div className="TravelersQuantity1 TravelersQuantityOnerow">
                  <button
                    type="button"
                    className="fa-solid fa-minus"
                    onClick={() => decrement("children")}
                  ></button>
                  <span>{travelers?.children}</span>
                  <button
                    type="button"
                    className="fa-solid fa-plus"
                    onClick={() => increment("children")}
                  ></button>
                </div>
              </div>
              <div className="travelerDropdownItem1">
                <div className="TravelersTextType1">
                  <h4>Infants</h4>
                  <h6>0 to 23 months</h6>
                </div>
                <div className="TravelersQuantity1 TravelersQuantityOnerow">
                  <button
                    type="button"
                    className="fa-solid fa-minus"
                    onClick={() => decrement("infants")}
                  ></button>
                  <span>{travelers?.infants}</span>
                  <button
                    type="button"
                    className="fa-solid fa-plus"
                    onClick={() => increment("infants")}
                  ></button>
                </div>
              </div>
              {notification && (
                <div className="traveler-limit-message">{notification}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TraverlersCountDropdown;
