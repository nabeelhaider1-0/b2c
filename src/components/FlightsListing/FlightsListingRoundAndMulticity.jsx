/* eslint-disable react/jsx-key */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import "./FlightsListing.css";
import Footer from "../footer/Footer";
import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Navbar from "../navbar/Navbar";
import { Link, useNavigate, useParams } from "react-router-dom";
import Lottie from "lottie-react";
import flightLoader from "../../assets/animation/FlightLoader.json";
import airportData from "../../assets/Places/commercialAirports.json"; // Adjust the import path as necessary
import airportLineCode from "../../assets/Places/airlineCodeList.json"; // Adjust the import path as necessary
import axios from "axios";
import FlightsModifySearch from "./FlightsModifySearch";
import FlightListingRoundtripLeftFilters from "./FlightLeftFilters/RoundtripAndMulticityFilters";
import FlightListingRoundPopups from "./FlightDetailModals/FlightListingRoundPopups";
import FlightListingCardRoundtrip from "./FlightListingCards/FlightListingCardRoundtrip";
import FlightTopFilters from "./FlightTopFilters";
import FlightsListingCardMulticity from "./FlightListingCards/FlightsListingCardMulticity";
import FlightListingMultiCityPopups from "./FlightDetailModals/FlightListingMultiCityPopups";
import { FLIGHTS, GLOBAl } from "../../config/constants";
import {
  getItemWithExpiry,
  setItemWithExpiry,
} from "../../config/loclStorageUtils";
import FlightTopFilters1 from "./FlightTopFilters1";

