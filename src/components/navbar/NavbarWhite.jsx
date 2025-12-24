/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie"; // Import js-cookie for cookie management
import axios from "axios";
const NavbarWhite = () => {
  const [user, setUser] = useState(null); // State to hold user data
  useEffect(() => {
    // Retrieve user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser)); // Parse and set user data
    }
  }, []);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State to track login status

  const currenciesBaseUrl = import.meta.env.VITE_CURRENCIES_BASE_URL;

  const [isToggled, setIsToggled] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(
    localStorage.getItem("selectedCurrencyCode")
  ); // Default selected currency
  const [selectedFlag, setSelectedFlag] = useState(""); // State for selected currency flag
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currencies, setCurrencies] = useState([]); // State for fetched currencies
  const [isLoading, setIsLoading] = useState(false); // State for loading indicator
  const [searchTerm, setSearchTerm] = useState("");
  const filteredCurrencies = currencies?.filter((currency) => {
    const term = searchTerm.toLowerCase();
    return (
      currency.currency?.toLowerCase().includes(term) || // currency name
      currency.currency_code?.toLowerCase().includes(term) // currency code
    );
  });

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  const navigate = useNavigate();
  const handleDownloadAppClick = (e) => {
    e.preventDefault();
    navigate("/", {
      state: { scrollToAppSection: true },
      replace: true,
    });
  };

  useEffect(() => {
    // Retrieve the selected currency from local storage
    const storedCurrency = localStorage.getItem("selectedCurrencyCode");
    const storedFlag = localStorage.getItem("selectedCurrencyFlag");
    if (storedCurrency) {
      setSelectedCurrency(storedCurrency); // Set the state to the stored currency
    }
    if (storedFlag) {
      setSelectedFlag(storedFlag); // Set the state to the stored flag
    }
  }, []);

  const handleCurrencyChange = ({ currencyCode, currencyId }) => {
    // Find the selected currency object from the currencies array
    const selectedCurrencyObj = currencies.find(
      (currency) => currency.currency_code === currencyCode
    );

    if (selectedCurrencyObj) {
      // Update selected currency and flag
      setSelectedCurrency(currencyCode); // Update selected currency
      setSelectedFlag(selectedCurrencyObj.flag); // Update selected flag from the found currency object
      localStorage.setItem("selectedCurrencyCode", currencyCode); // Save currency code to local storage
      localStorage.setItem("selectedCurrencyFlag", selectedCurrencyObj.flag); // Save currency flag to local storage
      localStorage.setItem("selectedCurrencyId", selectedCurrencyObj.id);

      // Reset the search term (clear the input)
      setSearchTerm(""); // Clear the search term
      // localStorage.setItem("selectedCurrencyId", currencyId); // Save currency ID to local storage
      window.dispatchEvent(new Event("currencyChanged")); // Notify other components
      setIsModalOpen(false);
    }
  };

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "selectedCurrencyCode") {
        setSelectedCurrency(event.newValue);
      }
      if (event.key === "selectedCurrencyFlag") {
        setSelectedFlag(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    // Fetch currencies on component mount
    const fetchCurrencies = async () => {
      setIsLoading(true); // Set loading state to true
      try {
        const response = await axios.get(
          `${currenciesBaseUrl}currencies/active`
        );
        const data = response.data; // Access the data directly from the response
        if (data.statusCode === 200) {
          setCurrencies(data.data); // Set the fetched currencies
          // Find the base currency and set it as selected
          const baseCurrency = data.data.find(
            (currency) => currency.is_base_currency
          );
          if (!localStorage.getItem("selectedCurrencyCode")) {
            if (baseCurrency) {
              setSelectedCurrency(baseCurrency.currency_code);
              setSelectedFlag(baseCurrency.flag);
              localStorage.setItem(
                "selectedCurrencyCode",
                baseCurrency.currency_code
              );
              localStorage.setItem("selectedCurrencyFlag", baseCurrency.flag);
              localStorage.setItem("selectedCurrencyId", baseCurrency.id);
            }
          }
          if (baseCurrency) {
            // Check if the selected currency in local storage is different from the base currency
            if (selectedCurrency === baseCurrency.currency_code) {
              setSelectedCurrency(baseCurrency.currency_code); // Update selected currency to base currency
              setSelectedFlag(baseCurrency.flag); // Update selected flag to base flag
              localStorage.setItem("selectedCurrencyFlag", baseCurrency.flag); // Save flag to local storage
              // localStorage.setItem(
              //   "selectedCurrencyCode",
              //   baseCurrency.currency_code
              // );
              localStorage.setItem("selectedCurrencyId", baseCurrency.id);
            }
          }
          // Set the flag in local storage
          localStorage.setItem("currenciesFetched", "true");
        }
      } catch (error) {
        console.error("Error fetching currencies:", error);
      } finally {
        setIsLoading(false); // Set loading state to false after fetching
      }
    };

    fetchCurrencies(); // Call the function to fetch currencies
  }, []); // Empty dependency array to run only on mount

  const handleCurrencyButtonClick = async () => {
    setIsModalOpen(true); // Open the modal
    setIsLoading(true); // Set loading state to true
    try {
      const response = await axios.get(`${currenciesBaseUrl}currencies/active`);
      const data = response.data; // Access the data directly from the response
      if (data.statusCode === 200) {
        setCurrencies(data.data); // Set the fetched currencies
        // console.log(data, "Currency is");
      }
    } catch (error) {
      console.error("Error fetching currencies:", error);
    } finally {
      setIsLoading(false); // Set loading state to false after fetching
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Close the modal
  };

  useEffect(() => {
    // Check if the token exists in cookies
    const token = Cookies.get("authToken"); // Replace 'authToken' with your actual cookie name
    setIsLoggedIn(!!token); // Set isLoggedIn to true if token exists
  }, []); // Run once on component mount
  const handleLogout = () => {
    Cookies.remove("authToken");
    localStorage.removeItem("user"); // Remove user data from localStorage
    setIsLoggedIn(false);
    navigate("/"); // Navigate to home or login page
  };
  // Function to get initials
  const getInitials = (name) => {
    const names = name?.split(" ");
    return names
      ?.map((n) => n.charAt(0))
      .join("")
      .toUpperCase(); // Get initials and convert to uppercase
  };
  const ImagesBaseURL = import.meta.env.VITE_API_SITE_URL;

  useEffect(() => {
    const handleUserUpdate = (event) => {
      const updatedUser = event.detail;
      setUser(updatedUser); // update Navbar state immediately
    };

    window.addEventListener("userUpdated", handleUserUpdate);

    return () => window.removeEventListener("userUpdated", handleUserUpdate);
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navHead">
        <NavLink className="navbar-brand navBrander" to="/">
          {/* <img src={GLOBAl.COMPANYLOGOWHITE} alt="Company logo" /> */}

          <svg
            width="689"
            height="275"
            viewBox="0 0 689 275"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_18108_96493)">
              <path
                d="M30.1008 135.789C30.1008 137.747 30.695 139.005 31.8836 139.565C33.1421 140.054 34.9598 140.299 37.3369 140.299C43.4195 140.299 48.6282 139.774 52.9629 138.726C57.2976 137.677 60.6186 136.209 62.9258 134.321C65.2329 132.433 66.8759 130.441 67.8548 128.343C68.9035 126.246 69.4278 123.939 69.4278 121.422C69.4278 117.087 67.9247 113.626 64.9183 111.039C61.912 108.383 57.0879 107.054 50.446 107.054C40.0287 107.054 30.2406 110.34 21.0818 116.912C18.3551 118.94 16.6422 119.954 15.943 119.954C14.7545 119.954 14.1602 119.289 14.1602 117.961C14.1602 116.213 15.174 114.081 17.2015 111.564C20.9769 106.74 25.2766 102.789 30.1008 99.7132C34.9249 96.6369 39.3295 94.5744 43.3147 93.5257C47.2998 92.477 51.25 91.9526 55.1652 91.9526C60.1991 91.9526 64.7435 92.477 68.7986 93.5257C72.8537 94.5744 76.4543 96.2174 79.6004 98.4547C82.7466 100.622 85.1936 103.628 86.9415 107.474C88.6894 111.249 89.5633 115.689 89.5633 120.792C89.5633 131.699 84.3546 140.124 73.9373 146.067C63.59 151.94 49.4322 154.876 31.4641 154.876C26.4302 154.876 20.7322 154.596 14.3699 154.037C11.2238 153.827 9.65068 152.289 9.65068 149.423C9.65068 141.662 10.7693 135.859 13.0066 132.014C15.2439 128.099 18.1453 125.092 21.711 122.995C25.2067 120.967 27.8635 119.954 29.6813 119.954C31.3592 119.954 32.1982 121.002 32.1982 123.1C32.1982 123.939 31.8486 126.001 31.1495 129.287C30.4503 132.503 30.1008 134.671 30.1008 135.789ZM10.4897 165.049C10.4897 161.413 12.1676 159.595 15.5235 159.595H24.5425C26.3603 159.595 27.6188 159.945 28.3179 160.644C29.087 161.343 29.6813 162.881 30.1008 165.258C32.8274 182.248 42.1261 190.742 57.9968 190.742C61.9819 190.742 65.7224 190.253 69.2181 189.274C72.7138 188.295 75.4056 187.212 77.2933 186.023C79.2509 184.834 81.0337 183.751 82.6417 182.772C84.3197 181.793 85.5432 181.304 86.3123 181.304C87.9203 181.304 88.7243 182.178 88.7243 183.926C88.7243 185.394 87.9203 187.281 86.3123 189.589C84.7042 191.896 82.397 194.308 79.3907 196.825C76.4543 199.272 72.3643 201.369 67.1206 203.117C61.947 204.935 56.3188 205.844 50.2362 205.844C37.6516 205.844 27.8635 202.068 20.872 194.518C13.9504 186.897 10.4897 177.074 10.4897 165.049ZM166.854 178.787C166.854 171.306 164.792 165.957 160.667 162.741C156.612 159.525 150.739 157.568 143.048 156.869C136.266 156.239 130.428 155.086 125.534 153.408C120.64 151.73 116.83 149.702 114.103 147.325C111.377 144.878 109.384 142.291 108.126 139.565C106.937 136.768 106.343 133.762 106.343 130.546C106.343 127.26 108.021 124.358 111.377 121.841C114.733 119.254 117.564 117.961 119.871 117.961C121.479 117.961 122.563 119.045 123.122 121.212C123.682 123.589 124.241 125.582 124.8 127.19C125.43 128.798 126.269 130.231 127.317 131.489C128.436 132.678 129.52 133.657 130.568 134.426C131.687 135.125 133.365 135.789 135.602 136.418C137.909 136.978 140.077 137.432 142.104 137.782C144.202 138.131 147.173 138.551 151.018 139.04C157.101 139.809 162.275 141.208 166.539 143.235C170.804 145.193 174.02 147.64 176.188 150.576C178.355 153.513 179.893 156.554 180.802 159.7C181.711 162.846 182.165 166.412 182.165 170.397C182.165 174.872 181.396 179.171 179.858 183.296C178.39 187.351 176.572 190.672 174.405 193.259C172.238 195.776 170.035 197.804 167.798 199.342C165.561 200.81 163.603 201.544 161.925 201.544C160.806 201.544 160.247 201.02 160.247 199.971C160.247 199.552 160.806 198.503 161.925 196.825C165.211 191.511 166.854 185.499 166.854 178.787ZM173.776 98.0352C175.943 99.7132 177.027 101.356 177.027 102.964C177.027 104.712 175.559 106.879 172.622 109.466C169.756 111.983 167.134 113.242 164.757 113.242C164.058 113.242 163.428 113.172 162.869 113.032C162.31 112.822 161.471 112.508 160.352 112.088C159.303 111.599 158.534 111.284 158.045 111.144C151.473 108.418 145.565 107.054 140.321 107.054C130.463 107.054 121.794 109.326 114.313 113.871C113.824 114.151 113.125 114.57 112.216 115.129C111.377 115.689 110.678 116.143 110.118 116.493C109.629 116.772 109.209 116.912 108.86 116.912C107.881 116.912 107.392 116.318 107.392 115.129C107.392 113.591 108.475 111.459 110.643 108.732C119.871 97.5458 132.841 91.9526 149.55 91.9526C153.955 91.9526 158.464 92.477 163.079 93.5257C167.693 94.5744 171.259 96.0776 173.776 98.0352ZM126.269 185.394C128.576 186.792 130.149 187.736 130.988 188.225C131.897 188.715 133.4 189.274 135.497 189.903C137.665 190.463 139.972 190.742 142.419 190.742C145.495 190.742 148.536 190.288 151.543 189.379C154.549 188.47 156.122 188.016 156.262 188.016C157.87 188.016 158.674 188.855 158.674 190.533C158.674 191.651 158.115 193.049 156.996 194.727C155.877 196.335 154.304 198.013 152.277 199.761C150.249 201.439 147.453 202.872 143.887 204.061C140.391 205.25 136.546 205.844 132.351 205.844C126.478 205.844 120.85 204.481 115.467 201.754C110.083 199.027 107.392 196.231 107.392 193.364C107.392 191.197 108.825 188.994 111.691 186.757C114.628 184.45 117.424 183.296 120.081 183.296C121.829 183.296 123.891 183.995 126.269 185.394ZM220.339 149.318C220.339 176.794 230.127 190.533 249.703 190.533C253.758 190.533 257.569 190.078 261.134 189.169C264.7 188.19 267.427 187.107 269.314 185.918C271.272 184.73 273.09 183.681 274.768 182.772C276.446 181.793 277.634 181.304 278.333 181.304C280.011 181.304 280.85 182.108 280.85 183.716C280.85 185.254 279.941 187.247 278.124 189.694C276.306 192.071 273.859 194.483 270.782 196.93C267.706 199.377 263.721 201.474 258.827 203.222C254.003 204.97 248.969 205.844 243.725 205.844C229.043 205.844 218.172 201.439 211.11 192.63C204.049 183.751 200.518 171.026 200.518 154.456C200.518 142.781 202.091 134.566 205.237 129.811C206.845 127.364 209.292 125.092 212.578 122.995C215.864 120.827 218.661 119.744 220.968 119.744C222.646 119.744 223.485 120.723 223.485 122.68C223.485 122.75 222.961 125.791 221.912 131.804C220.863 137.817 220.339 143.655 220.339 149.318ZM274.453 98.0352C276.55 99.6433 277.599 101.286 277.599 102.964C277.599 104.712 276.201 106.844 273.404 109.361C270.608 111.808 268.021 113.032 265.644 113.032C263.616 113.032 261.239 112.403 258.512 111.144C252.64 108.418 247.291 107.054 242.467 107.054C231.84 107.054 221.597 110.48 211.739 117.332C208.733 119.359 206.915 120.373 206.286 120.373C205.307 120.373 204.818 119.779 204.818 118.59C204.818 117.751 205.202 116.598 205.971 115.129C206.741 113.661 207.44 112.543 208.069 111.773C213.382 104.992 219.255 99.9928 225.687 96.7768C232.12 93.5607 240.265 91.9526 250.123 91.9526C254.527 91.9526 259.037 92.477 263.651 93.5257C268.266 94.5744 271.866 96.0776 274.453 98.0352ZM342.935 91.9526C348.807 91.9526 354.086 92.7217 358.77 94.2598C363.455 95.798 367.405 98.2799 370.621 101.706C373.837 105.062 376.284 109.431 377.962 114.815C379.71 120.128 380.584 126.56 380.584 134.111V190.952C380.584 192.7 380.024 194.343 378.906 195.881C377.857 197.419 376.529 198.782 374.921 199.971C373.382 201.09 371.704 201.964 369.887 202.593C368.139 203.292 366.601 203.642 365.272 203.642C362.825 203.642 361.602 202.138 361.602 199.132V137.992C361.602 117.367 353.422 107.054 337.062 107.054C327.553 107.054 318.919 109.676 311.158 114.92C308.082 116.947 306.089 117.961 305.181 117.961C304.132 117.961 303.607 117.402 303.607 116.283C303.607 114.325 304.691 112.018 306.859 109.361C316.367 97.7556 328.392 91.9526 342.935 91.9526ZM353.632 196.72C350.695 199.377 347.06 201.544 342.725 203.222C338.39 204.97 334.23 205.844 330.245 205.844C320.946 205.844 313.815 203.397 308.851 198.503C303.957 193.539 301.51 187.456 301.51 180.255C301.51 175.081 303.293 171.131 306.859 168.404C310.075 165.888 312.871 164.629 315.248 164.629C316.017 164.629 316.682 164.909 317.241 165.468C317.8 166.027 318.08 166.866 318.08 167.985C318.08 175.955 319.443 181.758 322.17 185.394C324.897 188.959 329.756 190.742 336.747 190.742C338.845 190.742 341.396 190.393 344.403 189.694C347.409 188.924 349.961 187.911 352.058 186.652C353.317 185.883 354.261 185.499 354.89 185.499C355.869 185.499 356.358 186.792 356.358 189.379C356.358 192.595 355.449 195.042 353.632 196.72ZM352.793 140.089C354.121 140.788 355.03 141.732 355.519 142.921C356.009 144.039 356.253 146.172 356.253 149.318C356.253 152.114 356.009 154.142 355.519 155.4C355.1 156.589 354.296 157.183 353.107 157.183C352.338 157.183 351.254 156.869 349.856 156.239C343.284 153.373 337.341 151.94 332.028 151.94C323.428 151.94 315.248 155.051 307.488 161.273C305.041 163.231 303.398 164.21 302.559 164.21C301.44 164.21 300.881 163.58 300.881 162.322C300.881 160.364 301.58 158.232 302.978 155.925C306.684 149.702 311.543 144.983 317.555 141.767C323.638 138.481 330.385 136.838 337.796 136.838C343.459 136.838 348.458 137.922 352.793 140.089ZM431.237 100.762C439.277 94.8891 447.457 91.9526 455.777 91.9526C468.222 91.9526 477.87 96.2524 484.722 104.852C491.573 113.382 494.999 126.7 494.999 144.808C494.999 151.66 494.3 158.546 492.902 165.468C491.503 172.39 489.581 178.332 487.134 183.296C484.547 188.61 481.331 193.084 477.486 196.72C473.71 200.356 470.634 202.173 468.257 202.173C466.789 202.173 466.054 201.509 466.054 200.181C466.054 199.761 466.264 199.237 466.684 198.608C467.173 197.909 467.837 196.825 468.676 195.357C469.515 193.888 470.284 192.21 470.983 190.323C473.64 182.842 474.969 171.76 474.969 157.078C474.969 150.716 474.689 145.053 474.13 140.089C473.64 135.125 472.766 130.546 471.508 126.351C470.249 122.086 468.606 118.59 466.579 115.863C464.551 113.067 461.964 110.9 458.818 109.361C455.742 107.823 452.141 107.054 448.016 107.054C442.353 107.054 437.25 108.208 432.705 110.515C428.231 112.822 421.973 117.017 413.933 123.1C411.696 124.848 409.948 125.721 408.689 125.721C407.291 125.721 406.592 124.603 406.592 122.366V104.747C406.592 101.181 408.41 98.1751 412.045 95.728C415.681 93.2111 418.932 91.9526 421.798 91.9526C424.245 91.9526 425.469 93.4558 425.469 96.4621V99.0839C425.469 101.601 426.028 102.859 427.147 102.859C428.056 102.859 429.419 102.16 431.237 100.762ZM431.971 187.596C435.117 189.694 439.382 190.742 444.765 190.742C449.38 190.742 453.47 190.218 457.035 189.169C460.671 188.12 462.524 187.596 462.594 187.596C464.062 187.596 464.796 188.365 464.796 189.903C464.796 193.539 462.104 197.104 456.721 200.6C451.337 204.096 444.87 205.844 437.319 205.844C429.489 205.844 422.602 204.061 416.66 200.495C413.024 198.328 410.437 195.811 408.899 192.945C407.361 190.078 406.592 186.408 406.592 181.933V142.921C406.592 138.935 407.536 135.894 409.423 133.797C411.311 131.629 413.548 129.707 416.135 128.029C418.722 126.281 420.75 125.407 422.218 125.407C424.385 125.407 425.469 126.91 425.469 129.916V171.865C425.469 179.486 427.636 184.73 431.971 187.596ZM425.469 219.058V252.407C425.469 256.252 423.721 259.468 420.225 262.055C416.799 264.642 413.479 265.936 410.262 265.936C407.815 265.936 406.592 264.432 406.592 261.426V208.885C406.592 205.739 407.815 204.166 410.262 204.166C413.059 204.166 416.974 206.124 422.008 210.039C424.315 211.787 425.469 214.793 425.469 219.058ZM518.176 199.132V146.276C518.176 142.361 519.12 139.355 521.008 137.257C522.895 135.09 525.133 133.132 527.719 131.385C530.306 129.567 532.334 128.658 533.802 128.658C535.969 128.658 537.053 130.161 537.053 133.167V190.428C537.053 194.273 535.34 197.454 531.914 199.971C528.488 202.418 525.133 203.642 521.847 203.642C519.399 203.642 518.176 202.138 518.176 199.132ZM563.271 91.9526C567.256 91.9526 571.416 92.8266 575.751 94.5744C580.155 96.3223 582.358 98.5945 582.358 101.391C582.358 103.628 580.89 105.971 577.953 108.418C575.017 110.795 572.43 111.983 570.193 111.983C568.305 111.983 565.648 111.109 562.222 109.361C559.006 107.823 556.07 107.054 553.413 107.054C551.735 107.054 550.127 107.334 548.589 107.893C547.051 108.383 545.268 109.396 543.24 110.935C541.213 112.403 539.535 113.696 538.207 114.815C536.948 115.863 534.746 117.856 531.6 120.792C528.523 123.659 526.111 125.861 524.363 127.399C522.825 128.728 521.532 129.392 520.483 129.392C518.945 129.392 518.176 128.099 518.176 125.512V105.167C518.176 101.391 519.889 98.245 523.315 95.728C526.81 93.2111 530.166 91.9526 533.382 91.9526C535.829 91.9526 537.053 93.4558 537.053 96.4621V102.335C537.053 104.572 537.542 105.691 538.521 105.691C539.29 105.691 540.514 104.852 542.192 103.174C549.673 95.6931 556.699 91.9526 563.271 91.9526ZM636.996 91.9526C642.869 91.9526 648.148 92.7217 652.832 94.2598C657.516 95.798 661.466 98.2799 664.682 101.706C667.899 105.062 670.346 109.431 672.024 114.815C673.771 120.128 674.645 126.56 674.645 134.111V190.952C674.645 192.7 674.086 194.343 672.967 195.881C671.919 197.419 670.59 198.782 668.982 199.971C667.444 201.09 665.766 201.964 663.948 202.593C662.2 203.292 660.662 203.642 659.334 203.642C656.887 203.642 655.663 202.138 655.663 199.132V137.992C655.663 117.367 647.483 107.054 631.123 107.054C621.615 107.054 612.98 109.676 605.22 114.92C602.144 116.947 600.151 117.961 599.242 117.961C598.193 117.961 597.669 117.402 597.669 116.283C597.669 114.325 598.753 112.018 600.92 109.361C610.429 97.7556 622.454 91.9526 636.996 91.9526ZM647.693 196.72C644.757 199.377 641.121 201.544 636.786 203.222C632.452 204.97 628.292 205.844 624.307 205.844C615.008 205.844 607.877 203.397 602.913 198.503C598.019 193.539 595.572 187.456 595.572 180.255C595.572 175.081 597.354 171.131 600.92 168.404C604.136 165.888 606.933 164.629 609.31 164.629C610.079 164.629 610.743 164.909 611.303 165.468C611.862 166.027 612.141 166.866 612.141 167.985C612.141 175.955 613.505 181.758 616.231 185.394C618.958 188.959 623.817 190.742 630.809 190.742C632.906 190.742 635.458 190.393 638.464 189.694C641.471 188.924 644.023 187.911 646.12 186.652C647.379 185.883 648.322 185.499 648.952 185.499C649.93 185.499 650.42 186.792 650.42 189.379C650.42 192.595 649.511 195.042 647.693 196.72ZM646.854 140.089C648.183 140.788 649.091 141.732 649.581 142.921C650.07 144.039 650.315 146.172 650.315 149.318C650.315 152.114 650.07 154.142 649.581 155.4C649.161 156.589 648.357 157.183 647.169 157.183C646.4 157.183 645.316 156.869 643.918 156.239C637.346 153.373 631.403 151.94 626.089 151.94C617.49 151.94 609.31 155.051 601.549 161.273C599.102 163.231 597.459 164.21 596.62 164.21C595.502 164.21 594.942 163.58 594.942 162.322C594.942 160.364 595.642 158.232 597.04 155.925C600.745 149.702 605.604 144.983 611.617 141.767C617.7 138.481 624.446 136.838 631.857 136.838C637.521 136.838 642.519 137.922 646.854 140.089Z"
                fill="var(--primary-color)"
              />
              <path
                d="M597.219 59.3902L624.505 48.4764L651.734 30.3671L575.921 35.2279L597.219 59.3902Z"
                fill="white"
              />
              <path
                d="M602.147 87.3038L652.065 30.0721L596.549 58.5585L602.147 87.3038Z"
                fill="white"
              />
              <path
                d="M590.291 61.6707L650.95 34.2327L653.378 38.8927L657.685 27.4584L645.911 24.2956L648.26 28.8211L590.291 61.6707Z"
                fill="var(--primary-color)"
              />
            </g>
            <defs>
              <clipPath id="clip0_18108_96493">
                <rect width="688.997" height="274.967" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          onClick={handleToggle}
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded={isToggled}
          aria-label="Toggle navigation"
        >
          {isToggled ? (
            <i className="fas fa-times showMenuIcon"></i>
          ) : (
            <i className="fas fa-bars showMenuIcon"></i>
          )}
        </button>
        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <ul className="navbar-nav nav2ndUL">
            <li className="nav-item dropdown">
              <Link
                className="nav-link whitenav dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Travel
                <i className="bx bx-chevron-down downproduct"></i>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/Flights">
                    Flights
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Hotels">
                    Hotels
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Umrah">
                    Umrah
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Visa">
                    Visa
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Packages">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Transfers">
                    Transfers
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Attractions">
                    Attractions
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link whitenav dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Products
                <i className="bx bx-chevron-down downproduct"></i>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/refundProtect">
                    Refund Protect
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/smartDelay">
                    Smart Delay
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/Entertainer">
                    Entertainer
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/Insurance">
                    Insurance
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link whitenav dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Our Company
                <i className="bx bx-chevron-down downproduct"></i>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/AboutUs">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/terms&Conditions">
                    Terms And Conditions
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/privacyPolicy">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link whitenav dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Help
                <i className="bx bx-chevron-down downproduct"></i>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/contactUs">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/FAQs">
                    FAQs
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link whitenav dApps">
                <button
                  onClick={handleDownloadAppClick}
                  className="downloadAppNav"
                >
                  Download App
                </button>
              </Link>
            </li>
            <li></li>

            <li
              className="nav-item moveNavRight curencyFlagger"
              onClick={handleCurrencyButtonClick}
            >
              {selectedFlag && <img src={selectedFlag} alt="flag" />}
              <button className="nav-link whitenav whitenavButton">
                {selectedCurrency} {/* Display selected currency */}
                <span className="bordersNavRight"></span>
              </button>
            </li>
            <li className="nav-item bookingChecksNav">
              <Link to="/Bookings">
                <div className="nav-link whitenav navIconParent">
                  <i className="bx bx-search navicons"></i>Bookings
                </div>
              </Link>
            </li>
            <li className="nav-item">
              {isLoggedIn ? (
                <>
                  <Link
                    className="nav-link whitenav dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <div className="profileNameDropDowner">
                      <h1>{user?.full_name.charAt(0).toUpperCase()}</h1>
                      <i className="bx bx-chevron-down downproduct"></i>
                    </div>
                  </Link>
                  <ul className="dropdown-menu profileDropDownMenu">
                    <div className="profileDropDown">
                      <div className="profilePicNAme">
                        <h1>{getInitials(user?.full_name)}</h1>{" "}
                        <h2>{user?.full_name}</h2>
                      </div>
                      <div className="profileContactInfo">
                        {user?.phone_number && (
                          <div className="ProfileNumberAndMail">
                            <i className="bx bxs-phone"></i>
                            <h3>{user?.phone_number}</h3>
                          </div>
                        )}
                        <div className="ProfileNumberAndMail">
                          <i className="bx bxs-envelope"></i>
                          <h3>{user?.email}</h3>
                        </div>
                      </div>
                      <div className="profileBorderLine"></div>
                      <div className="profileMiniLinks">
                        <Link to="/Profile">
                          <div className="profileMiniLink">
                            <div className="ProfileLink">
                              <i className="bx bx-user-circle"></i>
                              <h5>Account</h5>
                            </div>
                            <div className="profileRightCaret">
                              <i className="bx bx-chevron-right"></i>
                            </div>
                          </div>
                        </Link>
                      </div>
                      <div className="profileBorderLine"></div>
                      <div className="profileMiniLinks">
                        <div className="profileMiniLink">
                          <div
                            type="button"
                            onClick={handleLogout}
                            className="ProfileLink"
                          >
                            <i className="bx bx-log-out"></i>
                            <h5>Logout</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ul>
                </>
              ) : (
                <Link className="nav-link whitenav" to="/login">
                  <button className="signInButton">Sign In</button>
                </Link>
              )}
            </li>
            {/* Modal for currency selection */}
            {isModalOpen && (
              <div className={`modal-overlay1 ${isModalOpen ? "active" : ""}`}>
                <div className="modal-content11 modalContentCurrency">
                  <button
                    className="modal-close11 modalContentCurrencyI"
                    onClick={handleCloseModal}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                  <div className="currency-header">
                    <h2>Select Currency</h2>
                    <div className="currency-search">
                      <i className="fas fa-search"></i>
                      <input
                        type="text"
                        placeholder="Search currencies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="currency-Border"></div>
                  {isLoading ? (
                    <p>Loading currencies...</p> // Display loading message
                  ) : (
                    <div className="modalALLCurrencies">
                      {filteredCurrencies?.map((currency) => (
                        <label
                          key={currency.id}
                          className={`currency-radio-label${
                            selectedCurrency === currency.currency_code
                              ? " selected"
                              : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="currency"
                            value={currency.currency_code}
                            checked={
                              selectedCurrency === currency.currency_code
                            }
                            onChange={() =>
                              handleCurrencyChange({
                                currencyCode: currency.currency_code,
                                currencyId: currency.id,
                              })
                            }
                            className="currency-radio-input"
                          />
                          <span className="custom-radio">
                            {selectedCurrency === currency.currency_code && (
                              <i className="fa fa-check checkmark"></i>
                            )}
                          </span>
                          <div className="currency-info">
                            {currency.flag && ( // Check if the flag URL is available
                              <img
                                src={
                                  currency.flag
                                    ? currency.flag
                                    : "/dummyCurriency.jpg"
                                } // Use dummy image if flag is not available
                                alt={`${currency.currency_code} flag`}
                              />
                            )}
                            <div className="currency-info1">
                              <span className="currency-name">
                                {currency.currency}
                              </span>
                              <span className="currency-code">
                                {currency.currency_code}
                              </span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default NavbarWhite;
