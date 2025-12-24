/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie"; // Import js-cookie for cookie management
import axios from "axios";
const Navbar = () => {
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
  const [selectedCurrency, setSelectedCurrency] = useState(""); // Default selected currency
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
      // console.log("Selected Currency Object:", selectedCurrencyObj); // Debugging line

      // Update selected currency and flag
      setSelectedCurrency(currencyCode); // Update selected currency
      setSelectedFlag(selectedCurrencyObj.flag); // Update selected flag from the found currency object
      localStorage.setItem("selectedCurrencyCode", currencyCode); // Save currency code to local storage
      localStorage.setItem("selectedCurrencyFlag", selectedCurrencyObj.flag); // Save currency flag to local storage
      localStorage.setItem("selectedCurrencyId", selectedCurrencyObj.id);
      // Reset the search term (clear the input)
      setSearchTerm(""); // Clear the search term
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
            // console.log("Base Currency:", baseCurrency.currency_code);
            // console.log("Stored Currency:", selectedCurrency);

            // Check if the selected currency in local storage is different from the base currency
            if (selectedCurrency === baseCurrency.currency_code) {
              setSelectedCurrency(baseCurrency.currency_code); // Update selected currency to base currency
              setSelectedFlag(baseCurrency.flag); // Update selected flag to base flag
              localStorage.setItem(
                "selectedCurrencyCode",
                baseCurrency.currency_code
              ); // Save to local storage
              // localStorage.setItem("selectedCurrencyId", baseCurrency.id); // Save to local storage
              localStorage.setItem("selectedCurrencyFlag", baseCurrency.flag); // Save flag to local storage
              localStorage.setItem("selectedCurrencyId", baseCurrency.id);
            }
          }
          // Set the flag in local storage
          localStorage.setItem("currenciesFetched", "true");
        }
      } catch (error) {
        // console.error("Error fetching currencies:", error);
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
      // console.error("Error fetching currencies:", error);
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
      ? names
          .map((n) => n.charAt(0))
          .join("")
          .toUpperCase()
      : ""; // Get initials and convert to uppercase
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
          {/* <img src={GLOBAl.COMPANYLOGOBLACK} alt="Company logo" /> */}

          <svg
            width="793"
            height="313"
            viewBox="0 0 793 313"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M35.0618 157.287C35.0618 159.568 35.7541 161.034 37.1386 161.685C38.6046 162.255 40.7222 162.541 43.4913 162.541C50.5769 162.541 56.6445 161.93 61.6941 160.708C66.7436 159.486 70.6122 157.776 73.2999 155.577C75.9876 153.378 77.9015 151.057 79.0417 148.614C80.2634 146.17 80.8742 143.483 80.8742 140.551C80.8742 135.501 79.1232 131.469 75.6211 128.456C72.119 125.361 66.4993 123.814 58.7621 123.814C46.6269 123.814 35.2247 127.642 24.5555 135.297C21.3791 137.659 19.3838 138.84 18.5693 138.84C17.1848 138.84 16.4925 138.066 16.4925 136.519C16.4925 134.483 17.6734 131.999 20.0353 129.067C24.4333 123.447 29.4421 118.846 35.0618 115.262C40.6815 111.679 45.8124 109.276 50.4548 108.054C55.0971 106.833 59.6987 106.222 64.2596 106.222C70.1236 106.222 75.4175 106.833 80.1412 108.054C84.865 109.276 89.0594 111.19 92.7244 113.796C96.3894 116.321 99.2399 119.823 101.276 124.302C103.312 128.7 104.33 133.872 104.33 139.818C104.33 152.523 98.2626 162.337 86.1274 169.26C74.0736 176.101 57.5812 179.522 36.65 179.522C30.786 179.522 24.1482 179.196 16.7368 178.544C13.0718 178.3 11.2393 176.508 11.2393 173.169C11.2393 164.129 12.5424 157.369 15.1486 152.889C17.7549 148.328 21.1348 144.826 25.2885 142.383C29.3607 140.021 32.4556 138.84 34.5731 138.84C36.5278 138.84 37.5051 140.062 37.5051 142.505C37.5051 143.483 37.0979 145.885 36.2835 149.713C35.469 153.459 35.0618 155.984 35.0618 157.287ZM12.2167 191.372C12.2167 187.137 14.1713 185.019 18.0806 185.019H28.587C30.7045 185.019 32.1705 185.426 32.985 186.241C33.8808 187.055 34.5731 188.847 35.0618 191.616C38.2381 211.407 49.0702 221.303 67.5581 221.303C72.2004 221.303 76.5577 220.732 80.6299 219.592C84.7021 218.452 87.8377 217.19 90.0367 215.805C92.3172 214.421 94.394 213.158 96.2672 212.018C98.2219 210.878 99.6472 210.308 100.543 210.308C102.416 210.308 103.353 211.326 103.353 213.362C103.353 215.072 102.416 217.271 100.543 219.959C98.6698 222.646 95.9822 225.456 92.4801 228.388C89.0594 231.239 84.2949 233.682 78.1866 235.718C72.1597 237.836 65.6034 238.895 58.5178 238.895C43.8578 238.895 32.4556 234.497 24.3111 225.701C16.2481 216.823 12.2167 205.38 12.2167 191.372ZM194.367 207.376C194.367 198.661 191.964 192.431 187.159 188.684C182.435 184.938 175.594 182.657 166.635 181.843C158.735 181.11 151.934 179.766 146.233 177.811C140.532 175.857 136.094 173.495 132.917 170.726C129.741 167.875 127.42 164.862 125.954 161.685C124.569 158.428 123.877 154.925 123.877 151.179C123.877 147.351 125.832 143.971 129.741 141.039C133.65 138.026 136.949 136.519 139.636 136.519C141.51 136.519 142.772 137.781 143.423 140.306C144.075 143.075 144.727 145.396 145.378 147.27C146.111 149.143 147.088 150.813 148.31 152.279C149.613 153.663 150.876 154.803 152.097 155.699C153.4 156.514 155.355 157.287 157.961 158.02C160.649 158.672 163.174 159.201 165.536 159.609C167.979 160.016 171.44 160.504 175.92 161.075C183.005 161.97 189.032 163.599 194 165.961C198.969 168.242 202.715 171.092 205.24 174.513C207.765 177.933 209.556 181.476 210.615 185.141C211.674 188.806 212.203 192.96 212.203 197.602C212.203 202.815 211.307 207.824 209.516 212.629C207.805 217.353 205.688 221.221 203.163 224.235C200.638 227.167 198.073 229.528 195.466 231.32C192.86 233.031 190.58 233.886 188.625 233.886C187.322 233.886 186.67 233.275 186.67 232.053C186.67 231.565 187.322 230.343 188.625 228.388C192.453 222.198 194.367 215.194 194.367 207.376ZM202.43 113.307C204.955 115.262 206.217 117.176 206.217 119.049C206.217 121.085 204.507 123.61 201.086 126.624C197.747 129.556 194.693 131.022 191.924 131.022C191.109 131.022 190.376 130.94 189.725 130.777C189.073 130.533 188.096 130.166 186.793 129.678C185.571 129.108 184.675 128.741 184.105 128.578C176.449 125.402 169.567 123.814 163.459 123.814C151.975 123.814 141.876 126.461 133.162 131.755C132.591 132.08 131.777 132.569 130.718 133.221C129.741 133.872 128.926 134.401 128.275 134.809C127.705 135.134 127.216 135.297 126.809 135.297C125.669 135.297 125.099 134.605 125.099 133.221C125.099 131.429 126.361 128.945 128.886 125.768C139.636 112.737 154.744 106.222 174.209 106.222C179.34 106.222 184.594 106.833 189.969 108.054C195.344 109.276 199.498 111.027 202.43 113.307ZM147.088 215.072C149.776 216.701 151.609 217.8 152.586 218.371C153.645 218.941 155.396 219.592 157.839 220.325C160.364 220.977 163.052 221.303 165.902 221.303C169.486 221.303 173.029 220.773 176.531 219.714C180.033 218.656 181.865 218.126 182.028 218.126C183.901 218.126 184.838 219.104 184.838 221.058C184.838 222.361 184.186 223.99 182.883 225.945C181.58 227.818 179.748 229.773 177.386 231.809C175.024 233.764 171.766 235.433 167.612 236.818C163.54 238.202 159.061 238.895 154.174 238.895C147.333 238.895 140.777 237.306 134.505 234.13C128.234 230.954 125.099 227.696 125.099 224.357C125.099 221.832 126.768 219.266 130.107 216.66C133.528 213.973 136.786 212.629 139.881 212.629C141.917 212.629 144.319 213.443 147.088 215.072ZM256.672 173.047C256.672 205.054 268.074 221.058 290.878 221.058C295.602 221.058 300.041 220.529 304.195 219.47C308.348 218.33 311.525 217.067 313.724 215.683C316.004 214.298 318.122 213.077 320.076 212.018C322.031 210.878 323.416 210.308 324.23 210.308C326.185 210.308 327.162 211.244 327.162 213.117C327.162 214.909 326.103 217.23 323.986 220.081C321.868 222.85 319.018 225.66 315.434 228.51C311.85 231.361 307.208 233.804 301.507 235.84C295.887 237.877 290.023 238.895 283.915 238.895C266.812 238.895 254.147 233.764 245.921 223.502C237.695 213.158 233.582 198.335 233.582 179.033C233.582 165.432 235.415 155.862 239.08 150.324C240.953 147.473 243.804 144.826 247.632 142.383C251.459 139.858 254.717 138.596 257.405 138.596C259.36 138.596 260.337 139.736 260.337 142.017C260.337 142.098 259.726 145.641 258.504 152.645C257.283 159.649 256.672 166.45 256.672 173.047ZM319.71 113.307C322.153 115.181 323.375 117.095 323.375 119.049C323.375 121.085 321.746 123.569 318.488 126.501C315.23 129.352 312.217 130.777 309.448 130.777C307.086 130.777 304.317 130.044 301.14 128.578C294.299 125.402 288.069 123.814 282.449 123.814C270.069 123.814 258.138 127.804 246.654 135.786C243.152 138.148 241.035 139.329 240.302 139.329C239.161 139.329 238.591 138.637 238.591 137.252C238.591 136.275 239.039 134.931 239.935 133.221C240.831 131.51 241.645 130.207 242.378 129.311C248.568 121.411 255.409 115.588 262.902 111.841C270.395 108.095 279.884 106.222 291.367 106.222C296.498 106.222 301.751 106.833 307.127 108.054C312.502 109.276 316.696 111.027 319.71 113.307ZM399.485 106.222C406.326 106.222 412.475 107.118 417.932 108.909C423.388 110.701 427.99 113.592 431.736 117.583C435.483 121.493 438.333 126.583 440.288 132.854C442.324 139.044 443.342 146.537 443.342 155.333V221.547C443.342 223.583 442.691 225.497 441.388 227.289C440.166 229.081 438.619 230.669 436.745 232.053C434.954 233.356 432.999 234.374 430.881 235.107C428.845 235.922 427.053 236.329 425.506 236.329C422.655 236.329 421.23 234.578 421.23 231.076V159.853C421.23 135.827 411.701 123.814 392.643 123.814C381.567 123.814 371.508 126.868 362.468 132.976C358.885 135.338 356.563 136.519 355.505 136.519C354.283 136.519 353.672 135.867 353.672 134.564C353.672 132.284 354.934 129.596 357.459 126.501C368.536 112.982 382.544 106.222 399.485 106.222ZM411.946 228.266C408.525 231.361 404.29 233.886 399.24 235.84C394.191 237.877 389.345 238.895 384.702 238.895C373.87 238.895 365.563 236.044 359.78 230.343C354.079 224.56 351.229 217.475 351.229 209.086C351.229 203.059 353.306 198.457 357.459 195.281C361.206 192.349 364.463 190.883 367.233 190.883C368.128 190.883 368.902 191.209 369.554 191.86C370.205 192.512 370.531 193.489 370.531 194.792C370.531 204.077 372.119 210.837 375.296 215.072C378.472 219.226 384.132 221.303 392.277 221.303C394.72 221.303 397.693 220.895 401.195 220.081C404.697 219.185 407.67 218.004 410.113 216.538C411.579 215.642 412.679 215.194 413.412 215.194C414.552 215.194 415.122 216.701 415.122 219.714C415.122 223.461 414.063 226.311 411.946 228.266ZM410.968 162.296C412.516 163.111 413.574 164.21 414.145 165.595C414.715 166.898 415 169.382 415 173.047C415 176.305 414.715 178.666 414.145 180.132C413.656 181.517 412.719 182.209 411.335 182.209C410.439 182.209 409.176 181.843 407.548 181.11C399.892 177.771 392.969 176.101 386.779 176.101C376.762 176.101 367.233 179.725 358.192 186.974C355.342 189.254 353.428 190.394 352.45 190.394C351.147 190.394 350.496 189.661 350.496 188.195C350.496 185.915 351.31 183.431 352.939 180.743C357.256 173.495 362.916 167.997 369.92 164.251C377.006 160.423 384.865 158.509 393.498 158.509C400.095 158.509 405.919 159.771 410.968 162.296ZM502.349 116.484C511.715 109.642 521.244 106.222 530.936 106.222C545.433 106.222 556.672 111.231 564.654 121.248C572.635 131.184 576.626 146.7 576.626 167.794C576.626 175.775 575.812 183.797 574.183 191.86C572.554 199.923 570.314 206.846 567.464 212.629C564.45 218.819 560.704 224.031 556.224 228.266C551.826 232.501 548.243 234.619 545.474 234.619C543.763 234.619 542.908 233.845 542.908 232.298C542.908 231.809 543.152 231.198 543.641 230.465C544.211 229.651 544.985 228.388 545.962 226.678C546.94 224.968 547.835 223.013 548.65 220.814C551.745 212.099 553.292 199.19 553.292 182.087C553.292 174.676 552.966 168.079 552.315 162.296C551.745 156.514 550.727 151.179 549.261 146.292C547.795 141.324 545.881 137.252 543.519 134.076C541.157 130.818 538.144 128.293 534.479 126.501C530.895 124.71 526.701 123.814 521.895 123.814C515.298 123.814 509.353 125.158 504.059 127.845C498.847 130.533 491.557 135.42 482.191 142.505C479.585 144.541 477.549 145.559 476.083 145.559C474.454 145.559 473.64 144.256 473.64 141.65V121.126C473.64 116.972 475.757 113.47 479.992 110.62C484.227 107.688 488.015 106.222 491.354 106.222C494.204 106.222 495.63 107.973 495.63 111.475V114.529C495.63 117.461 496.281 118.927 497.584 118.927C498.643 118.927 500.231 118.113 502.349 116.484ZM503.204 217.638C506.869 220.081 511.837 221.303 518.108 221.303C523.484 221.303 528.248 220.692 532.402 219.47C536.637 218.248 538.795 217.638 538.877 217.638C540.587 217.638 541.442 218.533 541.442 220.325C541.442 224.56 538.306 228.714 532.035 232.786C525.764 236.858 518.23 238.895 509.434 238.895C500.313 238.895 492.29 236.818 485.368 232.664C481.133 230.139 478.119 227.207 476.327 223.868C474.536 220.529 473.64 216.253 473.64 211.041V165.595C473.64 160.952 474.739 157.41 476.938 154.966C479.137 152.441 481.743 150.202 484.757 148.247C487.77 146.211 490.132 145.193 491.842 145.193C494.367 145.193 495.63 146.944 495.63 150.446V199.313C495.63 208.19 498.154 214.298 503.204 217.638ZM495.63 254.288V293.137C495.63 297.616 493.593 301.362 489.521 304.376C485.53 307.389 481.662 308.896 477.915 308.896C475.065 308.896 473.64 307.145 473.64 303.643V242.437C473.64 238.772 475.065 236.94 477.915 236.94C481.173 236.94 485.734 239.22 491.598 243.781C494.286 245.817 495.63 249.319 495.63 254.288ZM603.625 231.076V169.504C603.625 164.943 604.724 161.441 606.923 158.998C609.122 156.473 611.729 154.192 614.742 152.156C617.755 150.039 620.117 148.98 621.828 148.98C624.352 148.98 625.615 150.731 625.615 154.233V220.936C625.615 225.416 623.619 229.121 619.629 232.053C615.638 234.904 611.729 236.329 607.901 236.329C605.05 236.329 603.625 234.578 603.625 231.076ZM656.156 106.222C660.799 106.222 665.645 107.24 670.694 109.276C675.825 111.312 678.391 113.959 678.391 117.217C678.391 119.823 676.68 122.551 673.26 125.402C669.839 128.171 666.826 129.556 664.219 129.556C662.02 129.556 658.926 128.537 654.935 126.501C651.188 124.71 647.768 123.814 644.673 123.814C642.718 123.814 640.845 124.139 639.053 124.791C637.261 125.361 635.185 126.542 632.823 128.334C630.461 130.044 628.506 131.551 626.959 132.854C625.493 134.076 622.927 136.397 619.262 139.818C615.679 143.157 612.869 145.722 610.833 147.514C609.041 149.061 607.534 149.835 606.312 149.835C604.521 149.835 603.625 148.328 603.625 145.315V121.615C603.625 117.217 605.62 113.552 609.611 110.62C613.683 107.688 617.593 106.222 621.339 106.222C624.19 106.222 625.615 107.973 625.615 111.475V118.316C625.615 120.922 626.185 122.226 627.325 122.226C628.221 122.226 629.646 121.248 631.601 119.294C640.315 110.579 648.501 106.222 656.156 106.222ZM742.039 106.222C748.881 106.222 755.03 107.118 760.487 108.909C765.943 110.701 770.545 113.592 774.291 117.583C778.038 121.493 780.888 126.583 782.843 132.854C784.879 139.044 785.897 146.537 785.897 155.333V221.547C785.897 223.583 785.246 225.497 783.943 227.289C782.721 229.081 781.173 230.669 779.3 232.053C777.508 233.356 775.554 234.374 773.436 235.107C771.4 235.922 769.608 236.329 768.061 236.329C765.21 236.329 763.785 234.578 763.785 231.076V159.853C763.785 135.827 754.256 123.814 735.198 123.814C724.122 123.814 714.063 126.868 705.023 132.976C701.439 135.338 699.118 136.519 698.06 136.519C696.838 136.519 696.227 135.867 696.227 134.564C696.227 132.284 697.489 129.596 700.014 126.501C711.091 112.982 725.099 106.222 742.039 106.222ZM754.5 228.266C751.08 231.361 746.845 233.886 741.795 235.84C736.746 237.877 731.9 238.895 727.257 238.895C716.425 238.895 708.118 236.044 702.335 230.343C696.634 224.56 693.784 217.475 693.784 209.086C693.784 203.059 695.861 198.457 700.014 195.281C703.761 192.349 707.018 190.883 709.788 190.883C710.683 190.883 711.457 191.209 712.109 191.86C712.76 192.512 713.086 193.489 713.086 194.792C713.086 204.077 714.674 210.837 717.85 215.072C721.027 219.226 726.687 221.303 734.832 221.303C737.275 221.303 740.248 220.895 743.75 220.081C747.252 219.185 750.225 218.004 752.668 216.538C754.134 215.642 755.233 215.194 755.966 215.194C757.107 215.194 757.677 216.701 757.677 219.714C757.677 223.461 756.618 226.311 754.5 228.266ZM753.523 162.296C755.071 163.111 756.129 164.21 756.699 165.595C757.27 166.898 757.555 169.382 757.555 173.047C757.555 176.305 757.27 178.666 756.699 180.132C756.211 181.517 755.274 182.209 753.89 182.209C752.994 182.209 751.731 181.843 750.102 181.11C742.447 177.771 735.524 176.101 729.334 176.101C719.316 176.101 709.788 179.725 700.747 186.974C697.897 189.254 695.983 190.394 695.005 190.394C693.702 190.394 693.051 189.661 693.051 188.195C693.051 185.915 693.865 183.431 695.494 180.743C699.811 173.495 705.471 167.997 712.475 164.251C719.561 160.423 727.42 158.509 736.053 158.509C742.65 158.509 748.474 159.771 753.523 162.296Z"
              fill="var(--primary-color)"
            />
            <path
              d="M687.42 70.0191L718.828 57.1522L750.169 35.8024L662.906 41.533L687.42 70.0191Z"
              fill="black"
            />
            <path
              d="M693.093 102.927L750.55 35.4541L686.649 69.038L693.093 102.927Z"
              fill="black"
            />
            <path
              d="M679.446 72.7051L749.267 40.3571L752.062 45.851L757.019 32.3705L743.467 28.6418L746.17 33.9772L679.446 72.7051Z"
              fill="var(--primary-color)"
            />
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
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-bars"></i>
          )}
        </button>
        <div className="collapse navbar-collapse " id="navbarSupportedContent">
          <ul className="navbar-nav nav2ndUL">
            <li className="nav-item dropdown">
              <Link
                className="nav-link blacknav dropdown-toggle"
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
                className="nav-link blacknav dropdown-toggle"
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
                className="nav-link blacknav dropdown-toggle"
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
                className="nav-link blacknav dropdown-toggle"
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
              <Link className="nav-link blacknav dApps">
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
              <button className="nav-link blacknav blacknavButton">
                {selectedCurrency}
                <span className="bordersNavRight"></span>
              </button>
            </li>
            <li className="nav-item bookingChecksNav">
              <Link to="/Bookings">
                <div className="nav-link blacknav navIconParent">
                  <i className="bx bx-search navicons"></i>Bookings
                </div>
              </Link>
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
                      {filteredCurrencies.map((currency) => (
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
            <li className="nav-item">
              {isLoggedIn ? (
                <>
                  <Link
                    className="nav-link blacknav  dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <div className="profileNameDropDowner">
                      <h1>{user?.full_name?.charAt(0)}</h1>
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
                <Link className="nav-link blacknav" to="/login">
                  <button className="signInButton">Sign In</button>
                </Link>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