const FlightsListingRoundAndMulticty = () => {
  // Initialize state from cookie or default values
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

  useEffect(() => {
    startTransition(() => {
      setItemWithExpiry("travelers", travelers); // default TTL is 1 hour
    });
  }, [travelers]);
  const { searchId, tripType } = useParams();
  // console.log(tripType, "tripType in flights listing roundtrip");

  // Initialize flightData to ensure it has the expected structure
  const [flightData, setFlightData] = useState({ mistifly: { data: [] } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const apiBookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  const [currencyId, setCurrencyId] = useState(() =>
    localStorage.getItem("selectedCurrencyId")
  );
  useEffect(() => {
    const handleCurrencyChange = () => {
      setCurrencyId(localStorage.getItem("selectedCurrencyId"));
    };
    window.addEventListener("currencyChanged", handleCurrencyChange);
    return () =>
      window.removeEventListener("currencyChanged", handleCurrencyChange);
  }, []);
  const fetchFlightDataRef = useRef();
  const [progress, setProgress] = useState(0); // Progress state
  useEffect(() => {
    let isMounted = true;
    let pollTimeout = null;

    const fetchFlightData = async () => {
      try {
        const response = await axios.get(
          `${apiBaseUrl}flight/getresults/${searchId}`,
          {
            params: {
              currency_id: currencyId,
            },
          }
        );

        // Check if is_completed is true
        const { is_completed, data } = response.data;
        const dataLength = data?.length || 0;

        if (!is_completed) {
          // Still processing - check data availability
          if (dataLength === 0) {
            // No data yet, keep loading and poll again
            setLoading(true);
            if (isMounted) {
              pollTimeout = setTimeout(fetchFlightData, 2000); // Poll every 2 seconds
            }
          } else {
            // Data is available but not complete, show data and continue polling
            setLoading(false);
            setProgress((prev) => Math.min(prev + 10, 100)); // Increment progress by 10%
            if (progress < 90) {
              setProgress((prev) => Math.min(prev + 10, 90)); // Normal 10% increment for progress < 90%
            } else if (progress < 98) {
              setProgress((prev) => Math.min(prev + 2, 98)); // Slow progress increase for 90% to 98%
            } else if (progress === 98) {
              setProgress(98); // Keep stuck at 98%
            }
            setFlightData({
              mistifly: {
                data: data || [],
              },
            });
            setError(false);

            // Continue polling until complete
            if (isMounted) {
              pollTimeout = setTimeout(fetchFlightData, 2000); // Poll every 2 seconds
            }
          }
        } else {
          // Search is completed, set final data and stop polling
          setLoading(false);
          setFlightData({
            mistifly: {
              data: data || [],
            },
          });
          setError(false);
          // Set progress to 100% when complete
          setProgress(100);
        }
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };

    // Assign the function to the ref
    fetchFlightDataRef.current = fetchFlightData;

    if (searchId && currencyId) {
      setLoading(true); // Start with loading true
      fetchFlightData();
    }

    return () => {
      isMounted = false;
      if (pollTimeout) clearTimeout(pollTimeout);
    };
  }, [searchId, currencyId]);

  const getLoggedInUserId = () => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // support a few possible shapes just in case
      return parsed?.id || parsed?.user?.id || parsed?.data?.id || null;
    } catch {
      return null;
    }
  };

  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(1440);
  const [minValueArrival, setMinValueArrival] = useState(0); // Added state for minValueArrival
  const [maxValueArrival, setMaxValueArrival] = useState(1440); // Added state for maxValueArrival
  const minGap = 30; // Define the minimum gap (in minutes)

  // Handle min range change
  const handleMinChange = (event) => {
    const value = parseInt(event.target.value, 10);

    // Ensure there's a minimum gap and minValue doesn't exceed maxValue
    if (value <= maxValue - minGap) {
      setMinValue(value);
    }
  };

  // Handle max range change
  const handleMaxChange = (event) => {
    const value = parseInt(event.target.value, 10);

    // Ensure there's a minimum gap and maxValue doesn't fall below minValue
    if (value >= minValue - minGap) {
      setMaxValue(value);
    }
  };
  // Handle min range change for arrival
  const handleMinArrivalChange = (event) => {
    // Added handler for min arrival change
    const value = parseInt(event.target.value, 10);

    // Ensure there's a minimum gap and minValue doesn't exceed maxValue
    if (value <= maxValueArrival - minGap) {
      setMinValueArrival(value);
    }
  };
  // Handle max range change for arrival
  const handleMaxArrivalChange = (event) => {
    // Added handler for max arrival change
    const value = parseInt(event.target.value, 10);

    // Ensure there's a minimum gap and maxValue doesn't fall below minValue
    if (value >= minValueArrival + minGap) {
      setMaxValueArrival(value);
    }
  };

  const handleMinPriceChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (value < maxValuePrice) {
      setMinValuePrice(value);
    }
  };

  const handleMaxPriceChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (value > minValuePrice) {
      setMaxValuePrice(value);
    }
  };

  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName(
      "flightsListing-page"
    );
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  // Add scroll to top helper function
  const scrollToTop = () => {
    const element = document.getElementsByClassName("flightsListing-page")[0];
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [activeTab, setActiveTab] = useState("");
  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   // Simulating a fetch or some async task
  //   const timer = setTimeout(() => {
  //     setLoading(false); // Set loading to false after 3 seconds
  //   }, 0);

  //   return () => clearTimeout(timer); // Cleanup
  // }, []);

  // Helper function to format date
  const formatDate1 = (dateStr) => {
    const date = new Date(dateStr); // Create a Date object with the date
    const options = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return date.toLocaleDateString("en-US", options); // Format the date
  };
  const [selectedFilters, setSelectedFilters] = useState({
    direct: false,
    oneStop: false,
    twoOrMoreStops: false,
  });
  const handleCheckboxChange = (event) => {
    const { id, checked } = event.target;
    setSelectedFilters((prev) => ({
      ...prev,
      [id]: checked,
    }));
    scrollToTop();
  };
  const convertTimeToMinutes = (timeStr) => {
    if (!timeStr) return 0; // Return 0 if timeStr is undefined or falsy
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes; // Convert time to minutes
  };
  const convertMinutesToTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`; // Convert minutes back to HH:MM format
  };
  const filteredFlights = useMemo(() => {
    // console.log("IN USE MEMO");
    if (!flightData || typeof flightData !== "object") {
      return [];
    }

    // console.log("IN USE MEMO FLIGHT DATA ", flightData);
    const allFlights = [
      // ...(flightData.travelport?.data || []),
      ...(flightData.mistifly?.data || []),
    ];

    // console.log("IN USE MEMO ALL DATA ", allFlights);
    return allFlights.filter((flight) => {
      if (!flight.legs || flight.legs.length === 0) {
        return false;
      }

      // Get the departure time of the first segment of the first leg
      const departureTime = flight.legs[0][0]?.departure_time;
      // Check if departureTime is valid before converting
      if (!departureTime) {
        return false;
      }
      // Check if the flight's arrival time overlaps with the selected arrival range
      const arrivalTime = flight.legs[flight.legs.length - 1][0]?.arrival_time;
      if (!arrivalTime) {
        return false;
      }
      // Convert time to minutes
      const departureMinutes = convertTimeToMinutes(departureTime);
      const arrivalMinutes = convertTimeToMinutes(arrivalTime); // Convert arrival time to minutes

      // Check if the flight's time range overlaps with the selected slider range
      const withinTimeRange =
        departureMinutes >= minValue && departureMinutes <= maxValue;
      const withinArrivalRange =
        arrivalMinutes >= minValueArrival && arrivalMinutes <= maxValueArrival; // Check arrival range

      // Managed Stops Filtering Logic For Both Return and Multicity Flights

      // If no stop filters, only check time ranges
      if (
        !selectedFilters.direct &&
        !selectedFilters.oneStop &&
        !selectedFilters.twoOrMoreStops
      ) {
        return withinTimeRange && withinArrivalRange;
      }

      // Updated stop filtering logic
      const isDirect = flight.legs.every((leg) => leg.length === 1);
      const isOneStop = flight.legs.every((leg) => leg.length === 2);
      const isTwoOrMore = flight.legs.some((leg) => leg.length > 2);
      // Check filters
      const matchesStopFilter =
        (selectedFilters.direct && isDirect) ||
        (selectedFilters.oneStop && isOneStop) ||
        (selectedFilters.twoOrMoreStops && isTwoOrMore);

      return matchesStopFilter && withinTimeRange && withinArrivalRange;
    });
  }, [
    flightData,
    minValue,
    maxValue,
    minValueArrival,
    maxValueArrival,
    selectedFilters,
  ]);
  const allFlights = useMemo(() => {
    return [
      // ...(flightData?.travelport?.data || []),
      ...(flightData?.mistifly?.data || []),
    ];
  }, [flightData]);
  const [minValuePrice, setMinValuePrice] = useState(0);
  const [maxValuePrice, setMaxValuePrice] = useState(5000);
  useEffect(() => {
    if (filteredFlights.length > 0) {
      const maxFare = Math.max(
        ...filteredFlights.map((flight) => flight.total_fare)
      );
      // console.log(maxFare);
      if (maxFare !== maxValuePrice) {
        // Only update if the value has changed
        setMaxValuePrice(maxFare);
      }
    }
  }, [filteredFlights, maxValuePrice]); // Add maxValuePrice to dependencies if
  const directFlightsCount = useMemo(
    () =>
      allFlights.filter(
        (flight) => flight.legs.every((leg) => leg.length === 1) // Check all legs for direct flights
      ).length,
    [allFlights]
  );

  const oneStopFlightsCount = useMemo(
    () =>
      allFlights.filter(
        (flight) =>
          flight.legs &&
          flight.legs.length > 0 &&
          flight.legs.every((leg) => leg.length === 2)
      ).length,
    [allFlights]
  );
  const twoOrMoreStopsFlightsCount = useMemo(
    () =>
      allFlights.filter(
        (flight) =>
          flight.legs &&
          flight.legs.length > 0 &&
          flight.legs.some((leg) => leg.length > 2)
      ).length,
    [allFlights]
  );
  // Helper function to calculate fare per person
  const farePerPerson = (flight) => {
    const totalPassengers = flight.pax.AD + flight.pax.CD + flight.pax.IN;
    return totalPassengers > 0 ? flight.total_fare : 0;
  };
  // Direct One Stop Two Stop Flights Price Display Function
  // Add helper function to get flights array based on mistifly and travelport

  const getFlightsFromSource = (flightData) => {
    let allFlights = [];

    // Add Mistifly flights if available
    if (flightData.mistifly?.data) {
      const mistiflyFlights = flightData.mistifly.data.map((flight) => ({
        ...flight,
        provider: "mistifly",
      }));
      allFlights = [...allFlights, ...mistiflyFlights];
    }

    // Add Travelport flights if available
    if (flightData.travelport?.data) {
      const travelportFlights = flightData.travelport.data.map((flight) => ({
        ...flight,
        provider: "travelport",
      }));
      allFlights = [...allFlights, ...travelportFlights];
    }

    return allFlights;
  };
  const getStartingPriceForFlightType = (flightType) => {
    if (!filteredFlights || filteredFlights.length === 0) {
      return "USD 0.00";
    }

    const relevantFlights = getFlightsFromSource(flightData).filter(
      (flight) => {
        if (!flight.legs || flight.legs.length === 0) return false;

        switch (flightType) {
          case "direct":
            return flight.legs.every((leg) => leg.length === 1); // All legs must be direct
          case "oneStop":
            return flight.legs.every((leg) => leg.length === 2); // All legs must have exactly one stop
          case "twoOrMoreStops":
            return flight.legs.some((leg) => leg.length > 2); // Any leg has more than one stop
          default:
            return false;
        }
      }
    );

    const prices = relevantFlights.map((flight) => farePerPerson(flight));
    const fareCurrency =
      relevantFlights.length > 0 ? relevantFlights[0].fare_currency : "USD"; //
    return prices.length > 0
      ? `${fareCurrency} ${new Intl.NumberFormat("en-US", {
          style: "decimal",
        }).format(Math.min(...prices).toFixed(2))}`
      : `${fareCurrency} 0.00`;
  };
  const getCityName = (code) => {
    const airport = airportData.find((airport) => airport.code === code);
    return airport ? airport.city : "Unknown";
  };

  const formatDayOfWeek = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  // State to track selected airlines
  const [selectedAirlines, setSelectedAirlines] = useState(new Set());

  // Function to get airline name based on operated_by code
  const getAirlineName = (operated_by) => {
    const airline = airportLineCode["Airline List"].find(
      (a) => a.Airlinecode.toString() === operated_by
    );

    return airline ? airline.Airlinename : "Unknown";
  };

  // Function to count the number of flights operated by each airline
  const getAirlineFlightCount = (airlineCode) => {
    return filteredFlights.filter(
      (flight) => flight.legs[0][0].operated_by === airlineCode
    ).length;
  };

  // Function to get the prices of flights operated by each airline
  const getAirlineFlightPrices = (airlineCode) => {
    return filteredFlights
      .filter((flight) => flight.legs[0][0].operated_by === airlineCode)
      .map((flight) => farePerPerson(flight));
  };

  // Get unique operated_by values from the original filtered flights
  const operatedByCodes = Array.from(
    new Set(filteredFlights.map((flight) => flight.legs[0][0].operated_by))
  );

  // Handle checkbox change
  const handleAirlineCheckboxChange = (event) => {
    const { id, checked } = event.target;
    const updatedSelectedAirlines = new Set(selectedAirlines);

    if (checked) {
      updatedSelectedAirlines.add(id);
    } else {
      updatedSelectedAirlines.delete(id);
    }

    setSelectedAirlines(updatedSelectedAirlines);
    scrollToTop();
  };

  // Filter flights based on selected airlines
  const displayedFlights = filteredFlights.filter((flight) => {
    // Check if flight is defined and has segments
    if (!flight || !flight.legs) return false;

    return (
      (selectedAirlines.size === 0 ||
        selectedAirlines.has(flight.legs[0][0].operated_by)) &&
      flight.total_fare >= minValuePrice &&
      flight.total_fare <= maxValuePrice
    );
  });
  // const displayedFlights = filteredFlights;

  // Top Bar Sorting Filter Handlers for both Return and Multicity Flights

  const [activePricwFilter, setActivePricwFilter] = useState("");
  const [flightDurations, setFlightDurations] = useState("");
  const [airlineSort, setAirlineSort] = useState("");
  const [sortedFlights, setSortedFlights] = useState([]);
  const [departureSort, setDepartureSort] = useState("");
  const [arrivalSort, setArrivalSort] = useState("");

  // Calculate lowest and highest price based on filtered flights
  const lowestPrice =
    filteredFlights.length > 0
      ? new Intl.NumberFormat("en-US").format(
          Math.min(
            ...filteredFlights.map((flight) => farePerPerson(flight))
          ).toFixed(2)
        )
      : "$0.00";

  const highestPrice =
    filteredFlights.length > 0
      ? new Intl.NumberFormat("en-US").format(
          Math.max(
            ...filteredFlights.map((flight) => farePerPerson(flight))
          ).toFixed(2)
        )
      : "$0.00";

  // Sort based on the active price filter
  if (activePricwFilter === "lowest") {
    filteredFlights.sort((a, b) => a.total_fare - b.total_fare);
  } else if (activePricwFilter === "highest") {
    // Change to sort by highest price
    filteredFlights.sort((a, b) => b.total_fare - a.total_fare);
  }

  // Duration Filter
  // Function to convert total_estimate_time to minutes for comparison
  const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;
    const [hours, minutes] = timeStr.split("h").map((t) => parseInt(t, 10));
    return hours * 60 + (minutes || 0);
  };
  // Add this new function to calculate total duration across all legs
  const calculateTotalDuration = (flight) => {
    if (!flight.legs) return 0;

    return flight.legs.reduce((totalDuration, leg) => {
      // Sum up flight times in each leg
      const legDuration = leg.reduce((legTotal, segment) => {
        return legTotal + timeToMinutes(segment.total_time);
      }, 0);
      return totalDuration + legDuration;
    }, 0);
  };
  // Update quickest/longest flight calculations
  const quickestFlight =
    filteredFlights.length > 0
      ? filteredFlights.reduce((prev, curr) => {
          return calculateTotalDuration(curr) < calculateTotalDuration(prev)
            ? curr
            : prev;
        }, filteredFlights[0])
      : null;

  const longestFlight =
    filteredFlights.length > 0
      ? filteredFlights.reduce((prev, curr) => {
          return calculateTotalDuration(curr) > calculateTotalDuration(prev)
            ? curr
            : prev;
        }, filteredFlights[0])
      : null;
  // Update the duration sorting logic
  if (flightDurations === "quickest") {
    filteredFlights.sort((a, b) => {
      return calculateTotalDuration(a) - calculateTotalDuration(b);
    });
  } else if (flightDurations === "longest") {
    filteredFlights.sort((a, b) => {
      return calculateTotalDuration(b) - calculateTotalDuration(a);
    });
  }

  // Add departure time sorting function for roundtrip
  const sortFlightsByDepartureTimeRoundtrip = (flights) => {
    if (!flights?.length) return [];

    return [...flights].sort((a, b) => {
      const timeA = new Date(
        `${a.legs[0][0].departure_date}T${a.legs[0][0].departure_time}`
      );
      const timeB = new Date(
        `${b.legs[0][0].departure_date}T${b.legs[0][0].departure_time}`
      );
      return timeA - timeB;
    });
  };

  // Sort flights and get earliest/latest departures
  const sortedFlightsByDeparture =
    sortFlightsByDepartureTimeRoundtrip(filteredFlights);
  const earliestDeparture = sortedFlightsByDeparture[0];
  const latestDeparture =
    sortedFlightsByDeparture[sortedFlightsByDeparture.length - 1];

  // Add arrival time sorting function for roundtrip
  const sortFlightsByArrivalTimeRoundtrip = (flights) => {
    if (!flights?.length) return [];

    return [...flights].sort((a, b) => {
      const lastLegA = a.legs[a.legs.length - 1];
      const lastLegB = b.legs[b.legs.length - 1];
      const lastSegmentA = lastLegA[lastLegA.length - 1];
      const lastSegmentB = lastLegB[lastLegB.length - 1];

      const timeA = new Date(
        `${lastSegmentA.arrival_date}T${lastSegmentA.arrival_time}`
      );
      const timeB = new Date(
        `${lastSegmentB.arrival_date}T${lastSegmentB.arrival_time}`
      );
      return timeA - timeB;
    });
  };

  // Sort flights and get earliest/latest arrivals
  const sortedFlightsByArrival =
    sortFlightsByArrivalTimeRoundtrip(filteredFlights);
  const earliestArrival = sortedFlightsByArrival[0];
  const latestArrival =
    sortedFlightsByArrival[sortedFlightsByArrival.length - 1];

  // // Simplified sorting logic for roundtrip departures
  // if (departureSort === "earliestDep") {
  //   filteredFlights.sort((a, b) => {
  //     const timeA = new Date(
  //       `${a.legs[0][0].departure_date}T${a.legs[0][0].departure_time}`
  //     ).getTime();
  //     const timeB = new Date(
  //       `${b.legs[0][0].departure_date}T${b.legs[0][0].departure_time}`
  //     ).getTime();
  //     console.log(timeA - timeB);

  //     return timeA - timeB;
  //   });
  // } else if (departureSort === "latestDep") {
  //   filteredFlights.sort((a, b) => {
  //     const timeA = new Date(
  //       `${a.legs[0][0].departure_date}T${a.legs[0][0].departure_time}`
  //     ).getTime();
  //     const timeB = new Date(
  //       `${b.legs[0][0].departure_date}T${b.legs[0][0].departure_time}`
  //     ).getTime();
  //     console.log(timeB - timeA);
  //     return timeB - timeA;
  //   });
  // }
  if (departureSort === "earliestDep") {
    filteredFlights.sort((a, b) => {
      const timeA = new Date(
        `${a.legs[0][0].departure_date}T${a.legs[0][0].departure_time}Z`
      ).getTime();
      const timeB = new Date(
        `${b.legs[0][0].departure_date}T${b.legs[0][0].departure_time}Z`
      ).getTime();
      return timeA - timeB;
    });
  } else if (departureSort === "latestDep") {
    filteredFlights.sort((a, b) => {
      const timeA = new Date(
        `${a.legs[0][0].departure_date}T${a.legs[0][0].departure_time}Z`
      ).getTime();
      const timeB = new Date(
        `${b.legs[0][0].departure_date}T${b.legs[0][0].departure_time}Z`
      ).getTime();
      return timeB - timeA;
    });
  }

  // Simplified sorting logic for roundtrip arrivals
  if (arrivalSort === "earliestArrival") {
    filteredFlights.sort((a, b) => {
      const lastLegA = a.legs[a.legs.length - 1];
      const lastLegB = b.legs[b.legs.length - 1];
      const lastSegmentA = lastLegA[lastLegA.length - 1];
      const lastSegmentB = lastLegB[lastLegB.length - 1];

      const timeA = new Date(
        `${lastSegmentA.arrival_date}T${lastSegmentA.arrival_time}`
      ).getTime();
      const timeB = new Date(
        `${lastSegmentB.arrival_date}T${lastSegmentB.arrival_time}`
      ).getTime();

      return timeA - timeB;
    });
  } else if (arrivalSort === "latestArrival") {
    filteredFlights.sort((a, b) => {
      const lastLegA = a.legs[a.legs.length - 1];
      const lastLegB = b.legs[b.legs.length - 1];
      const lastSegmentA = lastLegA[lastLegA.length - 1];
      const lastSegmentB = lastLegB[lastLegB.length - 1];

      const timeA = new Date(
        `${lastSegmentA.arrival_date}T${lastSegmentA.arrival_time}`
      ).getTime();
      const timeB = new Date(
        `${lastSegmentB.arrival_date}T${lastSegmentB.arrival_time}`
      ).getTime();

      return timeB - timeA;
    });
  }

  const handleFilterChange = (filter) => {
    // Filter flights first
    const currentFlights = filteredFlights.filter((flight) => {
      if (!flight || !flight.legs) return false;
      return (
        (selectedAirlines.size === 0 ||
          selectedAirlines.has(flight.legs[0].operated_by)) &&
        flight.total_fare >= minValuePrice &&
        flight.total_fare <= maxValuePrice
      );
    });

    setActivePricwFilter((prevFilter) =>
      prevFilter === filter ? null : filter
    );
    setFlightDurations((prevFilter) => (prevFilter === filter ? null : filter));
    setDepartureSort((prevFilter) => (prevFilter === filter ? null : filter));
    setArrivalSort((prevFilter) => (prevFilter === filter ? null : filter));

    // First add debug logging to check values
    const ascSorted = [...currentFlights].sort((a, b) => {
      // Access the first leg's first element
      const flightA = a.legs[0][0];
      const flightB = b.legs[0][0];

      const airlineA = flightA?.operated_by || "unknown";
      const airlineB = flightB?.operated_by || "unknown";

      // If airlines are same, sort by return leg airline
      if (airlineA === airlineB && a.legs[1] && b.legs[1]) {
        const returnAirlineA = a.legs[1][0]?.operated_by || "unknown";
        const returnAirlineB = b.legs[1][0]?.operated_by || "unknown";

        const returnNameA =
          returnAirlineA !== "unknown"
            ? getAirlineName(returnAirlineA)
            : returnAirlineA;
        const returnNameB =
          returnAirlineB !== "unknown"
            ? getAirlineName(returnAirlineB)
            : returnAirlineB;

        return returnNameA.localeCompare(returnNameB);
      }

      const nameA =
        airlineA !== "unknown" ? getAirlineName(airlineA) : airlineA;
      const nameB =
        airlineB !== "unknown" ? getAirlineName(airlineB) : airlineB;

      return nameA.localeCompare(nameB);
    });

    // Apply same changes to descSorted
    const descSorted = [...currentFlights].sort((a, b) => {
      const flightA = a.legs[0][0];
      const flightB = b.legs[0][0];

      const airlineA = flightA?.operated_by || "unknown";
      const airlineB = flightB?.operated_by || "unknown";

      if (airlineA === airlineB && a.legs[1] && b.legs[1]) {
        const returnAirlineA = a.legs[1][0]?.operated_by || "unknown";
        const returnAirlineB = b.legs[1][0]?.operated_by || "unknown";

        const returnNameA =
          returnAirlineA !== "unknown"
            ? getAirlineName(returnAirlineA)
            : returnAirlineA;
        const returnNameB =
          returnAirlineB !== "unknown"
            ? getAirlineName(returnAirlineB)
            : returnAirlineB;

        return returnNameB.localeCompare(returnNameA);
      }

      const nameA =
        airlineA !== "unknown" ? getAirlineName(airlineA) : airlineA;
      const nameB =
        airlineB !== "unknown" ? getAirlineName(airlineB) : airlineB;

      return nameB.localeCompare(nameA);
    });

    switch (filter) {
      case "airlineAZ":
        setSortedFlights(ascSorted);
        setAirlineSort("airlineAZ");
        break;
      case "airlineZA":
        setSortedFlights(descSorted);
        setAirlineSort("airlineZA");
        break;
      case "lowest":
      case "highest":
      case "quickest":
      case "longest":
      case "earliestDep":
      case "latestDep":
      case "earliestArrival":
      case "latestArrival":
        setSortedFlights([]);
        setAirlineSort("");
        break;
    }
  };
  const calculateTotalEstimateTime = (leg) => {
    return leg.reduce((total, segment) => {
      const [hours, minutes] = segment.total_time
        .split("h ")
        .map((part) => parseInt(part));
      return total + hours * 60 + minutes;
    }, 0);
  };

  const formatEstimateTime = (totalMinutes) => {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
  };
  const [selectedFlight, setSelectedFlight] = useState(null);

  const [flightAirports, setFlightAirports] = useState([]);

  useEffect(() => {
    if (selectedFlight && selectedFlight.legs.length > 0) {
      const airportsInfo = selectedFlight.legs.map((leg) => {
        const originCode = leg[0].origin;
        const destinationCode = leg[leg.length - 1].destination;

        const originAirport = airportData.find(
          (airport) => airport.code === originCode
        );
        const destinationAirport = airportData.find(
          (airport) => airport.code === destinationCode
        );

        // If it's a one-stop flight, get layover airport info
        let layoverAirport = null;
        if (leg.length > 1) {
          const layoverCode = leg[0].destination;
          layoverAirport = airportData.find(
            (airport) => airport.code === layoverCode
          );
        }

        return {
          origin: originAirport,
          destination: destinationAirport,
          layover: layoverAirport,
        };
      });

      setFlightAirports(airportsInfo);
    }
  }, [selectedFlight]);
  const [fareRules, setFareRules] = useState([]); // State to store fetched fare rules
  const [isLoading, setIsLoading] = useState(false); // Loading state for API response
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const fetchFareRules = async (flight) => {
    const apiUrl =
      flight.api === "mistifly"
        ? `${apiBaseUrl}flight/mistiflyfarerules/`
        : `${apiBaseUrl}/travelport/farerules/`;

    const requestData = {
      search_id: flight.search_id,
    };

    try {
      setIsLoading(true); // Set loading to true when the API call starts
      const response = await axios.post(apiUrl, requestData);
      if (response.data) {
        if (
          response.data.data &&
          Array.isArray(response.data.data.FareRules) &&
          response.data.data.FareRules.length > 0
        ) {
          setFareRules(response.data.data.FareRules);
        } else {
          // console.log("FareRules not available in the response.");
          setFareRules([]); // Optionally set an empty array if no fare rules are present
        }
      } else {
        // console.log("No data found in response.");
      }
    } catch (error) {
      // console.error("Error fetching fare rules:", error);
    } finally {
      setIsLoading(false); // Set loading to false after API call is completed
    }
  };
  const handleFlightDetailsClick = (flight) => {
    // console.log("Hello");

    setSelectedFlight(flight);
    fetchFareRules(flight); // Fetch fare rules in the background
  };
  // Replace the existing expandedRules state with this:
  const [expandedRuleIndex, setExpandedRuleIndex] = useState(null);
  // Replace the existing toggleRule function with this:
  const toggleRule = (ruleIndex) => {
    setExpandedRuleIndex((prevIndex) =>
      prevIndex === ruleIndex ? null : ruleIndex
    );
  };
  const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "decimal", // Change this to "currency" if you want to keep the currency symbol
    currency: "USD", // This will be ignored if style is "decimal"
    minimumFractionDigits: 2, // Adjust the number of decimal places as needed
    maximumFractionDigits: 2,
  });
  const [showModal, setShowModal] = useState(false);
  const [updatedFlightData, setUpdatedFlightData] = useState(null);
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const navigate = useNavigate();

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [slelectedFlightC, setSlelectedFlightC] = useState(null);

  const handleBookTicket = async (flight) => {
    setIsBookingLoading(true);
    try {
      const api = flight.api == "travelport" ? 2 : 1;
      setSlelectedFlightC(flight);
      const userId = getLoggedInUserId();
      const requestBody = {
        flight_id: flight.flight_id,
        api: api,
        currency_id: currencyId,
      };

      const response = await axios.post(
        `${apiBaseUrl}flight/repricing/`,
        requestBody
      );

      // Check if response.data.data exists and has the isFareUpdated property
      if (response.data.data && response.data.data.isFareUpdated) {
        setUpdatedFlightData({
          flightData: flight,
          repricingData: response.data.data,
        });
        setShowModal(true);
      } else {
        const additionalPayload = {
          searchId: searchId,
          flight_id: flight.flight_id,
          currency_id: currencyId,
          ...(userId && { user_id: userId }), // 👈 include only if present
        };
        // console.log(additionalPayload, "additionalPayload in return");
        const additionalResponse = await axios.post(
          `${apiBookingBaseUrl}book/createBooking`, // Replace with your actual endpoint
          additionalPayload
        );
        // console.log(
        //   additionalResponse?.data?.data,
        //   "response in return for id"
        // );
        const bookingID = additionalResponse?.data?.data?.booking_id;
        navigate(`/FlightBookingDetails/${bookingID}`, {
          state: {
            flightData: flight,
            repricingData: response.data.data,
          },
        });
      }
    } catch (error) {
      // catch (error) {
      //   if (error.response && error.response.status === 400) {
      //     setErrorMessage(
      //       error.response.data.message ||
      //         "An error occurred during repricing. Please try again."
      //     );
      //     setShowErrorModal(true);
      //   }
      if (error.response) {
        const errorMessage = error.response.data.message;

        if (
          errorMessage ===
          "Flight session expired . Please search for flights again."
        ) {
          setErrorMessage(errorMessage);
          setShowErrorModal(true);
        } else if (errorMessage === "This Flight Is No Longer Available") {
          // Show the error modal for this specific error
          setErrorMessage(
            "This Flight Is No Longer Available. Please try again."
          );
          setShowErrorModal(true);
          fetchFlightDataRef.current(); // Call the function to fetch flight data again in the background
        } else {
          setErrorMessage(
            "An error occurred during booking. Please try again."
          );
          setShowErrorModal(true);
        }
      }
    } finally {
      setIsBookingLoading(false);
    }
  };
  const handleContinue = async () => {
    const userId = getLoggedInUserId();
    const additionalPayload = {
      searchId: searchId, // Assuming flight.search_id is the searchId you want to send
      flight_id: slelectedFlightC.flight_id,
      currency_id: currencyId,
      ...(userId && { user_id: userId }), // 👈 include only if present
    };
    setShowModal(false);
    setIsBookingLoading(true);
    // Call the additional API
    const additionalResponse = await axios.post(
      `${apiBookingBaseUrl}book/createBooking`, // Replace with your actual endpoint
      additionalPayload
    );
    setIsBookingLoading(false);
    const bookingID = additionalResponse?.data?.data?.booking_id;
    // console.log("In function Booking ID", bookingID);
    navigate(`/FlightBookingDetails/${bookingID}`, {
      state: updatedFlightData,
    });
    setShowModal(false);
  };
  const handleErrorCloseModal = () => {
    setShowErrorModal(false);
  };
  // Add this state at the top of your component
  const [isExpanded, setIsExpanded] = useState({});

  // Add this helper function
  const toggleFlightGroup = (price) => {
    setIsExpanded((prev) => ({
      ...prev,
      [price]: !prev[price],
    }));
  };
  const [showFilters, setShowFilters] = useState(false);

  // Add toggle function
  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };
  const [showAllAirlines, setShowAllAirlines] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const AIRLINES_TO_SHOW = 6;

  const handleClearAllFilters = () => {
    setSearchTerm("");
    // Reset stop filters
    setSelectedFilters({
      direct: false,
      oneStop: false,
      twoOrMoreStops: false,
    });

    // Reset time range to default values
    setMinValue(0);
    setMaxValue(1440);
    setMinValuePrice(0);
    setMaxValuePrice(5000);
    setMinValueArrival(0);
    setMaxValueArrival(1440);
    setShowMultiAirlines(false);
    // Reset airline filters
    setSelectedAirlines(new Set());
    scrollToTop();
  };
  const getFormattedAirportName = (code) => {
    const airport = airportData.find((airport) => airport.code === code);
    return airport ? `${airport.city} (${airport.code})` : "Unknown Airport";
  };
  // Add this helper function
  const displayedAirlines = operatedByCodes
    .filter(
      (code) =>
        getAirlineName(code).toLowerCase().includes(searchTerm.toLowerCase()) ||
        code.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, showAllAirlines ? operatedByCodes.length : AIRLINES_TO_SHOW);
  const [showMultiAirlines, setShowMultiAirlines] = useState(false);
  // Add this helper function
  const isMultiAirlineFlight = (flight) => {
    if (!flight.legs || flight.legs.length === 0) return false;

    // Get all airlines from all legs
    const allAirlines = flight.legs.flatMap((leg) =>
      leg.map((segment) => segment.operated_by)
    );

    // Check if there are multiple unique airlines
    return new Set(allAirlines).size > 1;
  };
  const handleMultiAirlineToggle = () => {
    setShowMultiAirlines(!showMultiAirlines);
    scrollToTop(); // Scroll to top regardless of whether turning filter on or off
  };
  // console.log(displayedFlights, "RoundFlightsList");

  return (
    <>
      <main className="flightsListing-page">
        <section className="flightsListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="FlightsListingNavBorder"></div>
          <div className="flightsListingPageMain">
            <div className="flightsListingPageHead">
              <FlightsModifySearch
                travelers={travelers}
                setTravelers={setTravelers}
              />
              {/* Progress bar */}
              {progress < 100 && (
                <div
                  className="progressbarloading"
                  style={{ width: `${progress}%` }}
                ></div>
              )}
            </div>
          </div>
        </section>
        {showModal && (
          <div className={`modal-overlay1 ${showModal ? "active" : ""}`}>
            <div className="modal-content11">
              <button className="modal-close11" onClick={handleCloseModal}>
                <i className="fas fa-times"></i>
              </button>
              <img
                src={FLIGHTS.FareRepricing}
                alt="Clock icon"
                className="modal-icon"
              />
              <h2>Your flight's price has been updated</h2>
              <button className="modalButtonGoTo" onClick={handleContinue}>
                Continue
              </button>
            </div>
          </div>
        )}
        {showErrorModal && (
          <div className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}>
            <div className="modal-content11">
              <button className="modal-close11" onClick={handleErrorCloseModal}>
                <i className="fas fa-times"></i>
              </button>
              <img
                src={GLOBAl.sessionExpired}
                alt="Clock icon"
                className="modal-icon"
              />
              <h2>{errorMessage}</h2>
              {errorMessage ===
                "Flight session expired . Please search for flights again." && (
                <Link to="/">
                  <button className="sessionExpiredButton" type="button">
                    Search Again
                  </button>
                </Link>
              )}
            </div>
          </div>
        )}

        <section className="flightsListingMainPart">
          <svg
            width="164"
            height="206"
            viewBox="0 0 164 206"
            className="flightListingTopLeft"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M85.8191 34.9176L80.9506 34.6088C78.3607 32.8887 75.3756 31.8561 72.2764 31.6083C69.1772 31.3604 66.0659 31.9054 63.2355 33.192L50.8108 38.9085L29.3741 27.9011C28.9316 27.6738 28.4354 27.5717 27.9391 27.6057C27.4429 27.6396 26.9653 27.8084 26.5578 28.0938L18.9307 33.4315C18.6119 33.6545 18.3443 33.9429 18.1458 34.2775C17.9474 34.6121 17.8226 34.9852 17.7798 35.3719C17.7371 35.7585 17.7773 36.1499 17.8979 36.5198C18.0185 36.8896 18.2166 37.2295 18.479 37.5167L28.9384 48.9599L-0.724769 62.6109L-4.78018 60.0559C-6.50368 58.9732 -8.49394 58.3903 -10.5292 58.3721C-12.5645 58.3539 -14.5649 58.9012 -16.3074 59.9529L-18.087 61.0234C-18.4331 61.2315 -18.7288 61.5138 -18.9528 61.8498C-19.1768 62.1859 -19.3236 62.5674 -19.3827 62.9669C-19.4417 63.3664 -19.4115 63.7741 -19.2942 64.1606C-19.177 64.5471 -18.9755 64.9028 -18.7044 65.2021L-7.51678 77.5672C-6.12243 79.1244 -4.31107 80.2494 -2.29716 80.8091C-0.283255 81.3688 1.84885 81.3397 3.84673 80.7252C4.06029 80.6595 4.27385 80.5938 4.48144 80.5087L37.2624 68.3361L40.1321 86.222C40.1939 86.6058 40.3368 86.9721 40.5513 87.2964C40.7658 87.6207 41.0468 87.8956 41.3758 88.1028C41.7048 88.31 42.0741 88.4447 42.4593 88.4981C42.8444 88.5514 43.2364 88.5221 43.6094 88.412L52.5283 85.7699L52.5567 85.7612C53.0275 85.6162 53.4505 85.3467 53.7809 84.9812C54.1113 84.6157 54.3369 84.1678 54.4338 83.6847L59.1171 60.2306L87.9623 49.522C89.5856 48.9236 90.9538 47.7852 91.8374 46.2977C92.7209 44.8101 93.0661 43.064 92.8149 41.3522C92.5638 39.6404 91.7316 38.067 90.458 36.896C89.1844 35.725 87.5469 35.0275 85.82 34.9206L85.8191 34.9176ZM24.6164 36.1209L28.3396 33.5142L44.494 41.8095L34.1571 46.565L24.6164 36.1209ZM49.3942 80.9911L45.0389 82.2817L41.345 59.2025L54.8935 53.446L49.3942 80.9911ZM86.0676 44.3881L60.3738 53.9263L61.2698 49.4412C61.3674 48.9534 61.3301 48.4482 61.1619 47.9801C60.9936 47.5119 60.7007 47.0986 60.3148 46.7847C59.9289 46.4707 59.4646 46.2681 58.972 46.1985C58.4794 46.129 57.9772 46.1953 57.5195 46.3902L37.2383 55.0089C36.6756 55.2482 36.2093 55.6691 35.9138 56.2045C35.6183 56.7398 35.5107 57.3588 35.6081 57.9624L36.3885 62.8326L2.57479 75.3785C1.53662 75.7664 0.405579 75.832 -0.67051 75.5669C-1.7466 75.3018 -2.71768 74.7182 -3.45683 73.8924L-12.3129 64.1009C-11.5436 63.8648 -10.733 63.7944 -9.93446 63.8942C-9.13594 63.994 -8.36762 64.2618 -7.68008 64.68L-2.38716 68.0216C-2.00192 68.2646 -1.56203 68.4075 -1.10748 68.4373C-0.652942 68.4671 -0.198173 68.3828 0.215482 68.192L65.5297 38.1523C67.5971 37.2042 69.881 36.8279 72.1434 37.0627C74.4057 37.2975 76.5636 38.1349 78.3923 39.4875C78.8137 39.8019 79.3171 39.9877 79.8417 40.0225L85.4959 40.3823C85.9004 40.4058 86.2888 40.5489 86.6118 40.7936C86.9348 41.0383 87.1777 41.3735 87.3098 41.7566C87.4888 42.2705 87.459 42.8342 87.2267 43.3263C86.9944 43.8185 86.5782 44.1998 86.0676 44.3881ZM135.011 114.254C130.756 115.568 127.196 118.516 125.112 122.451C123.028 126.387 122.59 130.989 123.894 135.247C126.716 144.421 137.384 152.735 146.065 155.474C146.594 155.641 147.161 155.643 147.692 155.48C148.222 155.317 148.69 154.996 149.034 154.561C154.682 147.414 158.826 134.547 156.003 125.37C154.689 121.115 151.741 117.555 147.806 115.471C143.87 113.387 139.268 112.949 135.011 114.254ZM145.882 149.598C139.058 146.827 131.196 140.383 129.121 133.639C128.238 130.767 128.532 127.662 129.938 125.007C131.344 122.352 133.747 120.364 136.618 119.481C139.49 118.597 142.595 118.891 145.25 120.297C147.905 121.703 149.893 124.106 150.776 126.978C152.85 133.721 149.969 143.469 145.882 149.596L145.882 149.598ZM-10.1014 158.89C-14.3564 160.204 -17.9164 163.152 -20.0004 167.088C-22.0844 171.023 -22.5221 175.625 -21.2176 179.883C-18.3956 189.057 -7.72822 197.371 0.952937 200.11C1.48201 200.277 2.04945 200.28 2.57979 200.116C3.11013 199.953 3.57825 199.633 3.9219 199.197C9.56287 192.052 13.7144 179.183 10.8915 170.006C9.57743 165.751 6.62921 162.191 2.69363 160.107C-1.24196 158.023 -5.84349 157.585 -10.1014 158.89ZM0.770324 194.234C-6.05373 191.463 -13.916 185.019 -15.9905 178.275C-16.8738 175.403 -16.5802 172.299 -15.1743 169.643C-13.7683 166.988 -11.3652 165 -8.49358 164.117C-5.62196 163.234 -2.51706 163.527 0.13808 164.933C2.79322 166.339 4.7811 168.742 5.66441 171.614C7.73852 178.357 4.85691 188.105 0.769862 194.232L0.770324 194.234ZM4.50693 136.059C2.00371 138.849 -0.343057 141.774 -2.52257 144.823C-2.74145 145.115 -2.89977 145.447 -2.9882 145.801C-3.07663 146.155 -3.0934 146.523 -3.03751 146.883C-2.98161 147.243 -2.85419 147.589 -2.66274 147.899C-2.47129 148.21 -2.21968 148.479 -1.92272 148.69C-1.62576 148.902 -1.28946 149.052 -0.933596 149.132C-0.577736 149.212 -0.209509 149.22 0.149407 149.155C0.508322 149.09 0.850676 148.955 1.15632 148.756C1.46196 148.557 1.72471 148.299 1.92911 147.997C3.9901 145.113 6.20942 142.346 8.57684 139.709C8.8289 139.444 9.02526 139.131 9.15431 138.789C9.28336 138.447 9.34247 138.082 9.32816 137.717C9.31385 137.351 9.2264 136.993 9.07099 136.662C8.91557 136.331 8.69535 136.034 8.42335 135.79C8.15135 135.545 7.8331 135.358 7.48742 135.239C7.14174 135.12 6.77567 135.071 6.41084 135.096C6.04603 135.12 5.68987 135.218 5.36346 135.383C5.03705 135.548 4.74701 135.776 4.5105 136.055L4.50693 136.059ZM21.189 121.092C18.153 123.279 15.2353 125.627 12.4483 128.124C12.173 128.361 11.9478 128.651 11.7859 128.977C11.624 129.302 11.5286 129.657 11.5053 130.02C11.482 130.382 11.5313 130.746 11.6503 131.09C11.7693 131.433 11.9556 131.75 12.1983 132.02C12.441 132.291 12.7352 132.51 13.0638 132.666C13.3924 132.822 13.7486 132.91 14.1118 132.926C14.475 132.943 14.8377 132.886 15.1789 132.761C15.52 132.635 15.8327 132.443 16.0986 132.195C18.7419 129.828 21.508 127.602 24.3855 125.526C24.6841 125.319 24.9384 125.055 25.1337 124.748C25.3289 124.442 25.4612 124.1 25.5227 123.742C25.5842 123.384 25.5737 123.017 25.4919 122.663C25.41 122.309 25.2585 121.975 25.046 121.68C24.8336 121.385 24.5646 121.136 24.2547 120.946C23.9447 120.757 23.6001 120.631 23.241 120.576C22.8819 120.521 22.5154 120.538 22.163 120.627C21.8106 120.715 21.4797 120.874 21.189 121.092ZM61.8947 103.003C58.243 103.804 54.6336 104.788 51.0802 105.95C50.391 106.175 49.8195 106.665 49.4914 107.312C49.1633 107.958 49.1055 108.709 49.3306 109.398C49.4381 109.742 49.6134 110.061 49.8462 110.337C50.079 110.612 50.3646 110.838 50.6862 111.001C51.0077 111.164 51.3587 111.261 51.7183 111.286C52.078 111.311 52.439 111.264 52.7801 111.147C56.1459 110.046 59.6223 109.098 63.0655 108.345C63.1371 108.323 63.2176 108.308 63.2863 108.287C63.9602 108.079 64.5277 107.618 64.8702 107.001C65.2126 106.385 65.3035 105.66 65.1239 104.977C64.9443 104.295 64.508 103.709 63.9062 103.341C63.3045 102.973 62.5838 102.852 61.8947 103.003ZM84.1561 100.471C80.4138 100.507 76.6759 100.737 72.9573 101.159C72.2398 101.245 71.5854 101.611 71.1369 102.178C70.6884 102.744 70.4824 103.465 70.564 104.183C70.6455 104.901 71.0079 105.558 71.572 106.009C72.136 106.461 72.8559 106.671 73.5744 106.593C77.1047 106.191 80.6535 105.973 84.2064 105.938C84.471 105.937 84.7339 105.896 84.9867 105.818C85.6156 105.626 86.1543 105.213 86.5038 104.656C86.8533 104.099 86.9903 103.434 86.8897 102.784C86.7891 102.135 86.4576 101.543 85.956 101.117C85.4544 100.692 84.8163 100.462 84.1586 100.469L84.1561 100.471ZM40.6217 109.965C37.2038 111.478 33.8657 113.165 30.6209 115.021C30.3092 115.199 30.0356 115.437 29.8159 115.721C29.5962 116.005 29.4345 116.33 29.3402 116.676C29.2459 117.023 29.2207 117.384 29.2662 117.741C29.3116 118.097 29.4268 118.441 29.6051 118.752C29.7834 119.064 30.0214 119.338 30.3055 119.557C30.5895 119.777 30.914 119.939 31.2605 120.033C31.607 120.127 31.9687 120.152 32.3249 120.107C32.6812 120.062 33.0249 119.946 33.3367 119.768C36.4192 118.006 39.5899 116.402 42.8364 114.964C43.1702 114.823 43.4726 114.616 43.7257 114.356C43.9789 114.097 44.178 113.789 44.3112 113.452C44.4444 113.115 44.5093 112.754 44.5019 112.392C44.4945 112.029 44.415 111.671 44.2681 111.34C44.1212 111.008 43.9099 110.709 43.6463 110.46C43.3827 110.211 43.0722 110.017 42.7329 109.889C42.3935 109.761 42.0321 109.702 41.6697 109.715C41.3072 109.728 40.951 109.813 40.6217 109.965ZM106.476 102.646C102.807 101.886 99.1005 101.325 95.3718 100.964C94.6499 100.894 93.9299 101.114 93.3701 101.575C92.8104 102.036 92.4567 102.701 92.387 103.423C92.3172 104.145 92.5371 104.865 92.9982 105.425C93.4594 105.984 94.124 106.338 94.8458 106.408C98.3788 106.752 101.891 107.285 105.367 108.005C105.721 108.085 106.087 108.094 106.445 108.031C106.802 107.967 107.144 107.834 107.449 107.637C107.754 107.441 108.017 107.185 108.223 106.886C108.428 106.586 108.572 106.249 108.646 105.894C108.719 105.538 108.722 105.172 108.652 104.815C108.583 104.459 108.443 104.12 108.241 103.818C108.039 103.516 107.78 103.258 107.477 103.057C107.174 102.857 106.834 102.719 106.477 102.652L106.476 102.646ZM120.65 111.897C121.197 111.729 121.678 111.393 122.025 110.938C122.372 110.482 122.567 109.929 122.582 109.356C122.598 108.784 122.433 108.221 122.112 107.747C121.79 107.274 121.328 106.912 120.791 106.715C119.65 106.296 118.498 105.897 117.334 105.521C116.992 105.41 116.631 105.368 116.273 105.396C115.915 105.425 115.565 105.523 115.245 105.687C114.925 105.85 114.64 106.075 114.407 106.348C114.173 106.622 113.996 106.939 113.885 107.281C113.661 107.971 113.721 108.722 114.051 109.369C114.381 110.016 114.954 110.505 115.645 110.729C116.742 111.085 117.828 111.459 118.905 111.851C119.466 112.058 120.079 112.074 120.65 111.897Z"
              fill="var(--primary-color)"
            />
            <path
              d="M137.757 123.179C136.354 123.611 135.11 124.449 134.183 125.587C133.256 126.725 132.688 128.113 132.55 129.574C132.412 131.036 132.71 132.505 133.407 133.797C134.104 135.089 135.168 136.145 136.465 136.832C137.763 137.519 139.235 137.806 140.695 137.656C142.155 137.507 143.538 136.927 144.669 135.992C145.8 135.056 146.629 133.806 147.049 132.4C147.47 130.993 147.464 129.494 147.033 128.091C146.452 126.211 145.149 124.638 143.41 123.717C141.671 122.796 139.638 122.603 137.757 123.179ZM140.513 132.14C140.144 132.253 139.749 132.255 139.379 132.144C139.009 132.033 138.68 131.815 138.434 131.518C138.187 131.22 138.035 130.856 137.996 130.472C137.956 130.088 138.032 129.7 138.213 129.359C138.393 129.018 138.671 128.737 139.011 128.554C139.351 128.371 139.738 128.292 140.123 128.328C140.507 128.365 140.872 128.514 141.172 128.758C141.471 129.002 141.692 129.329 141.805 129.699C141.957 130.194 141.906 130.729 141.664 131.187C141.422 131.644 141.008 131.987 140.513 132.14ZM-7.35536 167.815C-8.75839 168.247 -10.0019 169.085 -10.9287 170.223C-11.8556 171.362 -12.424 172.749 -12.5622 174.21C-12.7004 175.672 -12.4021 177.141 -11.7051 178.433C-11.0081 179.725 -9.94372 180.781 -8.64645 181.468C-7.34919 182.155 -5.87737 182.442 -4.4171 182.292C-2.95683 182.143 -1.5737 181.564 -0.442624 180.628C0.688454 179.692 1.51668 178.442 1.93732 177.036C2.35797 175.63 2.35214 174.13 1.92056 172.727C1.3397 170.847 0.0369574 169.274 -1.70194 168.354C-3.44085 167.433 -5.47395 167.239 -7.35536 167.815ZM-4.59907 176.776C-4.96828 176.89 -5.36289 176.891 -5.73298 176.78C-6.10307 176.67 -6.43203 176.452 -6.67825 176.154C-6.92447 175.856 -7.0769 175.492 -7.11626 175.108C-7.15561 174.724 -7.08014 174.337 -6.89937 173.995C-6.7186 173.654 -6.44065 173.374 -6.10068 173.19C-5.76072 173.007 -5.37399 172.928 -4.98942 172.965C-4.60484 173.001 -4.23969 173.151 -3.94013 173.395C-3.64057 173.639 -3.42006 173.966 -3.30649 174.335C-3.15463 174.83 -3.20545 175.365 -3.44779 175.823C-3.69014 176.281 -4.1042 176.623 -4.59907 176.776Z"
              fill="var(--primary-color)"
            />
          </svg>
          <svg
            width="194"
            height="338"
            className="flightListingBottomRight"
            viewBox="0 0 194 338"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M133.821 111.149C133.255 111.624 132.575 111.941 131.847 112.069C131.12 112.197 130.372 112.131 129.678 111.878L125.727 110.435C124.687 110.048 123.842 109.265 123.377 108.257C122.912 107.249 122.864 106.099 123.244 105.056C123.625 104.013 124.402 103.163 125.407 102.691C126.411 102.22 127.562 102.164 128.607 102.538L132.558 103.981C133.251 104.234 133.865 104.664 134.339 105.229C134.813 105.795 135.13 106.474 135.257 107.201C135.385 107.927 135.32 108.674 135.068 109.367C134.816 110.06 134.386 110.674 133.821 111.149ZM174.045 139.178L159.059 151.313C156.209 153.606 154.029 156.624 152.749 160.051L118.195 163.851C115.855 164.1 113.632 165.003 111.782 166.457C109.931 167.911 108.527 169.856 107.732 172.071L105.201 179.011C104.988 179.595 104.908 180.219 104.965 180.837C105.022 181.456 105.215 182.054 105.531 182.589C105.848 183.124 106.278 183.582 106.793 183.931C107.307 184.279 107.892 184.509 108.506 184.604L143.77 190.041L139.899 203.155L130.476 204.115C128.122 204.364 125.885 205.266 124.016 206.719C122.148 208.171 120.722 210.117 119.899 212.336L118.828 215.285C118.446 216.332 118.495 217.488 118.966 218.499C119.436 219.509 120.289 220.291 121.336 220.673L134.283 225.398L133.976 235.653C133.95 236.535 134.202 237.403 134.697 238.134C135.193 238.864 135.905 239.421 136.734 239.724L144.632 242.604C145.325 242.857 146.074 242.923 146.801 242.795C147.528 242.667 148.209 242.349 148.775 241.874C148.99 241.692 149.188 241.49 149.365 241.27L155.748 233.234L168.698 237.956C169.746 238.338 170.902 238.288 171.912 237.818C172.923 237.347 173.705 236.495 174.087 235.448L175.161 232.502C175.963 230.275 176.126 227.868 175.632 225.553C175.138 223.239 174.007 221.108 172.366 219.402L165.769 212.603L171.254 200.066L201.736 218.591C202.267 218.914 202.864 219.115 203.482 219.18C204.1 219.245 204.725 219.172 205.311 218.966C205.898 218.76 206.432 218.427 206.874 217.99C207.316 217.553 207.656 217.024 207.869 216.44L210.4 209.5C211.214 207.292 211.391 204.9 210.91 202.596C210.429 200.293 209.309 198.172 207.678 196.475L183.682 171.32C184.883 167.876 185.159 164.177 184.482 160.593L180.829 141.659C180.694 140.944 180.375 140.275 179.904 139.72C179.433 139.164 178.826 138.741 178.142 138.491C177.458 138.241 176.721 138.172 176.002 138.293C175.284 138.414 174.61 138.719 174.045 139.178ZM114.848 177.075L115.623 174.944C115.892 174.208 116.361 173.561 116.978 173.077C117.595 172.593 118.335 172.292 119.114 172.206L150.018 168.793L146.149 181.905L114.848 177.075ZM131.305 212.479L137.304 211.871L135.776 216.991L128.28 214.268C128.625 213.769 129.074 213.351 129.596 213.042C130.118 212.734 130.701 212.541 131.305 212.479ZM142.462 232.862L142.587 228.431L147.426 230.194L144.671 233.666L142.462 232.862ZM166.333 225.258C166.753 225.695 167.074 226.217 167.275 226.788C167.476 227.36 167.552 227.968 167.497 228.571L159.987 225.833L162.132 220.926L166.333 225.258ZM202.493 206.627L201.717 208.758L174.629 192.314L180.107 179.794L201.574 202.298C202.118 202.86 202.493 203.565 202.655 204.331C202.818 205.096 202.761 205.892 202.493 206.627ZM176.212 162.176C176.701 164.682 176.414 167.278 175.389 169.616L152.076 222.942L143.705 219.889L160.196 164.07C160.896 161.61 162.351 159.432 164.355 157.843L173.895 150.118L176.212 162.176Z"
              fill="var(--primary-color)"
            />
            <path
              d="M254.304 76.8067L222.71 65.2792C221.675 64.9033 220.534 64.9529 219.535 65.417C218.525 65.8902 217.742 66.7433 217.357 67.7908C216.789 69.3477 215.921 70.7775 214.8 71.9984C213.68 73.2193 212.33 74.2074 210.827 74.9062C209.325 75.6051 207.699 76.0009 206.044 76.071C204.388 76.1412 202.735 75.8844 201.179 75.3152C199.622 74.7478 198.192 73.879 196.971 72.7587C195.75 71.6383 194.762 70.2883 194.063 68.7858C193.365 67.2833 192.969 65.6577 192.899 64.0022C192.828 62.3466 193.085 60.6934 193.654 59.1371C193.842 58.6187 193.925 58.0678 193.896 57.517C193.868 56.9662 193.73 56.4267 193.49 55.9302C193.267 55.4301 192.944 54.9813 192.54 54.6119C192.137 54.2426 191.661 53.9607 191.143 53.7839L159.549 42.2564C154.312 40.3468 148.532 40.5954 143.479 42.9476C138.426 45.2997 134.515 49.5627 132.605 54.7988L69.2519 228.527C67.3423 233.763 67.5909 239.543 69.9431 244.596C72.2952 249.649 76.5582 253.561 81.7943 255.47L113.389 266.998C114.423 267.374 115.565 267.324 116.563 266.86C117.574 266.387 118.357 265.534 118.742 264.486C119.218 263.285 119.86 262.157 120.649 261.134C121.78 261.808 122.793 262.664 123.648 263.666C125.786 266.233 126.821 269.542 126.528 272.87C126.234 276.199 124.636 279.276 122.081 281.429C121.227 282.145 120.692 283.171 120.594 284.282C120.496 285.392 120.843 286.496 121.559 287.35L143.156 313.123C146.736 317.395 151.866 320.07 157.418 320.56C162.97 321.049 168.489 319.313 172.761 315.733L314.512 196.953C318.784 193.374 321.459 188.243 321.948 182.691C322.438 177.139 320.702 171.62 317.122 167.348L295.526 141.575C294.81 140.72 293.784 140.185 292.673 140.087C291.563 139.99 290.459 140.337 289.605 141.053C287.041 143.201 283.73 144.242 280.398 143.949C277.067 143.655 273.989 142.05 271.841 139.487C269.693 136.923 268.652 133.612 268.945 130.281C269.239 126.949 270.844 123.871 273.407 121.723C274.262 121.007 274.797 119.981 274.895 118.871C274.993 117.76 274.645 116.656 273.929 115.802L265.939 106.266L266.847 103.75C268.756 98.5142 268.508 92.7339 266.156 87.681C263.803 82.6282 259.54 78.7165 254.304 76.8067ZM167.362 309.29C164.795 311.428 161.486 312.464 158.158 312.171C154.829 311.877 151.752 310.279 149.599 307.724L130.432 284.851C133.441 281.056 135.051 276.34 134.988 271.498C134.926 266.656 133.196 261.983 130.091 258.267C129.551 257.622 128.946 257.032 128.342 256.442C130.542 256.019 132.814 256.199 134.92 256.962C136.477 257.529 137.906 258.398 139.127 259.518C140.348 260.639 141.336 261.989 142.035 263.491C142.734 264.994 143.13 266.619 143.2 268.275C143.27 269.931 143.013 271.584 142.444 273.14C142.256 273.659 142.174 274.209 142.202 274.76C142.231 275.311 142.369 275.85 142.609 276.347C142.831 276.847 143.154 277.296 143.558 277.665C143.962 278.035 144.438 278.316 144.956 278.493L176.55 290.021C180.92 291.595 185.69 291.669 190.107 290.231L167.362 309.29ZM265.057 118.302C262.035 122.092 260.416 126.811 260.476 131.658C260.535 136.506 262.268 141.184 265.382 144.899C268.495 148.615 272.798 151.14 277.56 152.046C282.322 152.953 287.251 152.185 291.512 149.873L310.679 172.747C312.817 175.314 313.853 178.623 313.559 181.951C313.266 185.28 311.667 188.357 309.113 190.51L273.675 220.205L270.976 216.984C270.26 216.129 269.234 215.594 268.123 215.496C267.013 215.398 265.909 215.746 265.054 216.462C264.2 217.177 263.665 218.204 263.567 219.314C263.469 220.424 263.816 221.528 264.532 222.383L267.232 225.604L202.446 279.892C202.846 279.111 203.196 278.305 203.494 277.478L236.148 187.986C237.011 188.424 237.999 188.552 238.945 188.347C239.891 188.142 240.737 187.616 241.341 186.859C241.944 186.102 242.268 185.16 242.257 184.192C242.246 183.224 241.901 182.289 241.281 181.546L239.337 179.226L262.627 115.402L265.057 118.302ZM258.955 100.877L243.133 144.295L239.173 142.842C238.123 142.457 236.963 142.504 235.948 142.974C234.933 143.444 234.146 144.298 233.761 145.348C233.376 146.399 233.423 147.559 233.893 148.574C234.363 149.589 235.217 150.375 236.267 150.761L240.227 152.214L195.602 274.605C195.035 276.161 194.166 277.591 193.045 278.812C191.925 280.033 190.575 281.021 189.073 281.72C187.57 282.419 185.944 282.815 184.289 282.885C182.633 282.955 180.98 282.698 179.424 282.129L151.385 271.899C152.025 267.825 151.415 263.651 149.636 259.93C148.038 256.487 145.536 253.541 142.396 251.408C139.256 249.274 135.597 248.032 131.807 247.814C128.017 247.596 124.239 248.411 120.875 250.171C117.512 251.931 114.689 254.57 112.707 257.808L84.6681 247.579C83.1112 247.011 81.6815 246.142 80.4605 245.022C79.2396 243.902 78.2515 242.552 77.5527 241.049C76.8539 239.547 76.4581 237.921 76.3879 236.266C76.3177 234.61 76.5746 232.957 77.1437 231.401L140.497 57.6726C141.064 56.1158 141.933 54.686 143.053 53.4651C144.174 52.2442 145.524 51.256 147.026 50.5572C148.529 49.8584 150.154 49.4626 151.81 49.3924C153.465 49.3223 155.118 49.5791 156.675 50.1482L184.714 60.3777C184.073 64.4525 184.683 68.6258 186.463 72.3469C188.061 75.7904 190.563 78.7359 193.703 80.8696C196.842 83.0032 200.502 84.2451 204.292 84.4629C208.082 84.6807 211.86 83.8662 215.223 82.1063C218.587 80.3463 221.41 77.7069 223.392 74.4691L251.43 84.6985C252.987 85.266 254.417 86.1347 255.638 87.2551C256.859 88.3754 257.847 89.7255 258.546 91.228C259.245 92.7305 259.641 94.356 259.711 96.0116C259.781 97.6672 259.524 99.3203 258.955 100.877Z"
              fill="var(--primary-color)"
            />
            <path
              d="M145.474 117.638C146.168 117.891 146.916 117.957 147.643 117.829C148.371 117.701 149.051 117.383 149.617 116.909C150.185 116.436 150.615 115.819 150.863 115.124C151.244 114.077 151.195 112.922 150.725 111.913C150.255 110.903 149.404 110.121 148.358 109.738L144.409 108.298C143.364 107.925 142.213 107.98 141.209 108.452C140.204 108.924 139.427 109.773 139.046 110.816C138.666 111.859 138.714 113.01 139.179 114.018C139.644 115.025 140.489 115.808 141.529 116.195L145.474 117.638ZM164.149 115.502L160.2 114.061C159.155 113.688 158.004 113.743 157 114.215C155.995 114.687 155.218 115.537 154.838 116.579C154.457 117.622 154.505 118.773 154.97 119.781C155.435 120.789 156.28 121.571 157.32 121.959L161.269 123.399C162.314 123.772 163.464 123.717 164.469 123.245C165.474 122.773 166.251 121.924 166.631 120.881C167.011 119.838 166.964 118.687 166.499 117.679C166.034 116.672 165.189 115.889 164.149 115.502ZM179.943 121.262L175.995 119.822C174.949 119.449 173.799 119.504 172.794 119.976C171.79 120.447 171.012 121.297 170.632 122.34C170.252 123.383 170.299 124.533 170.764 125.541C171.229 126.549 172.074 127.332 173.114 127.719L177.063 129.159C178.108 129.533 179.259 129.477 180.263 129.006C181.268 128.534 182.045 127.684 182.426 126.641C182.806 125.599 182.758 124.448 182.293 123.44C181.828 122.432 180.983 121.649 179.943 121.262ZM195.743 127.029L191.794 125.589C190.749 125.216 189.599 125.271 188.594 125.742C187.589 126.214 186.812 127.064 186.432 128.107C186.052 129.15 186.099 130.3 186.564 131.308C187.029 132.316 187.874 133.099 188.914 133.486L192.863 134.926C193.908 135.3 195.058 135.244 196.063 134.773C197.068 134.301 197.845 133.451 198.225 132.408C198.606 131.366 198.558 130.215 198.093 129.207C197.628 128.199 196.783 127.416 195.743 127.029ZM211.532 132.783L207.583 131.343C206.538 130.97 205.388 131.025 204.383 131.497C203.378 131.968 202.601 132.818 202.221 133.861C201.841 134.904 201.888 136.055 202.353 137.062C202.818 138.07 203.663 138.853 204.703 139.24L208.652 140.68C209.697 141.054 210.848 140.999 211.852 140.527C212.857 140.055 213.634 139.205 214.014 138.162C214.395 137.12 214.347 135.969 213.882 134.961C213.417 133.953 212.572 133.17 211.532 132.783ZM223.378 137.104C222.333 136.73 221.182 136.785 220.178 137.257C219.173 137.729 218.396 138.579 218.015 139.622C217.635 140.664 217.683 141.815 218.148 142.823C218.613 143.831 219.457 144.614 220.498 145.001L224.446 146.441C224.966 146.634 225.518 146.723 226.072 146.702C226.626 146.681 227.17 146.55 227.674 146.318C228.177 146.086 228.629 145.756 229.005 145.349C229.38 144.941 229.671 144.463 229.861 143.942C230.051 143.421 230.136 142.868 230.112 142.314C230.087 141.761 229.953 141.217 229.717 140.715C229.482 140.214 229.149 139.763 228.739 139.391C228.328 139.018 227.849 138.73 227.327 138.544L223.378 137.104ZM155.183 103.284C155.702 103.473 156.253 103.559 156.805 103.535C157.357 103.512 157.899 103.379 158.4 103.146C158.901 102.913 159.35 102.583 159.724 102.176C160.097 101.769 160.386 101.292 160.575 100.773L172.096 69.1839C172.478 68.1367 172.428 66.9806 171.958 65.97C171.488 64.9595 170.635 64.1771 169.588 63.7952L153.793 58.0347C152.746 57.6527 151.59 57.7025 150.579 58.1729C149.569 58.6433 148.787 59.4959 148.405 60.5431L136.884 92.132C136.694 92.6505 136.608 93.2013 136.632 93.7528C136.655 94.3044 136.787 94.846 137.019 95.3467C137.252 95.8473 137.581 96.2973 137.988 96.6708C138.394 97.0443 138.87 97.334 139.389 97.5234L155.183 103.284ZM154.856 67.3656L162.753 70.2458L154.1 93.9483L146.203 91.068L154.856 67.3656ZM232.765 86.8373C231.718 86.4554 230.562 86.5051 229.552 86.9755C228.541 87.4459 227.759 88.2985 227.377 89.3458L215.856 120.935C215.662 121.454 215.574 122.007 215.595 122.561C215.616 123.115 215.746 123.659 215.978 124.162C216.211 124.665 216.54 125.118 216.948 125.493C217.356 125.869 217.834 126.16 218.355 126.35C218.875 126.54 219.429 126.625 219.982 126.6C220.536 126.575 221.079 126.441 221.581 126.206C222.083 125.97 222.533 125.637 222.906 125.227C223.279 124.817 223.566 124.337 223.753 123.815L235.274 92.226C235.656 91.1788 235.606 90.0227 235.136 89.0121C234.665 88.0016 233.813 87.2192 232.765 86.8373ZM243.171 95.1063L231.65 126.695C231.457 127.215 231.368 127.767 231.389 128.321C231.41 128.875 231.541 129.419 231.773 129.923C232.005 130.426 232.335 130.878 232.742 131.254C233.15 131.629 233.628 131.92 234.149 132.11C234.67 132.3 235.223 132.385 235.777 132.36C236.33 132.336 236.874 132.202 237.376 131.966C237.877 131.73 238.328 131.398 238.7 130.988C239.073 130.577 239.361 130.097 239.547 129.575L251.068 97.9865C251.442 96.9413 251.387 95.7908 250.915 94.7862C250.443 93.7815 249.593 93.0042 248.55 92.6239C247.508 92.2436 246.357 92.2912 245.349 92.7562C244.341 93.2213 243.558 94.0661 243.171 95.1063ZM243.459 190.687C242.605 191.403 242.07 192.429 241.972 193.539C241.874 194.65 242.221 195.754 242.937 196.608L245.637 199.83C246.353 200.684 247.379 201.219 248.489 201.317C249.6 201.415 250.703 201.068 251.558 200.352C252.412 199.636 252.947 198.61 253.045 197.499C253.143 196.389 252.796 195.285 252.08 194.431L249.38 191.209C248.664 190.355 247.638 189.82 246.528 189.722C245.417 189.624 244.314 189.971 243.459 190.687ZM254.257 203.573C253.403 204.289 252.868 205.315 252.77 206.426C252.672 207.536 253.019 208.64 253.735 209.495L256.435 212.716C257.151 213.571 258.177 214.106 259.287 214.204C260.398 214.301 261.502 213.954 262.356 213.238C263.21 212.522 263.745 211.496 263.843 210.386C263.941 209.275 263.594 208.171 262.878 207.317L260.178 204.095C259.462 203.241 258.436 202.706 257.326 202.608C256.216 202.51 255.112 202.857 254.257 203.573ZM298.316 177.622L275.764 196.519C274.91 197.235 274.375 198.261 274.277 199.371C274.179 200.482 274.526 201.586 275.242 202.44C275.958 203.294 276.984 203.829 278.095 203.927C279.205 204.025 280.309 203.678 281.164 202.962L303.715 184.065C304.569 183.349 305.104 182.323 305.202 181.213C305.3 180.102 304.953 178.999 304.237 178.144C303.521 177.29 302.495 176.755 301.384 176.657C300.274 176.559 299.17 176.906 298.316 177.622ZM270.365 190.076L292.917 171.179C293.771 170.463 294.306 169.437 294.404 168.326C294.502 167.216 294.155 166.112 293.439 165.258C292.723 164.403 291.697 163.868 290.586 163.77C289.476 163.672 288.372 164.02 287.517 164.736L264.966 183.632C264.112 184.348 263.577 185.375 263.479 186.485C263.381 187.595 263.728 188.699 264.444 189.554C265.16 190.408 266.186 190.943 267.297 191.041C268.407 191.139 269.511 190.792 270.365 190.076Z"
              fill="var(--primary-color)"
            />
          </svg>
          {loading ? (
            <div className="FlightLoader">
              <Lottie animationData={flightLoader} loop autoplay />
            </div>
          ) : error ? (
            <div className="insurancePageHead BookingCOnfirmationCenter">
              <img src={FLIGHTS.noFlightsFound} alt="comingSoon" />
              <h4>Flight Not found</h4>
              <p>
                No flights match your search criteria. Please adjust your search
                and try again
              </p>
              <Link to="/">
                <button type="button">Search Again</button>
              </Link>
            </div>
          ) : (
            <>
              <div className="flightsListingMain">
                {isBookingLoading && (
                  <div className="bookTicketloadingOverlay">
                    <Lottie animationData={flightLoader} loop autoplay />
                  </div>
                )}
                <FlightListingRoundtripLeftFilters
                  handleMinChange={handleMinChange}
                  handleMaxChange={handleMaxChange}
                  minValuePrice={minValuePrice}
                  maxValuePrice={maxValuePrice}
                  handleMinPriceChange={handleMinPriceChange}
                  handleMaxPriceChange={handleMaxPriceChange}
                  handleCheckboxChange={handleCheckboxChange}
                  convertMinutesToTime={convertMinutesToTime}
                  minValueArrival={minValueArrival}
                  maxValueArrival={maxValueArrival}
                  handleMinArrivalChange={handleMinArrivalChange}
                  handleMaxArrivalChange={handleMaxArrivalChange}
                  directFlightsCount={directFlightsCount}
                  oneStopFlightsCount={oneStopFlightsCount}
                  twoOrMoreStopsFlightsCount={twoOrMoreStopsFlightsCount}
                  getStartingPriceForFlightType={getStartingPriceForFlightType}
                  formatDayOfWeek={formatDayOfWeek}
                  getAirlineName={getAirlineName}
                  getAirlineFlightCount={getAirlineFlightCount}
                  getAirlineFlightPrices={getAirlineFlightPrices}
                  operatedByCodes={operatedByCodes}
                  handleAirlineCheckboxChange={handleAirlineCheckboxChange}
                  handleClearAllFilters={handleClearAllFilters}
                  showFilters={showFilters}
                  toggleFilters={toggleFilters}
                  selectedFilters={selectedFilters}
                  filteredFlights={filteredFlights}
                  getCityName={getCityName}
                  minValue={minValue}
                  maxValue={maxValue}
                  selectedAirlines={selectedAirlines}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  showAllAirlines={showAllAirlines}
                  setShowAllAirlines={setShowAllAirlines}
                  displayedAirlines={displayedAirlines}
                  AIRLINES_TO_SHOW={AIRLINES_TO_SHOW}
                  showMultiAirlines={showMultiAirlines}
                  handleMultiAirlineToggle={handleMultiAirlineToggle}
                  displayedFlights={displayedFlights}
                />
                <div
                  className={`flightsListingFilterDetailsSection  ${
                    showFilters ? "hide" : ""
                  }`}
                >
                  <div className="flightsListingFilterDetailContainer">
                    {tripType === "round-trip" ? (
                      <div className="flightProgress">
                        <div className="depFlightName">
                          {displayedFlights.length > 0 &&
                          displayedFlights[0].legs &&
                          displayedFlights[0].legs.length > 0 ? (
                            getFormattedAirportName(
                              displayedFlights[0].legs[0][0].origin
                            )
                          ) : (
                            <span>No origin available</span>
                          )}
                        </div>
                        <i className="fa-solid fa-arrow-right"></i>
                        <div className="depFlightName">
                          {displayedFlights.length > 0 &&
                          displayedFlights[0].legs &&
                          displayedFlights[0].legs.length > 0 ? (
                            getFormattedAirportName(
                              displayedFlights[0].legs[0][
                                displayedFlights[0].legs[0].length - 1
                              ].destination
                            )
                          ) : (
                            <span>No destination available</span>
                          )}
                        </div>
                      </div>
                    ) : tripType === "multicity" ? (
                      <div className="flightProgress">
                        <div className="depFlightName">
                          {displayedFlights.length > 0 &&
                          displayedFlights[0].legs &&
                          displayedFlights[0].legs.length > 0 ? (
                            getFormattedAirportName(
                              displayedFlights[0].legs[0][0].origin
                            )
                          ) : (
                            <span>No origin available</span> // Fallback message if no origin is available
                          )}
                        </div>
                        <i className="fa-solid fa-arrow-right"></i>
                        <div className="depFlightName">
                          {displayedFlights.length > 0 &&
                          displayedFlights[0].legs &&
                          displayedFlights[0].legs.length > 0 ? (
                            getFormattedAirportName(
                              displayedFlights[0].legs[
                                displayedFlights[0].legs.length - 1 // Get the last leg
                              ][
                                displayedFlights[0].legs[
                                  displayedFlights[0].legs.length - 1
                                ].length - 1 // Get the last segment of the last leg
                              ].destination // Access the destination
                            )
                          ) : (
                            <span>No destination available</span> // Fallback message
                          )}
                        </div>
                      </div>
                    ) : null}
                    <FlightTopFilters1
                      activePricwFilter={activePricwFilter}
                      flightDurations={flightDurations}
                      earliestDeparture={earliestDeparture}
                      latestDeparture={latestDeparture}
                      earliestArrival={earliestArrival}
                      latestArrival={latestArrival}
                      lowestPrice={lowestPrice}
                      highestPrice={highestPrice}
                      quickestFlight={quickestFlight}
                      longestFlight={longestFlight}
                      handleFilterChange={handleFilterChange}
                      toggleFilters={toggleFilters}
                      airlineSort={airlineSort}
                      sortedFlights={sortedFlights}
                    />
                    {/* <div className="flightsListingFilterResultsBorder"> </div> */}
                    <div className="flightsListingFilterResults">
                      {(() => {
                        const currentFlights =
                          sortedFlights.length > 0
                            ? sortedFlights
                            : displayedFlights;
                        const filteredFlights = currentFlights.filter(
                          (flight) => {
                            if (showMultiAirlines) {
                              return isMultiAirlineFlight(flight);
                            }
                            return true;
                          }
                        );

                        if (filteredFlights.length === 0) {
                          return (
                            <div className="insurancePageHead BookingCOnfirmationCenter">
                              <img
                                src={FLIGHTS.noFlightsFound}
                                alt="comingSoon"
                              />
                              <h4>Flight Not found</h4>
                              <p>
                                {showMultiAirlines
                                  ? "No multi-airline flights match your search criteria. Please adjust your search and try again"
                                  : "No flights match your search criteria. Please adjust your search and try again"}
                              </p>
                            </div>
                          );
                        }

                        return Object.entries(
                          filteredFlights.reduce((acc, flight) => {
                            if (flight.legs && flight.legs.length > 0) {
                              const price = flight.total_fare.toFixed(2);
                              if (!acc[price]) {
                                acc[price] = [];
                              }
                              acc[price].push(flight);
                            }
                            return acc;
                          }, {})
                        ).map(([price, flights], index) =>
                          tripType === "round-trip" ? (
                            <FlightListingCardRoundtrip
                              key={`flight-group-${price}-${index}`}
                              price={price}
                              flights={flights}
                              formatDate1={formatDate1}
                              handleFlightDetailsClick={
                                handleFlightDetailsClick
                              }
                              isExpanded={isExpanded}
                              setActiveTab={setActiveTab}
                              toggleFlightGroup={toggleFlightGroup}
                              formatEstimateTime={formatEstimateTime}
                              getAirlineName={getAirlineName}
                              calculateTotalEstimateTime={
                                calculateTotalEstimateTime
                              }
                              handleBookTicket={handleBookTicket}
                              isMultiAirlineFlight={isMultiAirlineFlight}
                            />
                          ) : (
                            <FlightsListingCardMulticity
                              key={`flight-group-${price}-${index}`}
                              price={price}
                              flights={flights}
                              setActiveTab={setActiveTab}
                              formatDate1={formatDate1}
                              handleFlightDetailsClick={
                                handleFlightDetailsClick
                              }
                              isExpanded={isExpanded}
                              toggleFlightGroup={toggleFlightGroup}
                              getAirlineName={getAirlineName}
                              formatEstimateTime={formatEstimateTime}
                              calculateTotalEstimateTime={
                                calculateTotalEstimateTime
                              }
                              handleBookTicket={handleBookTicket}
                              isMultiAirlineFlight={isMultiAirlineFlight}
                            />
                          )
                        );
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
        <div className="footerPart">
          <Footer />
        </div>
        {tripType === "round-trip" ? (
          <FlightListingRoundPopups
            activeTab={activeTab}
            handleTabClick={handleTabClick}
            flightAirports={flightAirports}
            fareRules={fareRules}
            isLoading={isLoading}
            expandedRuleIndex={expandedRuleIndex}
            toggleRule={toggleRule}
            currencyFormatter={currencyFormatter}
            selectedFlight={selectedFlight}
            getCityName={getCityName}
            farePerPerson={farePerPerson}
            handleBookTicket={handleBookTicket}
            formatEstimateTime={formatEstimateTime}
            calculateTotalEstimateTime={calculateTotalEstimateTime}
          />
        ) : tripType === "multicity" ? (
          <FlightListingMultiCityPopups
            activeTab={activeTab}
            handleTabClick={handleTabClick}
            flightAirports={flightAirports}
            fareRules={fareRules}
            isLoading={isLoading}
            expandedRuleIndex={expandedRuleIndex}
            toggleRule={toggleRule}
            currencyFormatter={currencyFormatter}
            selectedFlight={selectedFlight}
            getCityName={getCityName}
            farePerPerson={farePerPerson}
            handleBookTicket={handleBookTicket}
            formatEstimateTime={formatEstimateTime}
            calculateTotalEstimateTime={calculateTotalEstimateTime}
          />
        ) : null}
      </main>
    </>
  );
};
export default FlightsListingRoundAndMulticty;
