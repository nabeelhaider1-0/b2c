/* eslint-disable react/prop-types */
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { customStyles4 } from "../../assets/Places/Helper/CustomStylesDropDown1";
import { DatePicker } from "../DatePicker/DateRange";
import { FLIGHTS, HOTELS } from "../../config/constants";
const FlightsSearchForm = ({
  travelers,
  setTravelers,
  setLoading,
  finalFormData,
  setErrorMessage,
  setShowErrorModal,
  toggleExpand,
  onFormChange,
  classNameTravelers,
  classNameTravelersMulticity,
  classNameDaterange,
  classNameReverser,
  classNameReverserMulticity,
  classNameDateRangeMulticity,
  classNameOneTriper,
}) => {
  useEffect(() => {
    if (finalFormData) {
    }
  }, [finalFormData]);

  const options = [
    { value: "economy", label: "Economy Class" },
    { value: "business", label: "Business Class" },
    { value: "first", label: "First Class" },
  ];
  const [tripType, setTripType] = useState(() => {
    if (finalFormData?.type === "return") return "round-trip";
    if (finalFormData?.type === "multicity") return "multi-city";
    return "one-way";
  });
  const [dateRange, setDateRange] = useState(() => ({
    startDate:
      tripType === "one-way" && finalFormData?.departure_date
        ? new Date(finalFormData?.departure_date)
        : tripType === "round-trip" && finalFormData?.departure_date
        ? new Date(finalFormData?.departure_date)
        : new Date(),
    endDate:
      tripType === "round-trip" && finalFormData?.return_date
        ? new Date(finalFormData.return_date)
        : null,
  }));
  const formatDate = (date) => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleDateRangeChange = (range) => {
    const { startDate, endDate } = range;

    if (tripType === "one-way") {
      setDateRange({ startDate, endDate: null });
      setFormData((prev) => ({
        ...prev,
        departure_date: formatDate(startDate),
        return_date: null,
      }));
    } else {
      setDateRange({ startDate, endDate });
      setFormData((prev) => ({
        ...prev,
        departure_date: formatDate(startDate),
        return_date: formatDate(endDate),
      }));
    }

    setInvalidFields1((prev) => ({
      ...prev,
      departure_date: false,
      return_date: tripType === "round-trip" ? false : prev.return_date,
    }));

    // Inform parent for live summary
    if (onFormChange) {
      onFormChange({
        departure_date: formatDate(startDate),
        return_date: tripType === "round-trip" ? formatDate(endDate) : null,
      });
    }
  };

  const [formData, setFormData] = useState({
    type: "oneway",
    origin: "",
    destination: "",
    originCity: "",
    destinationCity: "",
    departure_date: formatDate(new Date()),
    return_date:
      tripType === "round-trip"
        ? formatDate(new Date(new Date().setDate(new Date().getDate() + 1)))
        : null,
    cabin: options[0].value,
    AD: travelers?.adults,
    CD: travelers?.children,
    IN: travelers?.infants,
  });

  const handleDateChange = (date, id) => {
    const selectedDate = new Date(date);

    // Use useCallback to memoize this function
    const updateFlights = () => {
      setFlights((prevFlights) => {
        const updatedFlights = prevFlights.map((flight) => {
          // For the selected flight, update its date
          // console.log(flight, id);

          if (flight.id === id) {
            return {
              ...flight,
              startDate: formatDate(selectedDate),
            };
          }

          // For the next flight, set date to selected date if not already set
          if (id === 1 || flight.id > id) {
            return {
              ...flight,
              startDate: formatDate(selectedDate),
            };
          }

          return flight;
        });

        return updatedFlights;
      });

      // Update invalid fields outside of the flights update
      setInvalidFields1((prev) => ({
        ...prev,
        departure_date: false,
      }));
    };

    // Call the update function using requestAnimationFrame
    requestAnimationFrame(updateFlights);
  };
  const handleTripChange = (e) => {
    const selectedTripType = e.target.value;
    setTripType(selectedTripType);

    // Reset date range based on new trip type
    if (selectedTripType === "round-trip") {
      const newStartDate = dateRange.startDate || new Date();
      // const newEndDate =
      //   dateRange.endDate || new Date(finalFormData?.return_date);
      // newEndDate.setDate(newEndDate.getDate() + 1);

      let newEndDate;
      if (finalFormData?.return_date) {
        newEndDate = new Date(finalFormData.return_date);
      } else if (dateRange.endDate) {
        newEndDate = dateRange.endDate;
      } else {
        newEndDate = new Date(newStartDate);
        newEndDate.setDate(newEndDate.getDate() + 1);
      }

      setDateRange({
        startDate: newStartDate,
        endDate: newEndDate,
      });

      setFormData((prev) => ({
        ...prev,
        type: "roundtrip",
        departure_date: formatDate(newStartDate),
        return_date: formatDate(newEndDate),
      }));
    } else if (selectedTripType === "one-way") {
      setDateRange({
        startDate: dateRange.startDate || new Date(),
        endDate: null,
      });

      setFormData((prev) => ({
        ...prev,
        type: "oneway",
        departure_date: formatDate(dateRange.startDate || new Date()),
        return_date: null,
      }));
    } else {
      // Handle multi-city case
      setFormData((prev) => ({
        ...prev,
        type: "multicity",
      }));
    }

    // Reset invalid fields
    setInvalidFields1((prev) => ({
      ...prev,
      departure_date: false,
      return_date: false,
    }));

    // Inform parent with API type mapping (return/oneway/multicity)
    if (onFormChange) {
      const apiType =
        selectedTripType === "round-trip"
          ? "return"
          : selectedTripType === "one-way"
          ? "oneway"
          : "multicity";
      onFormChange({ type: apiType });
    }
  };

  const [flights, setFlights] = useState([
    {
      id: 1,
      origin: "",
      destination: "",
      startDate: null,
      originSearch: "",
      destinationSearch: "",
      originCity: "",
      destinationCity: "",
      isOriginOpen: false,
      isDestinationOpen: false,
    },
    {
      id: 2,
      origin: "",
      destination: "",
      startDate: null,
      originSearch: "",
      destinationSearch: "",
      originCity: "",
      destinationCity: "",
      isOriginOpen: false,
      isDestinationOpen: false,
    },
  ]);

  const addFlight = () => {
    if (flights.length < 5) {
      const nextId = flights.length + 1; // Calculate ID based on current length
      setFlights([
        ...flights,
        {
          id: nextId,
          origin: "",
          destination: "",
          startDate: null,
          originSearch: "",
          destinationSearch: "",
          originCity: "",
          destinationCity: "",
          isOriginOpen: false,
          isDestinationOpen: false,
        },
      ]);
    }
  };

  const removeFlight = () => {
    if (flights.length > 2) {
      setFlights(flights.slice(0, -1));
    }
  };

  const handleMultiCityChange = (id, field, value) => {
    const updatedFlights = flights.map((flight) =>
      flight.id === id ? { ...flight, [field]: value } : flight
    );
    setFlights(updatedFlights);
    setInvalidFields1((prev) => ({
      ...prev,
      [field]: false, // Reset the specific field (origin or destination)
    }));
  };

  // Add new state for tracking invalid fields
  const [invalidFields1, setInvalidFields1] = useState({
    cabin: false,
    origin: false,
    destination: false,
    departure_date: false,
    return_date: false,
  });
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

      // // Then check infant-specific limit
      // if (type === "infants" && prev.infants >= 2) {
      //   showNotification("Maximum 2 Infants are allowed");
      //   return prev;
      // }

      const newValue = prev[type] + 1;
      const updatedTravelers = { ...prev, [type]: newValue };

      setFormData((prevFormData) => ({
        ...prevFormData,
        AD: updatedTravelers.adults,
        CD: updatedTravelers.children,
        IN: updatedTravelers.infants,
      }));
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
      // // If reducing adults, check if infants need to be adjusted
      // if (type === "adults") {
      //   // Infants cannot exceed number of adults
      //   if (prev.infants > newValue) {
      //     updatedTravelers.infants = newValue;
      //     showNotification("Number of infants cannot exceed number of adults");
      //   }
      // }
      setFormData((prevFormData) => ({
        ...prevFormData,
        AD: updatedTravelers.adults,
        CD: updatedTravelers.children,
        IN: updatedTravelers.infants,
      }));
      return updatedTravelers;
    });
  };

  const totalTravelers =
    travelers?.adults + travelers?.children + travelers?.infants;

  // No local airport list; rely on payload labels and elastic results

  // Build a user-facing display label for inputs
  // const buildDisplayLabelFromOption = (opt) => {
  //   const name = opt?.label || ""; // airport name
  //   const location = opt?.city?.name_full || opt?.location || ""; // city name/full
  //   const code = opt?.airport_code || opt?.value || ""; // IATA code
  //   const parts = [name, location, code].filter(Boolean);
  //   return parts.join(" - ");
  // };
  // Build a user-facing display label for inputs
  const buildDisplayLabelFromOption = (opt) => {
    return opt?.label || ""; // Only return the label
  };
  // Build a full payload label like: City (CODE-Airport)
  const buildPayloadLabelFromOption = (opt) => {
    return opt?.label || ""; // Only return the label
  };

  // Build a full payload label like: City (CODE-Airport) and avoid duplication/country suffix
  // const buildPayloadLabelFromOption = (opt) => {
  //   let cityName =
  //     opt?.city?.name || opt?.city?.name_full || opt?.location || "";
  //   if (typeof cityName === "string") {
  //     if (cityName.includes(",")) cityName = cityName.split(",")[0].trim();
  //     cityName = cityName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  //   }
  //   const code = opt?.airport_code || opt?.value || "";
  //   let airportName = opt?.label || "";
  //   if (typeof airportName === "string") {
  //     airportName = airportName.replace(/\s*\([^)]*\)\s*$/, "").trim();
  //   }
  //   if (!cityName && !airportName && !code) return "";
  //   const codeDashAirport = code && airportName ? `${code}-${airportName}` : "";
  //   if (
  //     codeDashAirport &&
  //     typeof cityName === "string" &&
  //     cityName.includes(codeDashAirport)
  //   ) {
  //     return cityName;
  //   }
  //   if (cityName && code && airportName)
  //     return `${cityName} (${codeDashAirport})`;
  //   if (cityName && code) return `${cityName} (${code})`;
  //   return airportName || cityName || code;
  // };

  useEffect(() => {
    if (finalFormData) {
      const departureDate = finalFormData.departure_date
        ? new Date(finalFormData.departure_date)
        : new Date();
      const returnDate = finalFormData.return_date
        ? new Date(finalFormData.return_date)
        : new Date(new Date().setDate(new Date().getDate() + 1));

      setDateRange({
        startDate: departureDate,
        endDate: returnDate,
      });
      setFormData((prev) => ({
        ...prev,
        departure_date: finalFormData?.departure_date,
        return_date: finalFormData?.return_date,
        origin: finalFormData?.origin,
        originCity: finalFormData?.originCity || "",
        destination: finalFormData.destination,
        destinationCity: finalFormData?.destinationCity || "",
      }));
      setOriginSearch(finalFormData.originCity || finalFormData.origin || "");
      setDestinationSearch(
        finalFormData.destinationCity || finalFormData.destination || ""
      );
    }
  }, [finalFormData]);

  const navigate = useNavigate();
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const [sameLocationError, setSameLocationError] = useState(false); // Add this state

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Reset invalid fields
    setSameLocationError(false);
    const newInvalidFields = {
      cabin: false,
      origin: false,
      destination: false,
      departure_date: false,
      return_date: false,
    };

    // Validation checks
    const isCabinValid = tripType === "multi-city" || formData.cabin !== ""; // Allow any cabin for multi-city
    const isOriginValid = tripType === "multi-city" || formData.origin !== ""; // Allow any origin for multi-city
    const isDestinationValid =
      tripType === "multi-city" || formData.destination !== ""; // Allow any destination for multi-city
    const isDepartureDateValid =
      tripType === "multi-city" || formData.departure_date !== null; // Allow any departure date for multi-city
    const isReturnDateValid =
      tripType === "round-trip" ? formData.return_date !== null : true; // Only check return_date for round trips

    // Update invalid fields state
    if (!isCabinValid) {
      newInvalidFields.cabin = true;
    }
    if (!isOriginValid) {
      newInvalidFields.origin = true;
    }
    if (!isDestinationValid) {
      newInvalidFields.destination = true;
    }
    if (!isDepartureDateValid) {
      newInvalidFields.departure_date = true;
    }
    if (!isReturnDateValid) {
      newInvalidFields.return_date = true;
    }

    setInvalidFields1(newInvalidFields);

    // Stop submission if any field is invalid
    if (
      !isCabinValid ||
      !isOriginValid ||
      !isDestinationValid ||
      !isDepartureDateValid ||
      !isReturnDateValid
    ) {
      return;
    }

    setLoading(true);
    // Validation checks for multi-city
    if (tripType === "multi-city") {
      const origindestinationinfo = flights.map((flight) => ({
        origin: flight.origin || flight.originCity,
        destination: flight.destination || flight.destinationCity,
        departure_date: flight.startDate,
      }));

      const isValid = origindestinationinfo.every(
        (flight) =>
          (flight.origin || flight.originCity) &&
          (flight.destination || flight.destinationCity) &&
          flight.departure_date
      );

      if (!isValid) {
        // Set invalid fields for multi-city
        const newInvalidFields = {
          cabin: false,
          origin: false,
          destination: false,
          departure_date: false,
          return_date: false,
        };

        origindestinationinfo.forEach((flight) => {
          if (!(flight.origin || flight.originCity))
            newInvalidFields.origin = true;
          if (!(flight.destination || flight.destinationCity))
            newInvalidFields.destination = true;
          if (!flight.departure_date) newInvalidFields.departure_date = true;
        });

        setInvalidFields1(newInvalidFields);
        setLoading(false);
        return;
      }
    }
    if (
      (tripType === "one-way" || tripType === "round-trip") &&
      formData.origin &&
      formData.destination &&
      formData.origin === formData.destination
    ) {
      setSameLocationError(true);
      setLoading(false);
      return;
    }
    // For multi-city, check each flight
    if (tripType === "multi-city") {
      const hasSameOriginDestination = flights.some(
        (flight) =>
          (flight.origin || flight.originCity) &&
          (flight.destination || flight.destinationCity) &&
          (flight.origin || flight.originCity) ===
            (flight.destination || flight.destinationCity)
      );
      if (hasSameOriginDestination) {
        setSameLocationError(true);
        setLoading(false);
        return;
      }
    }

    let finalFormData;
    const currencyId = localStorage.getItem("selectedCurrencyId"); // Retrieve currency ID from local storage
    if (tripType === "one-way") {
      finalFormData = {
        // api: "mistifly",
        currency_id: currencyId,
        type: "oneway",
        origin: formData.origin,
        destination: formData.destination,
        departure_date: formatDate(dateRange.startDate),
        cabin: formData.cabin,
        AD: formData.AD,
        CD: formData.CD,
        IN: formData.IN,
      };
    } else if (tripType === "round-trip") {
      finalFormData = {
        // api: "mistifly",
        currency_id: currencyId,
        type: "return",
        origin: formData.origin,
        destination: formData.destination,
        departure_date: formatDate(dateRange.startDate),
        return_date: formatDate(dateRange.endDate),
        cabin: formData.cabin,
        AD: formData.AD,
        CD: formData.CD,
        IN: formData.IN,
      };
    } else if (tripType === "multi-city") {
      const origindestinationinfo = flights.map((flight) => ({
        origin: flight.origin || flight.originCity,
        destination: flight.destination || flight.destinationCity,
        departure_date: flight.startDate,
      }));

      const isValid = origindestinationinfo.every(
        (flight) =>
          (flight.origin || flight.originCity) &&
          (flight.destination || flight.destinationCity) &&
          flight.departure_date
      );

      if (!isValid) {
        alert("Please fill in all required fields for multi-city search.");
        setLoading(false);
        return;
      }

      finalFormData = {
        // api: "mistifly",
        currency_id: currencyId,
        type: "multicity",
        origindestinationinfo: origindestinationinfo,
        cabin: formData.cabin,
        AD: formData.AD,
        CD: formData.CD,
        IN: formData.IN,
      };
    }
    // Persist search payload to localStorage (one-way, round-trip, and multi-city)
    try {
      const payloadToStore = {
        ...finalFormData,
        originCity: formData.originCity,
        destinationCity: formData.destinationCity,
      };
      localStorage.setItem(
        "flightSearchPayload",
        JSON.stringify(payloadToStore)
      );

      // console.table(finalFormData);
      const mistiflyResponse = await axios.post(
        `${apiBaseUrl}flight/searchflights`,
        finalFormData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(finalFormData, "finalFormDatasaaaaa");

      const finalFormDataCopy = { ...finalFormData };
      delete finalFormDataCopy.api;
      const searchId = mistiflyResponse.data.data.searchId; // Extract searchId
      const originCity = formData.originCity.toLowerCase();
      const originAirportCode = formData.origin.toLowerCase();
      const tripType =
        finalFormData.type.toLowerCase() === "oneway"
          ? "one-way"
          : finalFormData.type.toLowerCase() === "return"
          ? "round-trip"
          : "multicity"; // Add multi-city condition

      // Construct the query string
      const queryParamsRound = {
        searchId: `${searchId}`,
        originCity: originCity,
        originAirportCode: originAirportCode,
        tripType: tripType,
      };
      const additionalParamRound = `cheap-flights-${queryParamsRound.originCity}-${queryParamsRound.originAirportCode}-to-${queryParamsRound.originCity}-${queryParamsRound.originAirportCode}`;
      // console.log(additionalParamRound, "additionalParamRound is");
      // Construct URL based on trip type
      let newUrl = "";
      // Navigate based on the trip type
      if (finalFormData.type === "return") {
        // navigate(`searchh/cheap-flights/?searchId=${searchId}`);
        // Construct the new URL with cheap-flights in the path
        newUrl = `/en/flights/search/${queryParamsRound.searchId}/${additionalParamRound}/${queryParamsRound.tripType}`;
      } else if (finalFormData.type === "multicity") {
        // Extract multi-city flight details from finalFormData
        const queryParamsMulti = finalFormData.origindestinationinfo
          .map(
            (flight) =>
              `${flight.origin.toLowerCase()}-${flight.destination.toLowerCase()}`
          )
          .join("&"); // Join without indexes
        // Multi-city URL structure
        newUrl = `/en/flights/search/${queryParamsRound.searchId}/${queryParamsRound.tripType}?${queryParamsMulti}`;
      } else {
        const tripType =
          finalFormData.type.toLowerCase() === "oneway"
            ? "one-way"
            : "round-trip";

        // Construct the query string
        const queryParams = {
          searchId: `${searchId}`,
          originCity: originCity,
          originAirportCode: originAirportCode,
          tripType: tripType,
        };
        const additionalParam = `cheap-flights-${queryParams.originCity}-${queryParams.originAirportCode}`;

        // Construct the new URL with cheap-flights in the path
        newUrl = `/en/flights/search/${queryParams.searchId}/${additionalParam}/${queryParams.tripType}`;
      }
      // Replace the navigate(newUrl) line with:
      navigate(newUrl, {
        state: {
          finalFormData: {
            ...finalFormData,
            timestamp: Date.now(), // Add timestamp to force refresh
          },
          searchParams: {
            originCity,
            originAirportCode,
            cabin: finalFormData.cabin,
            departure_date: finalFormData.departure_date,
            return_date: finalFormData.return_date,
            AD: finalFormData.AD,
            CD: finalFormData.CD,
            IN: finalFormData.IN,
            tripType,
            searchId: searchId, // Include searchId in params
          },
          queryParamsRound, // Include round trip params
          additionalParamRound, // Include additional params
          timestamp: Date.now(),
        },
        // replace: true,
      });
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setErrorMessage(
          error.response.data.message || "An error occurred. Please try again."
        );
        setShowErrorModal(true);
      }
      if (error.response && error.response.status === 500) {
        // s.log("Mistifly API returned a 500 error.");
      }
    } finally {
      setLoading(false);
      toggleExpand();
    }
  };

  // Add search functionality states for origin and destination
  const [originSearch, setOriginSearch] = useState("");
  const [destinationSearch, setDestinationSearch] = useState("");
  const [isOriginOpen, setIsOriginOpen] = useState(false);
  const [isDestinationOpen, setIsDestinationOpen] = useState(false);
  const [originApiResults, setOriginApiResults] = useState([]);
  const [destinationApiResults, setDestinationApiResults] = useState([]);
  const [isOriginLoading, setIsOriginLoading] = useState(false);
  const [isDestinationLoading, setIsDestinationLoading] = useState(false);
  const [originRecentSearches, setOriginRecentSearches] = useState([]);
  const [destinationRecentSearches, setDestinationRecentSearches] = useState(
    []
  );

  // Per-flight results and loading for multi-city to avoid shared-state flicker
  const [multiOriginResults, setMultiOriginResults] = useState({});
  const [multiDestinationResults, setMultiDestinationResults] = useState({});
  const [multiOriginLoading, setMultiOriginLoading] = useState({});
  const [multiDestinationLoading, setMultiDestinationLoading] = useState({});

  // Add refs for dropdowns
  const originDropdownRef = useRef(null);
  const destinationDropdownRef = useRef(null);
  // Multi-city dropdown containers per flight id
  const multiOriginDropdownRefs = useRef({});
  const multiDestinationDropdownRefs = useRef({});

  // Add elastic search URL
  const elasticUrl = import.meta.env.VITE_API__ELASTICSEARCH_BASE_URL;

  // Search functions for origin
  const handleOriginSearchChange = (e) => {
    const value = e.target.value;
    setOriginSearch(value);
    setFormData((prev) => ({
      ...prev,
      origin: "",
      originCity: "",
    }));

    if (value.length < 3) {
      setOriginApiResults([]);
    }
  };

  const handleOriginClear = () => {
    setOriginSearch("");
    setFormData((prev) => ({
      ...prev,
      origin: "",
      originCity: "",
    }));
    setIsOriginOpen(false);
  };

  const handleOriginLocationSelect = (option) => {
    setFormData((prev) => ({
      ...prev,
      origin: option.airport_code || "",
      originCity: buildPayloadLabelFromOption(option),
    }));
    setOriginSearch(buildDisplayLabelFromOption(option));
    setIsOriginOpen(false);
    setInvalidFields1((prev) => ({
      ...prev,
      origin: false,
    }));

    // Update recent searches
    setOriginRecentSearches((prev) => {
      if (!prev.some((search) => search.id === option.id)) {
        return [...prev, option];
      }
      return prev;
    });

    if (onFormChange) {
      onFormChange({
        origin: option.airport_code || "",
        originCity: option.label || "",
      });
    }
  };

  // Search functions for destination
  const handleDestinationSearchChange = (e) => {
    const value = e.target.value;
    setDestinationSearch(value);
    setFormData((prev) => ({
      ...prev,
      destination: "",
      destinationCity: "",
    }));

    if (value.length < 3) {
      setDestinationApiResults([]);
    }
  };

  const handleDestinationClear = () => {
    setDestinationSearch("");
    setFormData((prev) => ({
      ...prev,
      destination: "",
      destinationCity: "",
    }));
    setIsDestinationOpen(false);
  };

  const handleDestinationLocationSelect = (option) => {
    setFormData((prev) => ({
      ...prev,
      destination: option.airport_code || "",
      destinationCity: buildPayloadLabelFromOption(option),
    }));
    setDestinationSearch(buildDisplayLabelFromOption(option));
    setIsDestinationOpen(false);
    setInvalidFields1((prev) => ({
      ...prev,
      destination: false,
    }));

    // Update recent searches
    setDestinationRecentSearches((prev) => {
      if (!prev.some((search) => search.id === option.id)) {
        return [...prev, option];
      }
      return prev;
    });

    if (onFormChange) {
      onFormChange({
        destination: option.airport_code || "",
        destinationCity: option.label || "",
      });
    }
  };

  // Elastic search for origin
  useEffect(() => {
    const fetchOriginResults = async () => {
      if (originSearch.length >= 3) {
        setIsOriginLoading(true);
        try {
          const response = await axios.get(
            `${elasticUrl}search?q=${originSearch}&type=airport&page=1&limit=10`
          );
          setOriginApiResults(response.data);
        } catch (error) {
          console.error("Error fetching origin results:", error);
        } finally {
          setIsOriginLoading(false);
        }
      }
    };

    const timeoutId = setTimeout(() => {
      fetchOriginResults();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [originSearch, elasticUrl]);

  // Elastic search for destination
  useEffect(() => {
    const fetchDestinationResults = async () => {
      if (destinationSearch.length >= 3) {
        setIsDestinationLoading(true);
        try {
          const response = await axios.get(
            `${elasticUrl}search?q=${destinationSearch}&type=airport&page=1&limit=10`
          );
          setDestinationApiResults(response.data);
        } catch (error) {
          console.error("Error fetching destination results:", error);
        } finally {
          setIsDestinationLoading(false);
        }
      }
    };

    const timeoutId = setTimeout(() => {
      fetchDestinationResults();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [destinationSearch, elasticUrl]);

  // Elastic search for multi-city origin (fetch only for the focused/open field)
  useEffect(() => {
    const openFlight = flights.find((f) => f.isOriginOpen);
    const query = openFlight?.originSearch || "";
    const flightId = openFlight?.id;
    if (!openFlight || query.length < 3) return;

    let cancelled = false;
    setMultiOriginLoading((prev) => ({ ...prev, [flightId]: true }));
    const timeoutId = setTimeout(async () => {
      try {
        const response = await axios.get(
          `${elasticUrl}search?q=${query}&type=airport&page=1&limit=10`
        );
        if (!cancelled) {
          setMultiOriginResults((prev) => ({
            ...prev,
            [flightId]: response.data,
          }));
        }
      } catch (error) {
        if (!cancelled)
          console.error("Error fetching multi-city origin results:", error);
      } finally {
        if (!cancelled)
          setMultiOriginLoading((prev) => ({ ...prev, [flightId]: false }));
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [flights, elasticUrl]);

  // Elastic search for multi-city destination (fetch only for the focused/open field)
  useEffect(() => {
    const openFlight = flights.find((f) => f.isDestinationOpen);
    const query = openFlight?.destinationSearch || "";
    const flightId = openFlight?.id;
    if (!openFlight || query.length < 3) return;

    let cancelled = false;
    setMultiDestinationLoading((prev) => ({ ...prev, [flightId]: true }));
    const timeoutId = setTimeout(async () => {
      try {
        const response = await axios.get(
          `${elasticUrl}search?q=${query}&type=airport&page=1&limit=10`
        );
        if (!cancelled)
          setMultiDestinationResults((prev) => ({
            ...prev,
            [flightId]: response.data,
          }));
      } catch (error) {
        if (!cancelled)
          console.error(
            "Error fetching multi-city destination results:",
            error
          );
      } finally {
        if (!cancelled)
          setMultiDestinationLoading((prev) => ({
            ...prev,
            [flightId]: false,
          }));
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [flights, elasticUrl]);

  // Handle outside clicks for origin dropdown
  useEffect(() => {
    const handleOriginClickOutside = (event) => {
      if (
        originDropdownRef.current &&
        !originDropdownRef.current.contains(event.target)
      ) {
        setIsOriginOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOriginClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleOriginClickOutside);
    };
  }, []);

  // Handle outside clicks for destination dropdown
  useEffect(() => {
    const handleDestinationClickOutside = (event) => {
      if (
        destinationDropdownRef.current &&
        !destinationDropdownRef.current.contains(event.target)
      ) {
        setIsDestinationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleDestinationClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleDestinationClickOutside);
    };
  }, []);

  // Close opened multi-city dropdowns on outside click (per-flight, per-field)
  useEffect(() => {
    const handleOutside = (event) => {
      setFlights((prevFlights) => {
        let anyChanged = false;
        const updated = prevFlights.map((flight) => {
          let closeOrigin = false;
          let closeDestination = false;
          if (flight.isOriginOpen) {
            const container = multiOriginDropdownRefs.current[flight.id];
            if (container && !container.contains(event.target)) {
              closeOrigin = true;
            }
          }
          if (flight.isDestinationOpen) {
            const container = multiDestinationDropdownRefs.current[flight.id];
            if (container && !container.contains(event.target)) {
              closeDestination = true;
            }
          }
          if (closeOrigin || closeDestination) {
            anyChanged = true;
            return {
              ...flight,
              isOriginOpen: closeOrigin ? false : flight.isOriginOpen,
              isDestinationOpen: closeDestination
                ? false
                : flight.isDestinationOpen,
            };
          }
          return flight;
        });
        return anyChanged ? updated : prevFlights;
      });
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Add this handler function with your other functions
  const handleSwapLocations = () => {
    const newOrigin = formData.destination;
    const newDestination = formData.origin;
    const newOriginCity = formData.destinationCity;
    const newDestinationCity = formData.originCity;

    // Update form state
    setFormData((prev) => ({
      ...prev,
      origin: newOrigin,
      destination: newDestination,
      originCity: newOriginCity,
      destinationCity: newDestinationCity,
    }));

    // Update visible inputs with full labels
    const newOriginLabel = newOriginCity || newOrigin || "";
    const newDestinationLabel = newDestinationCity || newDestination || "";
    setOriginSearch(newOriginLabel);
    setDestinationSearch(newDestinationLabel);

    // Keep recent searches arrays as-is
    setOriginRecentSearches((prev) => [...prev]);
    setDestinationRecentSearches((prev) => [...prev]);

    if (onFormChange) {
      onFormChange({
        origin: newOrigin,
        destination: newDestination,
        originCity: newOriginCity,
        destinationCity: newDestinationCity,
      });
    }
  };
  // First add the handler function for multi-city reverser
  const handleMultiCitySwap = (flightId) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) => {
        if (flight.id === flightId) {
          return {
            ...flight,
            origin: flight.destination,
            destination: flight.origin,
            originSearch: flight.destinationSearch,
            destinationSearch: flight.originSearch,
          };
        }
        return flight;
      })
    );
  };

  // Multi-city origin search handlers
  const handleMultiCityOriginSearchChange = (flightId, value) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? { ...flight, originSearch: value, origin: "", originCity: "" }
          : flight
      )
    );

    if (value.length < 3) {
      setOriginApiResults([]);
    }
  };

  const handleMultiCityOriginClear = (flightId) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? {
              ...flight,
              originSearch: "",
              origin: "",
              originCity: "",
              isOriginOpen: false,
            }
          : flight
      )
    );
  };

  const handleMultiCityOriginFocus = (flightId) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) => ({
        ...flight,
        isOriginOpen: flight.id === flightId,
      }))
    );
  };

  const handleMultiCityOriginLocationSelect = (flightId, option) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? {
              ...flight,
              origin: option.airport_code || "",
              originCity: option.label || "",
              originSearch: option.label || "",
              isOriginOpen: false,
              // Close destination dropdown too to avoid concurrent fetching flicker
              isDestinationOpen: false,
            }
          : flight
      )
    );

    setInvalidFields1((prev) => ({
      ...prev,
      origin: false,
    }));

    // Update recent searches
    setOriginRecentSearches((prev) => {
      if (!prev.some((search) => search.id === option.id)) {
        return [...prev, option];
      }
      return prev;
    });
  };

  // Multi-city destination search handlers
  const handleMultiCityDestinationSearchChange = (flightId, value) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? {
              ...flight,
              destinationSearch: value,
              destination: "",
              destinationCity: "",
            }
          : flight
      )
    );

    if (value.length < 3) {
      setDestinationApiResults([]);
    }
  };

  const handleMultiCityDestinationClear = (flightId) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? {
              ...flight,
              destinationSearch: "",
              destination: "",
              destinationCity: "",
              isDestinationOpen: false,
            }
          : flight
      )
    );
  };

  const handleMultiCityDestinationFocus = (flightId) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) => ({
        ...flight,
        isDestinationOpen: flight.id === flightId,
      }))
    );
  };

  const handleMultiCityDestinationLocationSelect = (flightId, option) => {
    setFlights((prevFlights) =>
      prevFlights.map((flight) =>
        flight.id === flightId
          ? {
              ...flight,
              destination: option.airport_code || "",
              destinationCity: option.label || "",
              destinationSearch: option.label || "",
              isDestinationOpen: false,
              // Close origin dropdown too to avoid concurrent fetching flicker
              isOriginOpen: false,
            }
          : flight
      )
    );

    setInvalidFields1((prev) => ({
      ...prev,
      destination: false,
    }));

    // Update recent searches
    setDestinationRecentSearches((prev) => {
      if (!prev.some((search) => search.id === option.id)) {
        return [...prev, option];
      }
      return prev;
    });
  };

  // Initialize search values when component loads with existing form data
  useEffect(() => {
    if (finalFormData) {
      if (finalFormData.origin || finalFormData.originCity) {
        setOriginSearch(finalFormData.originCity || finalFormData.origin || "");
      }
      if (finalFormData.destination || finalFormData.destinationCity) {
        setDestinationSearch(
          finalFormData.destinationCity || finalFormData.destination || ""
        );
      }
    }
  }, [finalFormData]);

  return (
    <>
      <div className="content-transition">
        <form onSubmit={handleSubmit}>
          <div className="homePageSearchForm1">
            <div className="homePageRadioGroupContainer">
              <label className="homePageRadiolabel">
                <input
                  type="radio"
                  name="trip"
                  value="round-trip"
                  className="homePageCustomRadio"
                  checked={tripType === "round-trip"}
                  onChange={handleTripChange}
                />
                <span>Round-trip</span>
              </label>
              <label className="homePageRadiolabel">
                <input
                  type="radio"
                  name="trip"
                  value="one-way"
                  // defaultChecked
                  className="homePageCustomRadio"
                  checked={tripType === "one-way"}
                  onChange={handleTripChange}
                />
                <span>One-way</span>
              </label>
              <label className="homePageRadiolabel">
                <input
                  type="radio"
                  name="trip"
                  value="multi-city"
                  className="homePageCustomRadio"
                  checked={tripType === "multi-city"}
                  onChange={handleTripChange}
                />
                <span>Multi-city</span>
              </label>
            </div>

            {/* commmenting */}

            <div className="homePageSearchFormGroup">
              <Select
                options={options}
                styles={customStyles4}
                className={`${
                  invalidFields1.cabin ? " invlaidFlightSearchColor1" : ""
                }`}
                placeholder="Cabin Class"
                defaultValue={options[0]} // Set default value to Economy Class
                value={options.find((opt) => opt.value === formData.cabin)} // Add this line
                onChange={(selected) => {
                  setFormData((prev) => ({
                    ...prev,
                    cabin: selected.value,
                  }));
                  setInvalidFields1((prev) => ({
                    ...prev,
                    cabin: false,
                  }));
                }}
                noOptionsMessage={() => "No Type found"}
              />
              {invalidFields1.cabin && (
                <div className="homeSearchErrorMessage">
                  Please select cabin class.
                </div>
              )}
            </div>
          </div>
          <div
            className={`homePageSearchForm collectiveTriper ${
              tripType === "multi-city" ? "hiddenIT" : ""
            }`}
          >
            {tripType !== "multi-city" && (
              <>
                <div
                  className={`homePageSearchFormGroup oneWayTrip ${classNameOneTriper} ${
                    invalidFields1.origin ? "invlaidFlightSearchColor1" : ""
                  }`}
                  ref={originDropdownRef}
                >
                  <svg
                    className="frontliner"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.9991 0C6.00516 0 2.75586 3.2493 2.75586 7.2432C2.75586 12.1998 9.23785 19.4763 9.51383 19.7836C9.77305 20.0723 10.2256 20.0718 10.4844 19.7836C10.7604 19.4763 17.2423 12.1998 17.2423 7.2432C17.2423 3.2493 13.993 0 9.9991 0ZM9.9991 10.8875C7.98965 10.8875 6.35488 9.25266 6.35488 7.2432C6.35488 5.23375 7.98969 3.59898 9.9991 3.59898C12.0085 3.59898 13.6433 5.23379 13.6433 7.24324C13.6433 9.2527 12.0085 10.8875 9.9991 10.8875Z"
                      fill="var(--primary-color)"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="From Where?"
                    value={
                      originSearch.length > 21
                        ? `${originSearch.slice(0, 21)}...`
                        : originSearch
                    }
                    onChange={handleOriginSearchChange}
                    onFocus={() => setIsOriginOpen(true)}
                  />
                  {originSearch && (
                    <button
                      type="button"
                      className="hotel-search-clear-btn flightsSearchClearer"
                      onClick={handleOriginClear}
                      style={{
                        opacity: !isOriginOpen || !originSearch ? 0 : 1, // Hide when selected or empty
                        transition: "opacity 0.1s ease", // Smooth transition for opacity change
                      }}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  )}

                  {isOriginOpen && (
                    <div className="hotel-search-dropdown flights-search-dropdown">
                      {originSearch?.length === 0 ? (
                        originRecentSearches?.length > 0 ? (
                          <div className="recent-searches">
                            <h3>Recent Searches</h3>
                            {originRecentSearches.map((search) => (
                              <div
                                key={search.id}
                                className="hotel-search-dropdown-item"
                                onClick={() =>
                                  handleOriginLocationSelect(search)
                                }
                              >
                                <i
                                  className={`${search.icon} hotel-search-dropdown-icon`}
                                ></i>
                                <div>
                                  <div className="hotel-search-label">
                                    {search.label}
                                  </div>
                                  <div className="hotel-search-location">
                                    {search.location}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : null
                      ) : (
                        <div>
                          {originSearch?.length < 3 || isOriginLoading ? (
                            <div className="elasticLoadingContainer elasticLoadingContainerF">
                              <img
                                src={HOTELS.elasticSearchLoader}
                                alt="Loading..."
                                className="loading-spinner"
                              />
                            </div>
                          ) : originApiResults?.results?.length > 0 ? (
                            originApiResults.results.map((result) => (
                              <div
                                key={result.id}
                                className="hotel-search-dropdown-item"
                                onClick={() =>
                                  handleOriginLocationSelect({
                                    label: result.name,
                                    id: result.id,
                                    location:
                                      result.city?.name_full ||
                                      result.name_full,
                                    city: result.city,
                                    country_code: result.country_code,
                                    type: result.type,
                                    airport_code:
                                      result.code ||
                                      result.iata_code ||
                                      result.airport_code ||
                                      result.id,
                                    icon:
                                      result.type === "airport"
                                        ? "fas fa-plane"
                                        : result.type === "hotel"
                                        ? "fas fa-hotel"
                                        : "fas fa-map-marker-alt",
                                  })
                                }
                              >
                                <i
                                  className={`${
                                    result.type === "airport"
                                      ? "fas fa-plane"
                                      : result.type === "hotel"
                                      ? "fas fa-hotel"
                                      : "fas fa-map-marker-alt"
                                  } hotel-search-dropdown-icon`}
                                ></i>
                                <div>
                                  <div className="hotel-search-label">
                                    {result.name}
                                  </div>
                                  <div className="hotel-search-location">
                                    {result.type === "hotel"
                                      ? result?.hotel_details?.address
                                      : result?.name_full || result?.name_full}
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="no-results-message">
                              No matching options found.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  {invalidFields1.origin && (
                    <div className="homeSearchErrorMessage">
                      Please select a location.
                    </div>
                  )}
                </div>
                <div
                  className={`Reverser ${classNameReverser || ""}`}
                  onClick={handleSwapLocations}
                  style={{ cursor: "pointer" }}
                >
                  {/* <img src={FLIGHTS.Reversericon} alt="Reversericon" /> */}
                  <svg
                    width="21"
                    height="22"
                    viewBox="0 0 21 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.1728 13.1485L2.86233 13.1485L6.08219 16.3683"
                      stroke="var(--primary-color)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2.86233 8.85159L17.1728 8.85159L13.953 5.63173"
                      stroke="var(--primary-color)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div
                  className={`homePageSearchFormGroup oneWayTrip ${classNameOneTriper} ${
                    invalidFields1.destination
                      ? "invlaidFlightSearchColor1"
                      : ""
                  }`}
                  ref={destinationDropdownRef}
                >
                  <svg
                    className="frontliner"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.9991 0C6.00516 0 2.75586 3.2493 2.75586 7.2432C2.75586 12.1998 9.23785 19.4763 9.51383 19.7836C9.77305 20.0723 10.2256 20.0718 10.4844 19.7836C10.7604 19.4763 17.2423 12.1998 17.2423 7.2432C17.2423 3.2493 13.993 0 9.9991 0ZM9.9991 10.8875C7.98965 10.8875 6.35488 9.25266 6.35488 7.2432C6.35488 5.23375 7.98969 3.59898 9.9991 3.59898C12.0085 3.59898 13.6433 5.23379 13.6433 7.24324C13.6433 9.2527 12.0085 10.8875 9.9991 10.8875Z"
                      fill="var(--primary-color)"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Where to?"
                    value={
                      destinationSearch.length > 21
                        ? `${destinationSearch.slice(0, 21)}...`
                        : destinationSearch
                    }
                    onChange={handleDestinationSearchChange}
                    onFocus={() => setIsDestinationOpen(true)}
                  />
                  {destinationSearch && (
                    <button
                      type="button"
                      className="hotel-search-clear-btn flightsSearchClearer"
                      onClick={handleDestinationClear}
                      style={{
                        opacity:
                          !isDestinationOpen || !destinationSearch ? 0 : 1, // Hide when selected or empty
                        transition: "opacity 0.1s ease", // Smooth transition for opacity change
                      }}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  )}
                  {isDestinationOpen && (
                    <div className="hotel-search-dropdown flights-search-dropdown">
                      {destinationSearch?.length === 0 ? (
                        destinationRecentSearches?.length > 0 ? (
                          <div className="recent-searches">
                            <h3>Recent Searches</h3>
                            {destinationRecentSearches.map((search) => (
                              <div
                                key={search.id}
                                className="hotel-search-dropdown-item"
                                onClick={() =>
                                  handleDestinationLocationSelect(search)
                                }
                              >
                                <i
                                  className={`${search.icon} hotel-search-dropdown-icon`}
                                ></i>
                                <div>
                                  <div className="hotel-search-label">
                                    {search.label}
                                  </div>
                                  <div className="hotel-search-location">
                                    {search.location}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : null
                      ) : (
                        <div>
                          {destinationSearch?.length < 3 ||
                          isDestinationLoading ? (
                            <div className="elasticLoadingContainer elasticLoadingContainerF">
                              <img
                                src={HOTELS.elasticSearchLoader}
                                alt="Loading..."
                                className="loading-spinner"
                              />
                            </div>
                          ) : destinationApiResults?.results?.length > 0 ? (
                            destinationApiResults.results.map((result) => (
                              <div
                                key={result.id}
                                className="hotel-search-dropdown-item"
                                onClick={() =>
                                  handleDestinationLocationSelect({
                                    label: result.name,
                                    id: result.id,
                                    location:
                                      result.city?.name_full ||
                                      result.name_full,
                                    city: result.city,
                                    country_code: result.country_code,
                                    type: result.type,
                                    airport_code:
                                      result.code ||
                                      result.iata_code ||
                                      result.airport_code ||
                                      result.id,
                                    icon:
                                      result.type === "airport"
                                        ? "fas fa-plane"
                                        : result.type === "hotel"
                                        ? "fas fa-hotel"
                                        : "fas fa-map-marker-alt",
                                  })
                                }
                              >
                                <i
                                  className={`${
                                    result.type === "airport"
                                      ? "fas fa-plane"
                                      : result.type === "hotel"
                                      ? "fas fa-hotel"
                                      : "fas fa-map-marker-alt"
                                  } hotel-search-dropdown-icon`}
                                ></i>
                                <div>
                                  <div className="hotel-search-label">
                                    {result.name}
                                  </div>
                                  <div className="hotel-search-location">
                                    {result.type === "hotel"
                                      ? result?.hotel_details?.address
                                      : result?.name_full || result?.name_full}
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="no-results-message">
                              No matching options found.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  {invalidFields1.destination && (
                    <div className="homeSearchErrorMessage">
                      Please select a Destination.
                    </div>
                  )}
                </div>
                {sameLocationError && (
                  <div className="homeSearchErrorMessage">
                    Origin and Destination cannot be the same.
                  </div>
                )}

                {tripType === "one-way" && (
                  <>
                    <div
                      className={`picker-section oneWayTripPicker triperofOneWay ${
                        classNameDaterange || ""
                      }`}
                    >
                      <DatePicker
                        mode="single"
                        onChange={(date) => {
                          const formattedDate = new Date(date);
                          handleDateRangeChange({
                            startDate: formattedDate,
                            endDate: null,
                          });
                        }}
                        value={{
                          startDate:
                            dateRange.startDate instanceof Date
                              ? dateRange.startDate
                              : new Date(dateRange.startDate),
                        }}
                        className={
                          invalidFields1.departure_date
                            ? "invlaidFlightSearchColor1"
                            : ""
                        }
                      />
                      {invalidFields1.departure_date && (
                        <div className="homeSearchErrorMessage1">
                          Please select a departure date
                        </div>
                      )}
                    </div>
                  </>
                )}
                {tripType === "round-trip" && (
                  <>
                    <div
                      className={`picker-section oneWayTripPicker ${
                        classNameDaterange || ""
                      }`}
                    >
                      <DatePicker
                        mode="range"
                        onChange={handleDateRangeChange}
                        value={dateRange}
                        className={`${
                          invalidFields1.departure_date ||
                          invalidFields1.return_date
                            ? "invlaidFlightSearchColor1"
                            : ""
                        }`}
                      />
                      {(invalidFields1.departure_date ||
                        invalidFields1.return_date) && (
                        <div className="homeSearchErrorMessage1">
                          Please select both departure and return dates
                        </div>
                      )}
                    </div>
                  </>
                )}
                <div
                  className={`homePageSearchFormGroup ${
                    classNameTravelers || ""
                  }`}
                >
                  <svg
                    className="frontliner frontliner3"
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
                      <div className="travelerDropdownMenu1">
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
                          <div className="traveler-limit-message">
                            {notification}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <button type="submit" className="homePageSearchFormGroupButton">
                  Search
                </button>
              </>
            )}
          </div>
          {tripType === "multi-city" && (
            <div className="homePageSearchFormMulticitier">
              {flights.map((flight) => (
                <div key={flight.id} className="homePageSearchFormMultiCity">
                  <div className="homePageSearchFormMultiCityHead">
                    <h2>Flight {flight.id}</h2>
                    {flights.length > 2 &&
                      flight.id === flights[flights.length - 1].id && (
                        <p
                          type="button"
                          onClick={removeFlight}
                          className="multiCityAddMoreFlightButton"
                        >
                          Remove
                        </p>
                      )}
                  </div>
                  <div className="homePageSearchForm">
                    <div
                      className={`homePageSearchFormGroup MultiCityTrip ${classNameOneTriper} ${
                        invalidFields1.origin ? "invlaidFlightSearchColor1" : ""
                      }`}
                      ref={(el) =>
                        (multiOriginDropdownRefs.current[flight.id] = el)
                      }
                    >
                      <svg
                        className="frontliner"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.9991 0C6.00516 0 2.75586 3.2493 2.75586 7.2432C2.75586 12.1998 9.23785 19.4763 9.51383 19.7836C9.77305 20.0723 10.2256 20.0718 10.4844 19.7836C10.7604 19.4763 17.2423 12.1998 17.2423 7.2432C17.2423 3.2493 13.993 0 9.9991 0ZM9.9991 10.8875C7.98965 10.8875 6.35488 9.25266 6.35488 7.2432C6.35488 5.23375 7.98969 3.59898 9.9991 3.59898C12.0085 3.59898 13.6433 5.23379 13.6433 7.24324C13.6433 9.2527 12.0085 10.8875 9.9991 10.8875Z"
                          fill="var(--primary-color)"
                        />
                      </svg>
                      <input
                        type="text"
                        placeholder="From Where?"
                        value={flight.originSearch || ""}
                        onChange={(e) =>
                          handleMultiCityOriginSearchChange(
                            flight.id,
                            e.target.value
                          )
                        }
                        onFocus={() => handleMultiCityOriginFocus(flight.id)}
                      />
                      {flight.originSearch && (
                        <button
                          type="button"
                          className="hotel-search-clear-btn flightsSearchClearerr"
                          onClick={() => handleMultiCityOriginClear(flight.id)}
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      )}

                      {flight.isOriginOpen && (
                        <div className="hotel-search-dropdown flights-search-dropdown">
                          {flight.originSearch?.length === 0 ? (
                            originRecentSearches?.length > 0 ? (
                              <div className="recent-searches">
                                <h3>Recent Searches</h3>
                                {originRecentSearches.map((search) => (
                                  <div
                                    key={search.id}
                                    className="hotel-search-dropdown-item"
                                    onMouseDown={() =>
                                      handleMultiCityOriginLocationSelect(
                                        flight.id,
                                        search
                                      )
                                    }
                                  >
                                    <i
                                      className={`${search.icon} hotel-search-dropdown-icon`}
                                    ></i>
                                    <div>
                                      <div className="hotel-search-label">
                                        {search.label}
                                      </div>
                                      <div className="hotel-search-location">
                                        {search.location}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : null
                          ) : (
                            <div>
                              {flight.originSearch?.length < 3 ||
                              multiOriginLoading[flight.id] ? (
                                <div className="elasticLoadingContainer">
                                  <img
                                    src={HOTELS.elasticSearchLoader}
                                    alt="Loading..."
                                    className="loading-spinner"
                                  />
                                </div>
                              ) : multiOriginResults[flight.id]?.results
                                  ?.length > 0 ? (
                                multiOriginResults[flight.id].results.map(
                                  (result) => (
                                    <div
                                      key={result.id}
                                      className="hotel-search-dropdown-item"
                                      onMouseDown={() =>
                                        handleMultiCityOriginLocationSelect(
                                          flight.id,
                                          {
                                            label: result.name,
                                            id: result.id,
                                            location:
                                              result.city?.name_full ||
                                              result.name_full,
                                            city: result.city,
                                            country_code: result.country_code,
                                            type: result.type,
                                            airport_code:
                                              result.code ||
                                              result.iata_code ||
                                              result.airport_code ||
                                              result.id,
                                            icon:
                                              result.type === "airport"
                                                ? "fas fa-plane"
                                                : result.type === "hotel"
                                                ? "fas fa-hotel"
                                                : "fas fa-map-marker-alt",
                                          }
                                        )
                                      }
                                    >
                                      <i
                                        className={`${
                                          result.type === "airport"
                                            ? "fas fa-plane"
                                            : result.type === "hotel"
                                            ? "fas fa-hotel"
                                            : "fas fa-map-marker-alt"
                                        } hotel-search-dropdown-icon`}
                                      ></i>
                                      <div>
                                        <div className="hotel-search-label">
                                          {result.name}
                                        </div>
                                        <div className="hotel-search-location">
                                          {result.type === "hotel"
                                            ? result?.hotel_details?.address
                                            : result?.name_full ||
                                              result?.name_full}
                                        </div>
                                      </div>
                                    </div>
                                  )
                                )
                              ) : (
                                <div className="no-results-message">
                                  No matching options found.
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {invalidFields1.origin && (
                        <div className="homeSearchErrorMessage">
                          Please select a location.
                        </div>
                      )}
                    </div>
                    {/* Add reverser button here */}
                    <div
                      className={`ReverserMulti ${
                        classNameReverserMulticity || ""
                      }`}
                      onClick={() => handleMultiCitySwap(flight.id)}
                      style={{ cursor: "pointer" }}
                    >
                      {/* <img src={FLIGHTS.Reversericon} alt="Reversericon" /> */}
                      <svg
                        width="21"
                        height="22"
                        viewBox="0 0 21 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.1728 13.1485L2.86233 13.1485L6.08219 16.3683"
                          stroke="var(--primary-color)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M2.86233 8.85159L17.1728 8.85159L13.953 5.63173"
                          stroke="var(--primary-color)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div
                      className={`homePageSearchFormGroup MultiCityTrip ${classNameOneTriper} ${
                        invalidFields1.destination
                          ? "invlaidFlightSearchColor1"
                          : ""
                      }`}
                      ref={(el) =>
                        (multiDestinationDropdownRefs.current[flight.id] = el)
                      }
                    >
                      <svg
                        className="frontliner"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.9991 0C6.00516 0 2.75586 3.2493 2.75586 7.2432C2.75586 12.1998 9.23785 19.4763 9.51383 19.7836C9.77305 20.0723 10.2256 20.0718 10.4844 19.7836C10.7604 19.4763 17.2423 12.1998 17.2423 7.2432C17.2423 3.2493 13.993 0 9.9991 0ZM9.9991 10.8875C7.98965 10.8875 6.35488 9.25266 6.35488 7.2432C6.35488 5.23375 7.98969 3.59898 9.9991 3.59898C12.0085 3.59898 13.6433 5.23379 13.6433 7.24324C13.6433 9.2527 12.0085 10.8875 9.9991 10.8875Z"
                          fill="var(--primary-color)"
                        />
                      </svg>
                      <input
                        type="text"
                        placeholder="Where to?"
                        value={flight.destinationSearch || ""}
                        onChange={(e) =>
                          handleMultiCityDestinationSearchChange(
                            flight.id,
                            e.target.value
                          )
                        }
                        onFocus={() =>
                          handleMultiCityDestinationFocus(flight.id)
                        }
                      />
                      {flight.destinationSearch && (
                        <button
                          type="button"
                          className="hotel-search-clear-btn flightsSearchClearerr"
                          onClick={() =>
                            handleMultiCityDestinationClear(flight.id)
                          }
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      )}
                      {flight.isDestinationOpen && (
                        <div className="hotel-search-dropdown flights-search-dropdown">
                          {flight.destinationSearch?.length === 0 ? (
                            destinationRecentSearches?.length > 0 ? (
                              <div className="recent-searches">
                                <h3>Recent Searches</h3>
                                {destinationRecentSearches.map((search) => (
                                  <div
                                    key={search.id}
                                    className="hotel-search-dropdown-item"
                                    onMouseDown={() =>
                                      handleMultiCityDestinationLocationSelect(
                                        flight.id,
                                        search
                                      )
                                    }
                                  >
                                    <i
                                      className={`${search.icon} hotel-search-dropdown-icon`}
                                    ></i>
                                    <div>
                                      <div className="hotel-search-label">
                                        {search.label}
                                      </div>
                                      <div className="hotel-search-location">
                                        {search.location}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : null
                          ) : (
                            <div>
                              {flight.destinationSearch?.length < 3 ||
                              multiDestinationLoading[flight.id] ? (
                                <div className="elasticLoadingContainer">
                                  <img
                                    src={HOTELS.elasticSearchLoader}
                                    alt="Loading..."
                                    className="loading-spinner"
                                  />
                                </div>
                              ) : multiDestinationResults[flight.id]?.results
                                  ?.length > 0 ? (
                                multiDestinationResults[flight.id].results.map(
                                  (result) => (
                                    <div
                                      key={result.id}
                                      className="hotel-search-dropdown-item"
                                      onMouseDown={() =>
                                        handleMultiCityDestinationLocationSelect(
                                          flight.id,
                                          {
                                            label: result.name,
                                            id: result.id,
                                            location:
                                              result.city?.name_full ||
                                              result.name_full,
                                            city: result.city,
                                            country_code: result.country_code,
                                            type: result.type,
                                            airport_code:
                                              result.code ||
                                              result.iata_code ||
                                              result.airport_code ||
                                              result.id,
                                            icon:
                                              result.type === "airport"
                                                ? "fas fa-plane"
                                                : result.type === "hotel"
                                                ? "fas fa-hotel"
                                                : "fas fa-map-marker-alt",
                                          }
                                        )
                                      }
                                    >
                                      <i
                                        className={`${
                                          result.type === "airport"
                                            ? "fas fa-plane"
                                            : result.type === "hotel"
                                            ? "fas fa-hotel"
                                            : "fas fa-map-marker-alt"
                                        } hotel-search-dropdown-icon`}
                                      ></i>
                                      <div>
                                        <div className="hotel-search-label">
                                          {result.name}
                                        </div>
                                        <div className="hotel-search-location">
                                          {result.type === "hotel"
                                            ? result?.hotel_details?.address
                                            : result?.name_full ||
                                              result?.name_full}
                                        </div>
                                      </div>
                                    </div>
                                  )
                                )
                              ) : (
                                <div className="no-results-message">
                                  No matching options found.
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {invalidFields1.destination && (
                        <div className="homeSearchErrorMessage">
                          Please select a Destination.
                        </div>
                      )}
                    </div>
                    <div
                      className={`homePageSearchFormGroupContainer ${
                        invalidFields1.departure_date
                          ? " invlaidFlightSearchColor1"
                          : ""
                      }`}
                    >
                      <div
                        className={`homePageSearchFormGroup MultiCityTrip MultiCityTriper ${
                          classNameDateRangeMulticity || ""
                        }`}
                      >
                        <DatePicker
                          mode="single"
                          value={
                            flight.startDate
                              ? new Date(flight.startDate)
                              : flight.id > 1 &&
                                flights[flight.id - 2]?.startDate
                              ? new Date(flights[flight.id - 2].startDate) // Set to previous flight's start date
                              : null
                          }
                          onChange={(date) => {
                            // Wrap in requestAnimationFrame to avoid state updates during render
                            requestAnimationFrame(() =>
                              handleDateChange(date, flight.id)
                            );
                          }}
                          minDate={
                            flight.id === 1
                              ? new Date()
                              : flights[flight.id - 2]?.startDate
                              ? (() => {
                                  const nextDay = new Date(
                                    flights[flight.id - 2].startDate
                                  );
                                  nextDay.setDate(nextDay.getDate());
                                  return nextDay;
                                })()
                              : new Date()
                          }
                          name={`departure-${flight.id}`}
                          // className="custom-datepicker"
                          disabled={
                            flight.id > 1 && !flights[flight.id - 2]?.startDate
                          }
                        />
                        {invalidFields1.departure_date && (
                          <div className="homeSearchErrorMessage homeSearchErrorMessage2">
                            Please select a Departure Date.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div
                className={`homePageSearchFormGroup multicityTraverlerTop ${
                  classNameTravelersMulticity || ""
                }`}
              >
                <svg
                  className="frontliner frontliner4"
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
                <div className="traveler-dropdown1" ref={dropdownRef}>
                  <button
                    type="button"
                    className={`travelerDropdownButton1`}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    {totalTravelers} Traveler
                    {totalTravelers >= 2 ? "s" : ""}{" "}
                    <span className="fa-solid fa-chevron-down"></span>
                  </button>

                  {dropdownOpen && (
                    <div className="travelerDropdownMenu1">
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
                          <span>{travelers.adults}</span>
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
                          <span>{travelers.children}</span>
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
                          <span>{travelers.infants}</span>
                          <button
                            type="button"
                            className="fa-solid fa-plus"
                            onClick={() => increment("infants")}
                          ></button>
                        </div>
                      </div>
                      {notification && (
                        <div className="traveler-limit-message">
                          {notification}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {sameLocationError && (
                  <div className="homeSearchErrorMessage">
                    Origin and Destination cannot be the same.
                  </div>
                )}
              </div>

              <div className="AddRemoveMultiFlight">
                {flights.length < 5 && (
                  <p
                    type="button"
                    onClick={addFlight}
                    className="multiCityAddMoreFlightButton"
                  >
                    Add Another Flight
                  </p>
                )}
                <button type="submit" className="homePageSearchFormGroupButton">
                  Search
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default FlightsSearchForm;
