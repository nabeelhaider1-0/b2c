// /* eslint-disable react/prop-types */
// /* eslint-disable no-irregular-whitespace */
// /* eslint-disable react/no-unescaped-entities */
// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import Navbar from "../navbar/Navbar";
// import "./FlightBookingDetails.css";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Select from "react-select";
// import DatePicker from "react-datepicker";
// import Footer from "../footer/Footer";
// import bookingSuccess from "../../assets/animation/bookingSucess.json";
// import countriesData from "../../assets/Places/Countries.json";
// import flightLoader from "../../assets/animation/FlightLoader.json";
// import Lottie from "lottie-react";
// import axios from "axios";
// import PhoneInput from "react-phone-input-2";
// import BookingNotesPopup from "./BookingNotesPopup";

// const FlightBookingDetailsCopy = ({ travelers }) => {
//   const location = useLocation();
//   const flightData = location.state?.flightData;
//   const repricingData = location.state?.repricingData;

//   useEffect(() => {
//     if (flightData) {
//       console.log(flightData);
//     }
//     if (repricingData) {
//       console.log(repricingData);
//     }
//   }, [flightData, repricingData]);
//   // Use repricingData.total_fare if available, otherwise use flightData.total_fare
//   const currentTotalFare = repricingData?.total_fare || flightData.total_fare;
//   const currentFares = repricingData?.fare || flightData.fare;
//   // Helper function to get the current fare for a specific passenger type
//   const getCurrentFare = (passengerType) => {
//     const fare = currentFares.find((f) => f[passengerType]);
//     return fare ? fare[passengerType] : null;
//   };
//   // Helper function to calculate total tax
//   const calculateTotalTax = () => {
//     const adultTax = (getCurrentFare("adult")?.tax || 0) * flightData.pax.AD;
//     const childTax = (getCurrentFare("child")?.tax || 0) * flightData.pax.CD;
//     const infantTax = (getCurrentFare("infant")?.tax || 0) * flightData.pax.IN;
//     return adultTax + childTax + infantTax;
//   };
//   // Add this function to calculate the subtotal
//   const calculateSubtotal = () => {
//     const adultTotal =
//       (getCurrentFare("adult")?.total || 0) * flightData.pax.AD;
//     const childTotal =
//       (getCurrentFare("child")?.total || 0) * flightData.pax.CD;
//     const infantTotal =
//       (getCurrentFare("infant")?.total || 0) * flightData.pax.IN;
//     return adultTotal + childTotal + infantTotal;
//   };
//   useLayoutEffect(() => {
//     const aboutBgElements = document.getElementsByClassName(
//       "flightBookingDetails-page"
//     );
//     if (aboutBgElements.length > 0) {
//       // Access the first element
//       const aboutBgElement = aboutBgElements[0];
//       aboutBgElement.scrollIntoView({ behavior: "instant" });
//     }
//   }, []);

//   const nationalities = countriesData.map((country) => ({
//     value: country.code.toLowerCase(),
//     label: country.name,
//   }));
//   // Helper function to format date
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   // Helper function to format time
//   const formatTime = (timeString) => {
//     const [hours, minutes] = timeString.split(":");
//     return `${hours}:${minutes}`;
//   };
//   const titleOptions = [
//     { value: "Mr", label: "Mr" },
//     { value: "Mrs", label: "Mrs" },
//     { value: "Ms", label: "Ms" },
//     { value: "Miss", label: "Miss" },
//     { value: "Mstr", label: "Mstr" },
//   ];
//   const genderOptions = [
//     { value: "M", label: "Male" },
//     { value: "F", label: "Female" },
//     { value: "U", label: "Unspecified" },
//   ];

//   // New state for form inputs
//   const [formData, setFormData] = useState({
//     adults: Array(travelers.adults).fill({}),
//     children: Array(travelers.children).fill({}),
//     infants: Array(travelers.infants).fill({}),
//     contactDetails: {},
//   });

//   const handleInputChange = (category, index, field, value) => {
//     setFormData((prevState) => {
//       const newState = { ...prevState };
//       newState[category][index] = {
//         ...newState[category][index],
//         [field]: value,
//       };
//       return newState;
//     });
//   };

//   const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
//   const [isBookingLoading, setIsBookingLoading] = useState(false);
//   const [showErrorModal, setShowErrorModal] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [bookingPopup, setBookingPopUp] = useState(false);
//   const navigate = useNavigate();

//   // Ancillary And Booking FLow

//   const newBookingDataRef = useRef(null); // Use a ref to store newBookingData
//   // First, update the state to store baggage and meal options separately
//   const [baggageOptions, setBaggageOptions] = useState([]);
//   const [mealOptions, setMealOptions] = useState([]);

//   // Update the mapAncillaryOptions function to handle both types
//   const mapAncillaryOptions = (data) => {
//     if (!data || typeof data !== "object") {
//       console.error("Invalid data received:", data);
//       return { baggageOptions: [], mealOptions: [] };
//     }

//     // Map baggage options
//     const mappedBaggageOptions = Array.isArray(data.baggage)
//       ? data.baggage.map((option) => ({
//           value: option.ServiceId,
//           label: `${option.Description} (+$${option.ServiceCost.Amount})`,
//           ServiceCost: option.ServiceCost,
//           Description: option.Description,
//           Type: "BAGGAGE",
//           Behavior: option.Behavior, // Add this line
//         }))
//       : [];

//     // Map meal options
//     const mappedMealOptions = Array.isArray(data.meal)
//       ? data.meal.map((option) => ({
//           value: option.ServiceId,
//           label: `${option.Description} (+$${option.ServiceCost.Amount})`,
//           ServiceCost: option.ServiceCost,
//           Description: option.Description,
//           Type: "MEAL",
//           Behavior: option.Behavior, // Add this line
//         }))
//       : [];

//     return {
//       baggageOptions: mappedBaggageOptions,
//       mealOptions: mappedMealOptions,
//     };
//   };

//   // Helper function to filter baggage options
//   const getDirectionalBaggageOptions = (options, flightType, legIndex) => {
//     // Debug logs
//     console.log("Input Options:", options);
//     console.log("Flight Type:", flightType);
//     console.log("Leg Index:", legIndex);

//     // If options aren't available, return empty array
//     if (!Array.isArray(options)) {
//       console.log("Options is not an array");
//       return [];
//     }

//     let directionFilter;
//     let filteredOptions;

//     // Handle different flight types
//     switch (flightType) {
//       case "roundTrip":
//         directionFilter =
//           legIndex === 0 ? "PER_PAX_OUTBOUND" : "PER_PAX_INBOUND";
//         filteredOptions = options.filter(
//           (option) => option.Behavior === directionFilter
//         );
//         console.log("Filtered Round Trip Options:", filteredOptions);
//         return filteredOptions;

//       case "multiCity":
//         filteredOptions = options.filter(
//           (option) => option.Behavior === "PER_PAX_OUTBOUND"
//         );
//         console.log("Filtered Multi City Options:", filteredOptions);
//         return filteredOptions;

//       case "oneWay":
//         console.log("One Way Options:", options);
//         return options;

//       default:
//         return options;
//     }
//   };
//   // Add this helper function similar to getDirectionalBaggageOptions
//   const getDirectionalMealOptions = (options, flightType, legIndex) => {
//     console.log("Input Meal Options:", options);
//     console.log("Flight Type:", flightType);
//     console.log("Leg Index:", legIndex);

//     if (!Array.isArray(options)) {
//       console.log("Meal options is not an array");
//       return [];
//     }

//     let directionFilter;
//     let filteredOptions;

//     switch (flightType) {
//       case "roundTrip":
//         directionFilter =
//           legIndex === 0 ? "PER_PAX_OUTBOUND" : "PER_PAX_INBOUND";
//         filteredOptions = options.filter(
//           (option) => option.Behavior === directionFilter
//         );
//         console.log("Filtered Round Trip Meal Options:", filteredOptions);
//         return filteredOptions;

//       case "multiCity":
//         filteredOptions = options.filter(
//           (option) => option.Behavior === "PER_PAX_OUTBOUND"
//         );
//         console.log("Filtered Multi City Meal Options:", filteredOptions);
//         return filteredOptions;

//       case "oneWay":
//         console.log("One Way Meal Options:", options);
//         return options;

//       default:
//         return options;
//     }
//   };
//   const [invalidFields, setInvalidFields] = useState({}); // State for invalid fields
//   const [paymentFields, setPaymentFields] = useState({
//     cardholderName: "",
//     cardNumber: "",
//     cardExpiry: "",
//     cvc: "",
//   });
//   // Add this state definition near your other useState declarations
//   const [navigationData, setNavigationData] = useState(null);
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     // Check if the required checkboxes are checked
//     const agreementCheckbox = document.getElementById("agreementCheckbox");
//     const cancelCheckbox = document.getElementById("cancelCheckbox");

//     if (!agreementCheckbox.checked || !cancelCheckbox.checked) {
//       setErrorMessage(
//         "Please accept our Booking notes and Cancellation terms to continue."
//       );
//       setShowErrorModal(true);
//       return;
//     }

//     const newInvalidFields = {};
//     let hasErrors = false;

//     // Validate adult fields
//     formData.adults.forEach((adult, index) => {
//       if (!adult.title) {
//         newInvalidFields[`adult-${index}-title`] = true;
//         hasErrors = true;
//       }
//       if (!adult.firstName) {
//         newInvalidFields[`adult-${index}-firstName`] = true;
//         hasErrors = true;
//       }
//       if (!adult.lastName) {
//         newInvalidFields[`adult-${index}-lastName`] = true;
//         hasErrors = true;
//       }
//       if (!adult.dateOfBirth) {
//         newInvalidFields[`adult-${index}-dateOfBirth`] = true;
//         hasErrors = true;
//       }
//       if (!adult.nationality) {
//         newInvalidFields[`adult-${index}-nationality`] = true;
//         hasErrors = true;
//       }
//       if (!adult.gender) {
//         newInvalidFields[`adult-${index}-gender`] = true;
//         hasErrors = true;
//       }
//       if (!adult.passportNumber) {
//         newInvalidFields[`adult-${index}-passportNumber`] = true;
//         hasErrors = true;
//       }
//       if (!adult.passportExpiryDate) {
//         newInvalidFields[`adult-${index}-passportExpiryDate`] = true;
//         hasErrors = true;
//       }
//       if (!adult.passportCountry) {
//         newInvalidFields[`adult-${index}-passportCountry`] = true;
//         hasErrors = true;
//       }
//     });
//     // Validate child fields
//     formData.children.forEach((child, index) => {
//       if (!child.title) {
//         newInvalidFields[`child-${index}-title`] = true;
//         hasErrors = true;
//       }
//       if (!child.firstName) {
//         newInvalidFields[`child-${index}-firstName`] = true;
//         hasErrors = true;
//       }
//       if (!child.lastName) {
//         newInvalidFields[`child-${index}-lastName`] = true;
//         hasErrors = true;
//       }
//       if (!child.dateOfBirth) {
//         newInvalidFields[`child-${index}-dateOfBirth`] = true;
//         hasErrors = true;
//       }
//       if (!child.nationality) {
//         newInvalidFields[`child-${index}-nationality`] = true;
//         hasErrors = true;
//       }
//       if (!child.gender) {
//         newInvalidFields[`child-${index}-gender`] = true;
//         hasErrors = true;
//       }
//       if (!child.passportNumber) {
//         newInvalidFields[`child-${index}-passportNumber`] = true;
//         hasErrors = true;
//       }
//       if (!child.passportExpiryDate) {
//         newInvalidFields[`child-${index}-passportExpiryDate`] = true;
//         hasErrors = true;
//       }
//       if (!child.passportCountry) {
//         newInvalidFields[`child-${index}-passportCountry`] = true;
//         hasErrors = true;
//       }
//     });
//     // Validate infant fields
//     formData.infants.forEach((infant, index) => {
//       if (!infant.title) {
//         newInvalidFields[`infant-${index}-title`] = true;
//         hasErrors = true;
//       }
//       if (!infant.firstName) {
//         newInvalidFields[`infant-${index}-firstName`] = true;
//         hasErrors = true;
//       }
//       if (!infant.lastName) {
//         newInvalidFields[`infant-${index}-lastName`] = true;
//         hasErrors = true;
//       }
//       if (!infant.dateOfBirth) {
//         newInvalidFields[`infant-${index}-dateOfBirth`] = true;
//         hasErrors = true;
//       }
//       if (!infant.nationality) {
//         newInvalidFields[`infant-${index}-nationality`] = true;
//         hasErrors = true;
//       }
//       if (!infant.gender) {
//         newInvalidFields[`infant-${index}-gender`] = true;
//         hasErrors = true;
//       }
//       if (!infant.passportNumber) {
//         newInvalidFields[`infant-${index}-passportNumber`] = true;
//         hasErrors = true;
//       }
//       if (!infant.passportExpiryDate) {
//         newInvalidFields[`infant-${index}-passportExpiryDate`] = true;
//         hasErrors = true;
//       }
//       if (!infant.passportCountry) {
//         newInvalidFields[`infant-${index}-passportCountry`] = true;
//         hasErrors = true;
//       }
//     });
//     // Add contact details validation
//     if (!formData.contactDetails.countryCode) {
//       newInvalidFields["contact-countryCode"] = true;
//       hasErrors = true;
//     }
//     if (!formData.contactDetails.phoneNumber) {
//       newInvalidFields["contact-phoneNumber"] = true;
//       hasErrors = true;
//     }
//     if (!formData.contactDetails.email) {
//       newInvalidFields["contact-email"] = true;
//       hasErrors = true;
//     } else {
//       // Basic email validation
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(formData.contactDetails.email)) {
//         newInvalidFields["contact-email"] = true;
//         hasErrors = true;
//       }
//     }
//     // Add payment field validation
//     if (paymentMethod === "Debit/Credit") {
//       if (!paymentFields.cardholderName) {
//         newInvalidFields["payment-cardholderName"] = true;
//         hasErrors = true;
//       }
//       if (!paymentFields.cardNumber) {
//         newInvalidFields["payment-cardNumber"] = true;
//         hasErrors = true;
//       }
//       if (!paymentFields.cardExpiry) {
//         newInvalidFields["payment-cardExpiry"] = true;
//         hasErrors = true;
//       }
//       if (!paymentFields.cvc) {
//         newInvalidFields["payment-cvc"] = true;
//         hasErrors = true;
//       }
//     }

//     // If there are errors, set the invalid fields state and return
//     if (hasErrors) {
//       setInvalidFields(newInvalidFields);
//       return; // Prevent form submission
//     }

//     setIsBookingLoading(true);

//     const travelersInfo = [
//       ...formData.adults.map((adult) => ({
//         PassengerType: "AD",
//         Gender: adult.gender?.value || "",
//         PassengerTitle: adult.title?.value || "",
//         PassengerFirstName: adult.firstName || "",
//         PassengerLastName: adult.lastName || "",
//         DateOfBirth: adult.dateOfBirth
//           ? adult.dateOfBirth.toISOString().split("T")[0]
//           : "",
//         PassportNumber: adult.passportNumber || "",
//         PassportExpiryDate: adult.passportExpiryDate
//           ? adult.passportExpiryDate.toISOString().split("T")[0]
//           : "",
//         PassportCountry: adult.passportCountry?.value || "",
//         PassengerNationality: adult.nationality?.value || "",
//         NationalID: adult.nationality?.value || "",
//       })),
//       ...formData.children.map((child) => ({
//         PassengerType: "CD",
//         Gender: child.gender?.value || "",
//         PassengerTitle: child.title?.value || "",
//         PassengerFirstName: child.firstName || "",
//         PassengerLastName: child.lastName || "",
//         DateOfBirth: child.dateOfBirth
//           ? child.dateOfBirth.toISOString().split("T")[0]
//           : "",
//         PassportNumber: child.passportNumber || "",
//         PassportExpiryDate: child.passportExpiryDate
//           ? child.passportExpiryDate.toISOString().split("T")[0]
//           : "",
//         PassportCountry: child.passportCountry?.value || "",
//         PassengerNationality: child.nationality?.value || "",
//         NationalID: child.nationality?.value || "",
//       })),
//       ...formData.infants.map((infant) => ({
//         PassengerType: "IN",
//         Gender: infant.gender?.value || "",
//         PassengerTitle: infant.title?.value || "",
//         PassengerFirstName: infant.firstName || "",
//         PassengerLastName: infant.lastName || "",
//         DateOfBirth: infant.dateOfBirth
//           ? infant.dateOfBirth.toISOString().split("T")[0]
//           : "",
//         PassportNumber: infant.passportNumber || "",
//         PassportExpiryDate: infant.passportExpiryDate
//           ? infant.passportExpiryDate.toISOString().split("T")[0]
//           : "",
//         PassportCountry: infant.passportCountry?.value || "",
//         PassengerNationality: infant.nationality?.value || "",
//         NationalID: infant.nationality?.value || "",
//       })),
//     ];

//     // Update newBookingData here
//     newBookingDataRef.current = {
//       search_id: flightData.search_id, // Add this line
//       TravelersInfo: travelersInfo,
//       CountryCode: formData.contactDetails.countryCode || "",
//       AreaCode: formData.contactDetails.areaCode || "",
//       PhoneNumber: formData.contactDetails.phoneNumber || "",
//       Email: formData.contactDetails.email || "",
//       PostCode: formData.contactDetails.postalCode || "",
//     };
//     try {
//       // Check if marketed_by is "WebFare" and hit ancillary services API
//       if (flightData.marketed_by === "WebFare") {
//         const ancillaryResponse = await axios.post(
//           `${apiBaseUrl}flight/ancillaryServices/`,
//           { search_id: newBookingDataRef.current.search_id }
//         );

//         console.log("Ancillary services response:", ancillaryResponse.data);

//         if (ancillaryResponse.status === 200) {
//           console.log(
//             "Ancillary services API call was successful. Response data:",
//             ancillaryResponse.data.data
//           );

//           // Access the data property of the response to get the array
//           const ancillaryData = ancillaryResponse.data.data; // Access the 'data' property
//           // Map the options using the updated function
//           const { baggageOptions, mealOptions } =
//             mapAncillaryOptions(ancillaryData);

//           // Set the options in state
//           setBaggageOptions(baggageOptions);
//           setMealOptions(mealOptions);
//           setShowAncillaryPopup(true);
//           return;
//         } else if (ancillaryResponse.status === 400) {
//           console.log(
//             "Ancillary services API call returned a 400 status. Proceeding to book flight."
//           );
//         } else {
//           console.log(
//             `Ancillary services API call returned an unexpected status: ${ancillaryResponse.status}`
//           );
//           return; // Optionally stop further execution for other statuses
//         }
//       } else if (flightData.marketed_by === "PUBLIC") {
//         console.log(
//           "Ancillary services API not called due to marketed_by being PUBLIC."
//         );
//       }

//       const response = await axios.post(
//         `${apiBaseUrl}flight/mistiflybookFlight/`,
//         newBookingDataRef.current
//       );

//       if (response.data.statusCode === 200) {
//         const order_id = response?.data?.data?.order_id;
//         // Instead of navigating directly, store the navigation data and show the modal
//         setNavigationData({
//           order_id,
//           bookingResponse: response.data,
//           flightData: flightData,
//           repricingData: repricingData,
//         });
//         setBookingPopUp(true);
//       } else {
//         setErrorMessage(
//           response.data.message ||
//             "An unexpected error occurred. Please try again."
//         );
//         setShowErrorModal(true);
//       }
//     } catch (error) {
//       console.error("Error during booking:", error);

//       // Handle Axios errors
//       if (error.response) {
//         // The request was made and the server responded with a status code
//         // that falls out of the range of 2xx
//         setErrorMessage(
//           error.response.data.message || "An error occurred during booking."
//         );
//       } else if (error.request) {
//         // The request was made but no response was received
//         setErrorMessage(
//           "No response received from the server. Please try again."
//         );
//       } else {
//         // Something happened in setting up the request that triggered an Error
//         setErrorMessage(
//           "An error occurred while processing your request. Please try again."
//         );
//       }

//       setShowErrorModal(true);
//     } finally {
//       setIsBookingLoading(false);
//     }

//     console.log(JSON.stringify(newBookingDataRef.current, null, 2));
//   };

//   const handleContactDetailsChanges = (field, data) => {
//     console.log("Field is ", field);
//     console.log("Data is", data);

//     if (field === "phone") {
//       const { value, country } = data;
//       const countryCode = `+${country.dialCode}`;
//       const phoneNumber = value.replace(country.dialCode, "");
//       console.log("Country Code is", countryCode);
//       console.log("Phone Number is is", phoneNumber);

//       setFormData((prevState) => ({
//         ...prevState,
//         contactDetails: {
//           ...prevState.contactDetails,
//           countryCode,
//           phoneNumber,
//         },
//       }));

//       // Clear validation errors for both fields
//       if (
//         invalidFields["contact-countryCode"] ||
//         invalidFields["contact-phoneNumber"]
//       ) {
//         setInvalidFields((prev) => ({
//           ...prev,
//           "contact-countryCode": false,
//           "contact-phoneNumber": false,
//         }));
//       }
//     } else {
//       // Handle other fields normally
//       setFormData((prevState) => ({
//         ...prevState,
//         contactDetails: { ...prevState.contactDetails, [field]: data },
//       }));

//       // Clear validation error for the specific field
//       if (invalidFields[`contact-${field}`]) {
//         setInvalidFields((prev) => ({
//           ...prev,
//           [`contact-${field}`]: false,
//         }));
//       }
//     }
//   };

//   // Add handler for payment field changes
//   const handlePaymentFieldChange = (field, value) => {
//     setPaymentFields((prev) => ({
//       ...prev,
//       [field]: value,
//     }));

//     // Clear validation error when user starts typing
//     if (invalidFields[`payment-${field}`]) {
//       setInvalidFields((prev) => ({
//         ...prev,
//         [`payment-${field}`]: false,
//       }));
//     }
//   };
//   const handleSkipAndCloseAncillaryPopup = async () => {
//     // Use the bookingData stored in state
//     // Close both popups
//     setShowAncillaryPopup(false);
//     if (!newBookingDataRef.current) {
//       console.error("Booking data is not defined.");
//       return;
//     }
//     setIsBookingLoading(true);

//     try {
//       // Run the API call as we are not adding ancillary services
//       const response = await axios.post(
//         `${apiBaseUrl}flight/mistiflybookFlight/`,
//         newBookingDataRef.current
//       );

//       console.log("Booking response:", response.data);

//       if (response.data.statusCode === 200) {
//         const order_id = response?.data?.data?.order_id;

//         // Instead of navigating directly, store the navigation data and show the modal
//         setNavigationData({
//           order_id,
//           bookingResponse: response.data,
//           flightData: flightData,
//           repricingData: repricingData,
//         });

//         // Show the confirmation modal
//         setBookingPopUp(true);
//       } else {
//         setErrorMessage(
//           response.data.message ||
//             "An unexpected error occurred. Please try again."
//         );
//         setShowErrorModal(true);
//       }
//     } catch (error) {
//       console.error("Error during booking:", error);
//       setErrorMessage(
//         error.response?.data.message || "An error occurred during booking."
//       );
//       setShowErrorModal(true);
//     } finally {
//       setIsBookingLoading(false); // Ensure loading state is reset
//     }
//   };
//   const handleContinue = async () => {
//     console.log("Selected Extra Services State:", selectedExtraServices);

//     const updatedTravelersInfo = newBookingDataRef.current?.TravelersInfo.map(
//       (traveler, index) => {
//         console.log(`Current traveler index: ${index}`);
//         const extraServices = selectedExtraServices[index] || [];
//         console.log(`Extra services for traveler ${index}:`, extraServices);

//         // Initialize the services array
//         traveler.ExtraServices1_1 = [];

//         if (flightData.legs) {
//           // Handle multi-leg flights (round-trip or multi-city)
//           flightData.legs.forEach((_, legIndex) => {
//             // Add baggage services for this leg
//             const selectedBaggage =
//               passengerSelections[index]?.baggage?.[legIndex];
//             if (selectedBaggage) {
//               traveler.ExtraServices1_1.push({
//                 ExtraServiceId: selectedBaggage.value,
//                 Quantity: 1,
//                 Key: "",
//               });
//             }

//             // Add meal services for this leg
//             const selectedMeal = passengerSelections[index]?.meal?.[legIndex];
//             if (selectedMeal) {
//               traveler.ExtraServices1_1.push({
//                 ExtraServiceId: selectedMeal.value,
//                 Quantity: 1,
//                 Key: "",
//               });
//             }
//           });
//         } else {
//           // Handle one-way flights (existing logic)
//           const selectedBaggage = passengerSelections[index]?.baggage;
//           if (selectedBaggage) {
//             traveler.ExtraServices1_1.push({
//               ExtraServiceId: selectedBaggage.value,
//               Quantity: 1,
//               Key: "",
//             });
//           }

//           const selectedMeal = passengerSelections[index]?.meal;
//           if (selectedMeal) {
//             traveler.ExtraServices1_1.push({
//               ExtraServiceId: selectedMeal.value,
//               Quantity: 1,
//               Key: "",
//             });
//           }
//         }

//         return traveler;
//       }
//     );

//     console.log("Updated Travelers Info:", updatedTravelersInfo);

//     const finalBookingData = {
//       ...newBookingDataRef.current,
//       TravelersInfo: updatedTravelersInfo,
//     };

//     console.log("Final Booking Data:", finalBookingData);
//     setIsBookingLoading(true);

//     try {
//       setShowAncillaryPopup(false);
//       const response = await axios.post(
//         `${apiBaseUrl}flight/mistiflybookFlight/`,
//         finalBookingData
//       );

//       console.log("Booking response:", response.data);

//       if (response.data.statusCode === 200) {
//         const order_id = response?.data?.data?.order_id;
//         // Extract both baggage and meal details for each traveler
//         const ancillaryDetails = updatedTravelersInfo.map((traveler, index) => {
//           if (flightData.legs) {
//             // Get all baggage and meal selections for this passenger
//             const baggageSelections = passengerSelections[index]?.baggage || {};
//             const mealSelections = passengerSelections[index]?.meal || {};

//             return {
//               travelerName: `${traveler.PassengerFirstName} ${traveler.PassengerLastName}`,
//               baggageDetails: Object.entries(baggageSelections).map(
//                 ([legIndex, baggage]) => ({
//                   leg: parseInt(legIndex) + 1,
//                   description: baggage?.Description || "No baggage selected",
//                   price: baggage?.ServiceCost?.Amount || 0,
//                   serviceId: baggage?.value || null,
//                   behavior: baggage?.Behavior || null,
//                 })
//               ),
//               mealDetails: Object.entries(mealSelections).map(
//                 ([legIndex, meal]) => ({
//                   leg: parseInt(legIndex) + 1,
//                   description: meal?.Description || "No meal selected",
//                   price: meal?.ServiceCost?.Amount || 0,
//                   serviceId: meal?.value || null,
//                   behavior: meal?.Behavior || null,
//                 })
//               ),
//             };
//           } else {
//             // One-way flight
//             const baggage = passengerSelections[index]?.baggage || {};
//             const meal = passengerSelections[index]?.meal || {};

//             return {
//               travelerName: `${traveler.PassengerFirstName} ${traveler.PassengerLastName}`,
//               baggageDetails: [
//                 {
//                   leg: 1,
//                   description: baggage.Description || "No baggage selected",
//                   price: baggage.ServiceCost?.Amount || 0,
//                   serviceId: baggage.value || null,
//                 },
//               ],
//               mealDetails: [
//                 {
//                   leg: 1,
//                   description: meal.Description || "No meal selected",
//                   price: meal.ServiceCost?.Amount || 0,
//                   serviceId: meal.value || null,
//                 },
//               ],
//             };
//           }
//         });

//         // Store all data in navigationData
//         setNavigationData({
//           order_id,
//           bookingResponse: response.data,
//           flightData: flightData,
//           repricingData: repricingData,
//           baggageDetails: ancillaryDetails.map(
//             (detail) => detail.baggageDetails
//           ),
//           mealDetails: ancillaryDetails.map((detail) => detail.mealDetails),
//         });

//         // Show the confirmation modal
//         setBookingPopUp(true);

//         // Debug logs
//         console.log("Sending to payment page:");
//         console.log("Flight Type:", flightData.legs ? "Multi-leg" : "One-way");
//         console.log("Ancillary Details:", ancillaryDetails);
//       } else {
//         setErrorMessage(
//           response.data.message ||
//             "An unexpected error occurred. Please try again."
//         );
//         setShowErrorModal(true);
//       }
//     } catch (error) {
//       console.error("Error during booking:", error);
//       setErrorMessage(
//         error.response?.data.message || "An error occurred during booking."
//       );
//       setShowErrorModal(true);
//     } finally {
//       setIsBookingLoading(false);
//     }
//   };

//   // Add this new handler for closing the popup
//   const handleCloseAncillaryPopup = () => {
//     setShowAncillaryPopup(false);
//   };
//   const handleErrorCloseModal = () => {
//     setShowErrorModal(false);
//   };
//   const [showAncillaryPopup, setShowAncillaryPopup] = useState(false);
//   const [showBaggagePopup, setShowBaggagePopup] = useState(false);

//   const handleContinueToAddOns = () => {
//     setShowAncillaryPopup(false);
//     setShowBaggagePopup(true);
//   };
//   const handleContinueClick = () => {
//     // Close the modal
//     setBookingPopUp(false);

//     // Create navigation state object with required fields
//     const navigationState = {
//       bookingResponse: navigationData.bookingResponse,
//       flightData: navigationData.flightData,
//       repricingData: navigationData.repricingData,
//     };

//     // Only add ancillary details if they exist
//     if (navigationData.baggageDetails && navigationData.mealDetails) {
//       navigationState.baggageDetails = navigationData.baggageDetails;
//       navigationState.mealDetails = navigationData.mealDetails;
//     }

//     // Navigate to payment page
//     navigate(`/FlightPaymentDetails/${navigationData.order_id}`, {
//       state: navigationState,
//     });
//   };
//   const handleCloseBaggagePopup = () => {
//     setShowBaggagePopup(false);
//   };
//   // Add this state at the top of your component
//   const [activeTab, setActiveTab] = useState("seats");
//   // Add this function near your other state management code
//   const handleTabClick = (tabName) => {
//     // Store the current passenger index in the previous tab
//     const lastTabState = {
//       tab: activeTab,
//       passengerIndex: currentPassengerIndex,
//     };

//     // If we've visited this tab before, restore the passenger index
//     if (tabStates[tabName]) {
//       setCurrentPassengerIndex(tabStates[tabName]);
//     }

//     // Update active tab
//     setActiveTab(tabName);

//     // Save the state for the tab we're leaving
//     setTabStates((prev) => ({
//       ...prev,
//       [lastTabState.tab]: lastTabState.passengerIndex,
//     }));
//   };

//   // Add this state at the top of your component
//   const [tabStates, setTabStates] = useState({
//     seats: 1,
//     baggage: 1,
//     meal: 1,
//     insurance: 1,
//     guide: 1,
//   });

//   // Update the states at the top
//   const [selectedSeats, setSelectedSeats] = useState([]); // For tracking selected seats
//   const [showSeatPopup, setShowSeatPopup] = useState(false);
//   const [selectedSeatDetails, setSelectedSeatDetails] = useState(null); // Add this for popup details

//   // Add these calculations near the top of your component
//   const totalTravelers =
//     travelers.adults + travelers.children + travelers.infants;
//   const [currentPassengerIndex, setCurrentPassengerIndex] = useState(1);
//   // Update the Next Passenger button handler
//   // Define the tab order
//   const tabOrder = ["seats", "baggage", "meal", "insurance", "guide"];

//   const handleSeatClick = (seatDetails) => {
//     // Remove any existing seat selection for current passenger
//     const updatedSeats = selectedSeats.filter(
//       (seat) => seat.passengerId !== currentPassengerIndex
//     );

//     // Add new seat selection
//     const newSelection = {
//       row: seatDetails.row - 10,
//       col: ["A", "B", "C", "D", "E", "F", "H", "I", "K"].indexOf(
//         seatDetails.col
//       ),
//       passengerId: currentPassengerIndex,
//       seatId: seatDetails.seatNumber,
//     };

//     setSelectedSeats([...updatedSeats, newSelection]);

//     // Update passenger selections
//     setPassengerSelections((prev) => {
//       const newSelections = [...prev];
//       newSelections[currentPassengerIndex - 1] = {
//         ...newSelections[currentPassengerIndex - 1],
//         seat: {
//           ...seatDetails,
//           passengerIndex: currentPassengerIndex,
//         },
//       };
//       return newSelections;
//     });
//   };

//   const [selectedExtraServices, setSelectedExtraServices] = useState({}); // Track selected extra services
//   const handleExtraServiceSelection = (passengerIndex, serviceId) => {
//     // Adjust the passengerIndex to be zero-based if necessary
//     const adjustedIndex = passengerIndex - 1; // Assuming passengerIndex starts from 1

//     setSelectedExtraServices((prev) => {
//       const currentServices = prev[adjustedIndex] || [];
//       const newServices = currentServices.includes(serviceId)
//         ? currentServices.filter((id) => id !== serviceId)
//         : [...currentServices, serviceId];

//       console.log(
//         `Updated extra services for passenger ${adjustedIndex}:`,
//         newServices
//       ); // Log the updated services
//       return {
//         ...prev,
//         [adjustedIndex]: newServices,
//       };
//     });
//   };

//   // Add these states to track selections for each passenger
//   const [passengerSelections, setPassengerSelections] = useState(
//     Array(totalTravelers).fill({
//       seat: null,
//       baggage: flightData.legs ? {} : null, // Use an object for multi-leg flights
//       meal: flightData.legs ? {} : null, // Use an object for multi-leg flights
//       insurance: false,
//       guide: false,
//     })
//   );

//   // Update the handleNextPassenger function
//   const handleNextPassenger = () => {
//     if (currentPassengerIndex < totalTravelers) {
//       // If not the last passenger, move to next passenger
//       setCurrentPassengerIndex((prev) => prev + 1);
//     } else {
//       // If last passenger, find current tab index
//       const currentTabIndex = tabOrder.indexOf(activeTab);

//       // If not the last tab, move to next tab and reset passenger count
//       if (currentTabIndex < tabOrder.length - 1) {
//         setActiveTab(tabOrder[currentTabIndex + 1]);
//         setCurrentPassengerIndex(1);
//       }
//     }
//   };

//   // Add this new function near your other handlers
//   const handlePreviousPassenger = () => {
//     if (currentPassengerIndex > 1) {
//       // If not the first passenger, move to previous passenger
//       setCurrentPassengerIndex((prev) => prev - 1);
//     } else {
//       // If first passenger, find current tab index
//       const currentTabIndex = tabOrder.indexOf(activeTab);

//       // If not the first tab, move to previous tab and set passenger to last
//       if (currentTabIndex > 0) {
//         setActiveTab(tabOrder[currentTabIndex - 1]);
//         setCurrentPassengerIndex(totalTravelers);
//       }
//     }
//   };

//   // Update the baggage selection handler to handle both one-way and multi-leg flights
//   const handleBaggageSelection = (selectedBaggage, legIndex) => {
//     setPassengerSelections((prev) => {
//       const newSelections = [...prev];
//       const currentPassenger = { ...newSelections[currentPassengerIndex - 1] };

//       if (typeof legIndex !== "undefined") {
//         // For round-trip or multi-city flights
//         currentPassenger.baggage = {
//           ...currentPassenger.baggage,
//           [legIndex]: selectedBaggage,
//         };
//       } else {
//         // For one-way flights (maintain existing behavior)
//         currentPassenger.baggage = selectedBaggage;
//       }

//       newSelections[currentPassengerIndex - 1] = currentPassenger;
//       return newSelections;
//     });
//   };

//   // Update the meal selection handler to handle both one-way and multi-leg flights
//   const handleMealSelection = (selectedMeal, legIndex) => {
//     setPassengerSelections((prev) => {
//       const newSelections = [...prev];
//       const currentPassenger = { ...newSelections[currentPassengerIndex - 1] };

//       if (typeof legIndex !== "undefined") {
//         // For round-trip or multi-city flights
//         currentPassenger.meal = {
//           ...currentPassenger.meal,
//           [legIndex]: selectedMeal,
//         };
//       } else {
//         // For one-way flights (maintain existing behavior)
//         currentPassenger.meal = selectedMeal;
//       }

//       newSelections[currentPassengerIndex - 1] = currentPassenger;
//       return newSelections;
//     });
//   };

//   // Update the insurance selection handler
//   const handleInsuranceSelection = () => {
//     setPassengerSelections((prev) => {
//       const newSelections = [...prev];
//       newSelections[currentPassengerIndex - 1] = {
//         ...newSelections[currentPassengerIndex - 1],
//         insurance: !newSelections[currentPassengerIndex - 1].insurance,
//       };
//       return newSelections;
//     });
//   };

//   // Update the guide selection handler
//   const handleGuideSelection = () => {
//     setPassengerSelections((prev) => {
//       const newSelections = [...prev];
//       newSelections[currentPassengerIndex - 1] = {
//         ...newSelections[currentPassengerIndex - 1],
//         guide: !newSelections[currentPassengerIndex - 1].guide,
//       };
//       return newSelections;
//     });
//   };
//   const getSeatLocation = (col) => {
//     if (["A", "B", "C"].includes(col)) return "Left";
//     if (["D", "E", "F"].includes(col)) return "Center";
//     if (["H", "I", "K"].includes(col)) return "Right";
//     return "";
//   };
//   // Add this helper function near the top of your component
//   const getPassengerTypeAndNumber = (currentIndex) => {
//     let adultCount = 0;
//     let childCount = 0;
//     let infantCount = 0;
//     let currentCount = 0;

//     // Count through all passengers until we reach the current index
//     for (let i = 1; i <= currentIndex; i++) {
//       currentCount++;
//       if (currentCount <= travelers.adults) {
//         adultCount++;
//       } else if (currentCount <= travelers.adults + travelers.children) {
//         childCount++;
//       } else {
//         infantCount++;
//       }
//     }

//     // Determine which type of passenger we're currently on
//     if (currentCount <= travelers.adults) {
//       return `Adult ${adultCount}`;
//     } else if (currentCount <= travelers.adults + travelers.children) {
//       return `Child ${childCount}`;
//     } else {
//       return `Infant ${infantCount}`;
//     }
//   };
//   // Add this helper function to check if current passenger is an infant
//   const isCurrentPassengerInfant = (index) => {
//     const totalAdultsAndChildren = travelers.adults + travelers.children;
//     return index > totalAdultsAndChildren;
//   };
//   const [paymentMethod, setPaymentMethod] = useState("Debit/Credit");

//   const handlePaymentMethodChange = (method) => {
//     setPaymentMethod(method);
//   };

//   return (
//     <>
//       <main className="flightBookingDetails-page">
//         <section className="flightBookingDetailsPage">
//           <header className="headernav">
//             <Navbar />
//           </header>
//           <div className="flightBookingDetailsNavBorder"></div>
//           <div className="flightBookingDetailsPageMain">
//             <div className="flightsListingPageHead"></div>
//           </div>
//         </section>
//         {showErrorModal && (
//           <div className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}>
//             <div className="modal-content11">
//               <button className="modal-close11" onClick={handleErrorCloseModal}>
//                 <i className="fas fa-times"></i>
//               </button>
//               <img
//                 src="/sessionExpired.png"
//                 alt="Clock icon"
//                 className="modal-icon"
//               />
//               <h2>{errorMessage}</h2>
//             </div>
//           </div>
//         )}
//         {showAncillaryPopup && (
//           <div
//             className={`modal-overlay1 ${showAncillaryPopup ? "active" : ""}`}
//           >
//             <div className="modal-content11 ancillaryModalContent">
//               <button
//                 className="modal-close11"
//                 onClick={handleCloseAncillaryPopup}
//               >
//                 <i className="fas fa-times"></i>
//               </button>
//               <img
//                 src="/Ancillary.png"
//                 alt="Clock icon"
//                 className="modal-icon"
//               />
//               <h2>Choose seats and add-ons</h2>
//               <p>
//                 You can choose your seats,extra luggage,travel insurance,airport
//                 lounges access and more.
//               </p>
//               <div className="ancillaryModalButtons">
//                 <button onClick={handleContinueToAddOns}>Continue</button>
//                 <a type="button" onClick={handleSkipAndCloseAncillaryPopup}>
//                   Skip
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}
//         {bookingPopup && (
//           <div className={`modal-overlay1 ${bookingPopup ? "active" : ""}`}>
//             <div className="modal-content11 ancillaryModalContent">
//               <button className="modal-close11" onClick={handleContinueClick}>
//                 <i className="fas fa-times"></i>
//               </button>
//               <div className="modal-body BookingConfirmModalBody">
//                 <Lottie animationData={bookingSuccess} loop autoplay />
//                 <div className="BookingSuccessFlight">
//                   <h2>Booking Success!</h2>
//                   <p>Enjoy your trip</p>
//                 </div>
//                 <div className="BookingConfirmedFlight">
//                   <h4>
//                     Your trip{" "}
//                     {flightData.segments
//                       ? `${flightData.segments[0].origin} to ${
//                           flightData.segments[flightData.segments.length - 1]
//                             .destination
//                         }`
//                       : `${flightData.legs[0][0].origin} to ${
//                           flightData.legs[flightData.legs.length - 1][
//                             flightData.legs[flightData.legs.length - 1].length -
//                               1
//                           ].destination
//                         }`}{" "}
//                     is confirmed.
//                   </h4>
//                   <p>
//                     Your ticket might take up to 8 hours to issue so check your
//                     email for details.
//                   </p>
//                   <button onClick={handleContinueClick}>Continue</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//         {/* Add the new Baggage popup */}
//         {showBaggagePopup && (
//           <div
//             className={`modal-overlay1 ancillaryOverlay ${
//               showBaggagePopup ? "active" : ""
//             }`}
//           >
//             <div className="modal-content1 ancillaryModalContent AncillaryServicesContent">
//               <button
//                 className="modal-close1 ancillaryCloseButton"
//                 onClick={handleCloseBaggagePopup}
//               >
//                 <i className="fas fa-times"></i>
//               </button>
//               <div className="baggage-selection-content">
//                 <div className="flight-header">
//                   <div className="flight-info">
//                     {/* Determine flight type and display accordingly */}
//                     {flightData.segments ? (
//                       <>
//                         <h4>One-Way</h4>
//                         <h3>{`${flightData.segments[0].origin} to ${
//                           flightData.segments[flightData.segments.length - 1]
//                             .destination
//                         }`}</h3>
//                       </>
//                     ) : (
//                       <>
//                         <h4>
//                           {flightData.legs.length === 2
//                             ? "Round Trip"
//                             : "Multi City"}
//                         </h4>
//                         <h3>{`${flightData.legs[0][0].origin} to ${
//                           flightData.legs[flightData.legs.length - 1][
//                             flightData.legs[flightData.legs.length - 1].length -
//                               1
//                           ].destination
//                         }`}</h3>
//                       </>
//                     )}
//                     <p>
//                       {formatDate(
//                         flightData.segments
//                           ? flightData.segments[0].departure_date
//                           : flightData.legs[0][0].departure_date
//                       )}
//                     </p>
//                   </div>
//                   <div className="price-info">
//                     <h3>{`USD ${currentTotalFare.toFixed(2)}`}</h3>

//                     {/* Assuming flightData.price holds the price */}
//                     <p>Price for 1 Person</p>
//                   </div>
//                 </div>
//                 <div className="flightDetailFormBorder"></div>
//                 <div className="ancillary-tabs-wrapper">
//                   <div className="add-on-tabs">
//                     <button
//                       className={activeTab === "seats" ? "active" : ""}
//                       onClick={() => handleTabClick("seats")}
//                     >
//                       Seat Selection
//                     </button>
//                     <button
//                       className={activeTab === "baggage" ? "active" : ""}
//                       onClick={() => handleTabClick("baggage")}
//                     >
//                       Extra Baggage
//                     </button>
//                     <button
//                       className={activeTab === "meal" ? "active" : ""}
//                       onClick={() => handleTabClick("meal")}
//                     >
//                       Meal Selection
//                     </button>
//                     <button
//                       className={activeTab === "insurance" ? "active" : ""}
//                       onClick={() => handleTabClick("insurance")}
//                     >
//                       Travel Insurance
//                     </button>
//                     <button
//                       className={activeTab === "guide" ? "active" : ""}
//                       onClick={() => handleTabClick("guide")}
//                     >
//                       Tour Guide
//                     </button>
//                   </div>
//                 </div>
//                 <div className="ancillary-content-wrapper">
//                   {activeTab === "seats" && (
//                     <div className="seat-selection-details">
//                       <div className="baggage-header">
//                         <h3>
//                           Seat Selection for{" "}
//                           {getPassengerTypeAndNumber(currentPassengerIndex)}
//                         </h3>
//                         {currentPassengerIndex} of {totalTravelers} Passenger
//                         {totalTravelers > 1 ? "s" : ""}
//                       </div>
//                       <div className="flightDetailFormBorder"></div>
//                       <div className="seat-allowance">
//                         <div className="seat-map-container">
//                           <div className="seat-map-labels">
//                             <div className="column-labels">
//                               {[
//                                 "A",
//                                 "B",
//                                 "C",
//                                 "D",
//                                 "E",
//                                 "F",
//                                 "H",
//                                 "I",
//                                 "K",
//                               ].map((col) => (
//                                 <span key={col}>{col}</span>
//                               ))}
//                             </div>

//                             <div className="seat-grid">
//                               {[...Array(9)].map((_, rowIndex) => (
//                                 <div key={rowIndex} className="seat-row">
//                                   <span className="row-number">
//                                     {rowIndex + 10}
//                                   </span>
//                                   {[...Array(9)].map((_, colIndex) => {
//                                     const isOccupied = (colIndex + 1) % 3 === 0;
//                                     const seatCol = [
//                                       "A",
//                                       "B",
//                                       "C",
//                                       "D",
//                                       "E",
//                                       "F",
//                                       "H",
//                                       "I",
//                                       "K",
//                                     ][colIndex];
//                                     const seatNumber = `${
//                                       rowIndex + 10
//                                     }${seatCol}`;

//                                     // Check if this seat is selected by current passenger
//                                     const isSelected = selectedSeats.some(
//                                       (seat) =>
//                                         seat.passengerId ===
//                                           currentPassengerIndex &&
//                                         seat.seatId === seatNumber
//                                     );

//                                     // Check if seat is selected by other passengers
//                                     const isSelectedByOther =
//                                       selectedSeats.some(
//                                         (seat) =>
//                                           seat.passengerId !==
//                                             currentPassengerIndex &&
//                                           seat.seatId === seatNumber
//                                       );
//                                     return (
//                                       <button
//                                         key={colIndex}
//                                         className={`seat ${
//                                           isSelected ? "selected" : ""
//                                         } ${
//                                           isSelectedByOther ? "occupied" : ""
//                                         }`}
//                                         onClick={() => {
//                                           if (
//                                             !isOccupied &&
//                                             !isSelectedByOther
//                                           ) {
//                                             setSelectedSeatDetails({
//                                               seatNumber,
//                                               price: 12,
//                                               location:
//                                                 getSeatLocation(seatCol),
//                                               row: rowIndex + 10,
//                                               col: seatCol,
//                                             });
//                                             setShowSeatPopup(true);
//                                           }
//                                         }}
//                                         disabled={
//                                           isOccupied || isSelectedByOther
//                                         }
//                                       >
//                                         <img
//                                           src={
//                                             isSelected
//                                               ? isCurrentPassengerInfant(
//                                                   currentPassengerIndex
//                                                 )
//                                                 ? "/craddle.png"
//                                                 : "/selected-seat.png"
//                                               : isOccupied || isSelectedByOther
//                                               ? "/occupied-seat.png"
//                                               : "/available-seat.png"
//                                           }
//                                           alt="seat"
//                                         />
//                                       </button>
//                                     );
//                                   })}
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                           <div className="seat-legend">
//                             <div className="legend-item">
//                               <img src="/available-seat.png" alt="Available" />
//                               <span>Available</span>
//                             </div>
//                             <div className="legend-item">
//                               <img src="/selected-seat.png" alt="Selected" />
//                               <span>Selected</span>
//                             </div>
//                             <div className="legend-item">
//                               <img src="/occupied-seat.png" alt="Occupied" />
//                               <span>Occupied</span>
//                             </div>
//                             <div className="legend-item">
//                               <img src="/craddle.png" alt="Craddle" />
//                               <span>Bassinet/Cradle</span>
//                             </div>
//                           </div>
//                           {/* Add the popup inside the seat map container */}
//                           {showSeatPopup && selectedSeatDetails && (
//                             <div className="modal-overlay2 active">
//                               <div className="seat-selection-popup">
//                                 <button
//                                   className="seatSelectionCloseButton"
//                                   onClick={() => setShowSeatPopup(false)}
//                                 >
//                                   <i className="fas fa-times"></i>
//                                 </button>
//                                 <h3>
//                                   {selectedSeatDetails.seatNumber}{" "}
//                                   {selectedSeatDetails.location}, $
//                                   {selectedSeatDetails.price}
//                                 </h3>
//                                 <div className="seat-detailsPopup">
//                                   <p>In the {selectedSeatDetails.location}</p>
//                                   <p>
//                                     Non-refundable if your travel plans change
//                                   </p>
//                                   <p>Over the wing</p>
//                                 </div>
//                                 <button
//                                   className="select-seat-btn"
//                                   onClick={() => {
//                                     handleSeatClick(selectedSeatDetails);
//                                     setShowSeatPopup(false);
//                                   }}
//                                 >
//                                   Select this seat
//                                 </button>
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "baggage" && (
//                     <div className="baggage-details">
//                       <div className="baggage-header">
//                         <h3>
//                           Extra Baggage for{" "}
//                           {getPassengerTypeAndNumber(currentPassengerIndex)}
//                         </h3>
//                         <p>
//                           {currentPassengerIndex} of {totalTravelers} Passenger
//                           {totalTravelers > 1 ? "s" : ""}
//                         </p>
//                       </div>
//                       <div className="flightDetailFormBorder"></div>

//                       {/* Render baggage selection for each leg of the journey */}
//                       {flightData.legs ? (
//                         // Round-trip or Multi-city
//                         flightData.legs.map((leg, legIndex) => (
//                           <div key={legIndex} className="baggageLegContainer">
//                             <div className="baggageLegHeader">
//                               <p>
//                                 For {`${leg[0].origin} `}
//                                 <i className="fa-solid fa-arrow-right"></i>
//                                 {` ${leg[leg.length - 1].destination}`}
//                               </p>
//                             </div>

//                             <div className="baggage-allowance">
//                               <h4>
//                                 Free Baggage Allowance: <span>30kg</span>
//                               </h4>
//                               <p>
//                                 In addition to your free baggage allowance
//                                 excess baggage must be purchased in advance.
//                                 Choose the amount of excess baggage you want to
//                                 take.
//                               </p>
//                             </div>

//                             <div className="baggage-selection">
//                               <div className="passengersBaggageContainer">
//                                 <Select
//                                   required
//                                   value={
//                                     passengerSelections[
//                                       currentPassengerIndex - 1
//                                     ]?.baggage?.[legIndex] || null
//                                   }
//                                   onChange={(selected) => {
//                                     handleBaggageSelection(selected, legIndex);
//                                     handleExtraServiceSelection(
//                                       currentPassengerIndex,
//                                       selected.value,
//                                       legIndex
//                                     );
//                                   }}
//                                   options={getDirectionalBaggageOptions(
//                                     baggageOptions,
//                                     flightData.legs?.length === 2
//                                       ? "roundTrip"
//                                       : flightData.legs?.length > 2
//                                       ? "multiCity"
//                                       : "oneWay",
//                                     legIndex
//                                   )}
//                                   className="passengersSelect passengersSelectBaggageTrip"
//                                   placeholder="Select Extra Baggage"
//                                 />
//                                 <img
//                                   src="/suitcasebag.png"
//                                   className="passengersNationality"
//                                   alt="passengersNationality"
//                                 />
//                               </div>
//                               <div className="baggage-selectionPrice">
//                                 <h3>
//                                   {passengerSelections[
//                                     currentPassengerIndex - 1
//                                   ]?.baggage?.[legIndex]
//                                     ? `USD ${
//                                         passengerSelections[
//                                           currentPassengerIndex - 1
//                                         ].baggage[legIndex].ServiceCost.Amount
//                                       }`
//                                     : "USD 0"}
//                                 </h3>
//                                 <p>
//                                   {passengerSelections[
//                                     currentPassengerIndex - 1
//                                   ]?.baggage?.[legIndex]
//                                     ? `Price for ${
//                                         passengerSelections[
//                                           currentPassengerIndex - 1
//                                         ].baggage[legIndex].Description
//                                       }`
//                                     : "No extra baggage selected"}
//                                 </p>
//                               </div>
//                             </div>
//                             {legIndex < flightData.legs.length - 1 && (
//                               <div className="flightDetailFormBorder"></div>
//                             )}
//                           </div>
//                         ))
//                       ) : (
//                         // One-way flight
//                         <>
//                           <div className="baggage-allowance">
//                             <h4>
//                               Free Baggage Allowance: <span>30kg</span>
//                             </h4>
//                             <p>
//                               In addition to your free baggage allowance excess
//                               baggage must be purchased in advance. Choose the
//                               amount of excess baggage you want to take.
//                             </p>
//                           </div>

//                           <div className="baggage-selection">
//                             <div className="passengersBaggageContainer">
//                               <Select
//                                 required
//                                 value={
//                                   passengerSelections[currentPassengerIndex - 1]
//                                     ?.baggage || null
//                                 }
//                                 onChange={(selected) => {
//                                   handleBaggageSelection(selected);
//                                   handleExtraServiceSelection(
//                                     currentPassengerIndex,
//                                     selected.value
//                                   );
//                                 }}
//                                 options={getDirectionalBaggageOptions(
//                                   baggageOptions,
//                                   "oneWay",
//                                   0
//                                 )}
//                                 className="passengersSelect passengersSelectBaggageTrip"
//                                 placeholder="Select Extra Baggage"
//                               />
//                               <img
//                                 src="/suitcasebag.png"
//                                 className="passengersNationality"
//                                 alt="passengersNationality"
//                               />
//                             </div>
//                             <div className="baggage-selectionPrice">
//                               <h3>
//                                 {passengerSelections[currentPassengerIndex - 1]
//                                   ?.baggage
//                                   ? `USD ${
//                                       passengerSelections[
//                                         currentPassengerIndex - 1
//                                       ].baggage.ServiceCost.Amount
//                                     }`
//                                   : "USD 0"}
//                               </h3>
//                               <p>
//                                 {passengerSelections[currentPassengerIndex - 1]
//                                   ?.baggage
//                                   ? `Price for ${
//                                       passengerSelections[
//                                         currentPassengerIndex - 1
//                                       ].baggage.Description
//                                     }`
//                                   : "No extra baggage selected"}
//                               </p>
//                             </div>
//                           </div>
//                         </>
//                       )}
//                     </div>
//                   )}
//                   {activeTab === "meal" && (
//                     <div className="baggage-details">
//                       <div className="baggage-header">
//                         <h3>
//                           Meal Selection for{" "}
//                           {getPassengerTypeAndNumber(currentPassengerIndex)}
//                         </h3>
//                         <p>
//                           {currentPassengerIndex} of {totalTravelers} Passenger
//                           {totalTravelers > 1 ? "s" : ""}
//                         </p>
//                       </div>
//                       <div className="flightDetailFormBorder"></div>

//                       {/* Render meal selection for each leg of the journey */}
//                       {flightData.legs ? (
//                         // Round-trip or Multi-city
//                         flightData.legs.map((leg, legIndex) => (
//                           <div key={legIndex} className="baggageLegContainer">
//                             <div className="baggageLegHeader">
//                               <p>
//                                 For {`${leg[0].origin} `}
//                                 <i className="fa-solid fa-arrow-right"></i>
//                                 {` ${leg[leg.length - 1].destination}`}
//                               </p>
//                             </div>

//                             <div className="baggage-allowance">
//                               <h4>
//                                 Choose Your <span>Meal</span>
//                               </h4>
//                               <p>
//                                 In addition to your ticket, pre-select your meal
//                                 to enjoy onboard. Choose from a variety of
//                                 delicious options tailored to your preferences
//                                 and dietary needs
//                               </p>
//                             </div>

//                             <div className="baggage-selection">
//                               <div className="passengersBaggageContainer">
//                                 <Select
//                                   required
//                                   value={
//                                     passengerSelections[
//                                       currentPassengerIndex - 1
//                                     ]?.meal?.[legIndex] || null
//                                   }
//                                   onChange={(selected) => {
//                                     handleMealSelection(selected, legIndex);
//                                     handleExtraServiceSelection(
//                                       currentPassengerIndex,
//                                       selected.value,
//                                       legIndex
//                                     );
//                                   }}
//                                   options={getDirectionalMealOptions(
//                                     mealOptions,
//                                     flightData.legs?.length === 2
//                                       ? "roundTrip"
//                                       : flightData.legs?.length > 2
//                                       ? "multiCity"
//                                       : "oneWay",
//                                     legIndex
//                                   )}
//                                   className="passengersSelect passengersSelectBaggageTrip"
//                                   placeholder="Choose Meal"
//                                 />
//                                 <img
//                                   src="/meal.png"
//                                   className="passengersNationality"
//                                   alt="passengersNationality"
//                                 />
//                               </div>
//                               <div className="baggage-selectionPrice">
//                                 <h3>
//                                   {passengerSelections[
//                                     currentPassengerIndex - 1
//                                   ]?.meal?.[legIndex]
//                                     ? `USD ${
//                                         passengerSelections[
//                                           currentPassengerIndex - 1
//                                         ].meal[legIndex].ServiceCost.Amount
//                                       }`
//                                     : "USD 0"}
//                                 </h3>
//                                 <p>
//                                   {passengerSelections[
//                                     currentPassengerIndex - 1
//                                   ]?.meal?.[legIndex]
//                                     ? `Price for ${
//                                         passengerSelections[
//                                           currentPassengerIndex - 1
//                                         ].meal[legIndex].Description
//                                       }`
//                                     : "No meal selected"}
//                                 </p>
//                               </div>
//                             </div>
//                             {legIndex < flightData.legs.length - 1 && (
//                               <div className="flightDetailFormBorder"></div>
//                             )}
//                           </div>
//                         ))
//                       ) : (
//                         // One-way flight
//                         <>
//                           <div className="baggage-allowance">
//                             <h4>
//                               Choose Your <span>Meal</span>
//                             </h4>
//                             <p>
//                               In addition to your ticket, pre-select your meal
//                               to enjoy onboard. Choose from a variety of
//                               delicious options tailored to your preferences and
//                               dietary needs
//                             </p>
//                           </div>

//                           <div className="baggage-selection">
//                             <div className="passengersBaggageContainer">
//                               <Select
//                                 required
//                                 value={
//                                   passengerSelections[currentPassengerIndex - 1]
//                                     ?.meal || null
//                                 }
//                                 onChange={(selected) => {
//                                   handleMealSelection(selected);
//                                   handleExtraServiceSelection(
//                                     currentPassengerIndex,
//                                     selected.value
//                                   );
//                                 }}
//                                 options={getDirectionalMealOptions(
//                                   mealOptions,
//                                   "oneWay",
//                                   0
//                                 )}
//                                 className="passengersSelect passengersSelectBaggageTrip"
//                                 placeholder="Choose Meal"
//                               />
//                               <img
//                                 src="/meal.png"
//                                 className="passengersNationality"
//                                 alt="passengersNationality"
//                               />
//                             </div>
//                             <div className="baggage-selectionPrice">
//                               <h3>
//                                 {passengerSelections[currentPassengerIndex - 1]
//                                   ?.meal
//                                   ? `USD ${
//                                       passengerSelections[
//                                         currentPassengerIndex - 1
//                                       ].meal.ServiceCost.Amount
//                                     }`
//                                   : "USD 0"}
//                               </h3>
//                               <p>
//                                 {passengerSelections[currentPassengerIndex - 1]
//                                   ?.meal
//                                   ? `Price for ${
//                                       passengerSelections[
//                                         currentPassengerIndex - 1
//                                       ].meal.Description
//                                     }`
//                                   : "No meal selected"}
//                               </p>
//                             </div>
//                           </div>
//                         </>
//                       )}
//                     </div>
//                   )}

//                   {activeTab === "insurance" && (
//                     <div className="insurance-details">
//                       <div className="baggage-header">
//                         <h3>
//                           Travel Insurance for{" "}
//                           {getPassengerTypeAndNumber(currentPassengerIndex)}
//                         </h3>
//                         <p>
//                           {currentPassengerIndex} of {totalTravelers} Passenger
//                           {totalTravelers > 1 ? "s" : ""}
//                         </p>
//                       </div>
//                       <div className="flightDetailFormBorder"></div>
//                       <div className="insurance-options">
//                         <div className="insurance-main">
//                           <div className="insurance-mainLeft">
//                             <h4>Secure your travel</h4>
//                             <p>
//                               Get the best travel insurance via our platform
//                             </p>
//                           </div>
//                           <div className="insurance-mainRight">
//                             <div className="insurancemainRightPrice">
//                               <h4>USD 34</h4>
//                               <p>Price for 1 Person</p>
//                             </div>
//                             <button
//                               onClick={handleInsuranceSelection}
//                               className={
//                                 passengerSelections[currentPassengerIndex - 1]
//                                   .insurance
//                                   ? "selected"
//                                   : ""
//                               }
//                             >
//                               {passengerSelections[currentPassengerIndex - 1]
//                                 .insurance
//                                 ? "Deselect"
//                                 : "Select"}
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {activeTab === "guide" && (
//                     <div className="guide-details">
//                       <div className="baggage-header">
//                         <h3>
//                           Tour Guide for{" "}
//                           {getPassengerTypeAndNumber(currentPassengerIndex)}
//                         </h3>
//                         <p>
//                           {currentPassengerIndex} of {totalTravelers} Passenger
//                           {totalTravelers > 1 ? "s" : ""}
//                         </p>
//                       </div>
//                       <div className="flightDetailFormBorder"></div>

//                       <div className="insurance-options">
//                         <div className="insurance-main">
//                           <div className="insurance-mainLeft">
//                             <h4>Assistance at every step</h4>
//                             <p>
//                               Tour guide will meet you at the airport terminal
//                               and assist you till boarding gate upon departure.
//                             </p>
//                           </div>
//                           <div className="insurance-mainRight">
//                             <div className="insurancemainRightPrice">
//                               <h4>USD 34</h4>
//                               <p>Price for 1 Person</p>
//                             </div>
//                             <button
//                               onClick={handleGuideSelection}
//                               className={
//                                 passengerSelections[currentPassengerIndex - 1]
//                                   .guide
//                                   ? "selected"
//                                   : ""
//                               }
//                             >
//                               {passengerSelections[currentPassengerIndex - 1]
//                                 .guide
//                                 ? "Deselect"
//                                 : "Select"}
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//                 <div className="ancillary-footer">
//                   <div className="action-buttons">
//                     {currentPassengerIndex > 1 || activeTab !== tabOrder[0] ? (
//                       <button
//                         className="previousPassenger"
//                         onClick={handlePreviousPassenger}
//                       >
//                         {currentPassengerIndex === 1
//                           ? "Previous Section"
//                           : "Previous Passenger"}
//                       </button>
//                     ) : (
//                       <button onClick={handleCloseBaggagePopup}>
//                         Skip & Close
//                       </button>
//                     )}
//                     {/* // Update the button logic in the footer */}
//                     {currentPassengerIndex < totalTravelers ||
//                     activeTab !== tabOrder[tabOrder.length - 1] ? (
//                       <button
//                         className="nextPassenger"
//                         onClick={handleNextPassenger}
//                       >
//                         {currentPassengerIndex === totalTravelers
//                           ? "Next Section"
//                           : "Next Passenger"}
//                       </button>
//                     ) : (
//                       <button
//                         className="nextPassenger"
//                         onClick={handleContinue}
//                       >
//                         Continue
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         <section className="flightBookingDetailsMainpart">
//           <img
//             src="/flightListingTopLeft.png"
//             className="flightBookingDetailsTopLeft"
//             alt="flightListingTopLeft"
//           />
//           <img
//             src="/FlightBookingDetailsBottomRight.png"
//             className="flightBookingDetailssBottomRight"
//             alt="flightListingBottomRight"
//           />
//           <div className="flightBookingDetailsMain">
//             {isBookingLoading && (
//               <div className="bookTicketloadingOverlay">
//                 <Lottie animationData={flightLoader} loop autoplay />
//               </div>
//             )}
//             <div className="flightBookingDetailsSectionLeft">
//               <div className="flightBookingDetailsSectionContainer">
//                 <div className="flightBookingDetailsHeading">
//                   <h5>Booking Summary</h5>
//                 </div>
//                 <div className="flightBookingDetailsBorder"></div>
//                 {flightData.segments ? (
//                   // One-way flight (using segments)
//                   <>
//                     <div className="flightsBookingSummaryPlaceType">
//                       <h5>{`${flightData.segments[0].origin} to ${
//                         flightData.segments[flightData.segments.length - 1]
//                           .destination
//                       }`}</h5>
//                       <h6>One Way</h6>
//                     </div>
//                     <div className="flightBookingDetailsBorder"></div>
//                     <div className="flightSummaryDurationFlightName">
//                       <div className="flightSummaryDetail">
//                         <div className="flightSummaryDetailDepartDate">
//                           <h5>Departure</h5>
//                           <h6>
//                             {formatDate(flightData.segments[0].departure_date)}
//                           </h6>
//                         </div>

//                         <h4
//                           className="flightSummaryChangeFlight"
//                           onClick={() => navigate(-1)}
//                           style={{ cursor: "pointer" }}
//                         >
//                           Change Flight
//                         </h4>
//                       </div>
//                     </div>
//                     <div className="flightBookingSummaryFlightPic">
//                       <img
//                         src={`/AirlinesLogos/${flightData.segments[0].operated_by}.png`}
//                         alt={flightData.segments[0].operated_by}
//                       />
//                     </div>

//                     <div className="flightsBookingSummaryDestination">
//                       <div className="flightsBookingSummaryLocationArrival">
//                         <h5>{flightData.segments[0].origin}</h5>
//                         <p>
//                           {formatTime(flightData.segments[0].departure_time)}
//                         </p>
//                       </div>
//                       <div className="flightsBookingSummaryFlightPointsDistance">
//                         <img
//                           src="/destinationFlightPoints.png"
//                           alt="destinationFlightPoints"
//                         />
//                         <div className="flightsBookingSummaryTimeAndFlightType">
//                           <h5>{flightData.total_estimate_time}</h5>
//                           <div className="flightsBookingSummaryTypeBorder"></div>
//                           <h6>
//                             {flightData.segments.length === 1
//                               ? "Direct Flight"
//                               : `${flightData.segments.length - 1} Stop`}
//                           </h6>
//                         </div>
//                         <img
//                           src="/destinationFlightPoints.png"
//                           alt="destinationFlightPoints"
//                         />
//                       </div>
//                       <div className="flightsBookingSummaryLocationArrival">
//                         <h5>
//                           {
//                             flightData.segments[flightData.segments.length - 1]
//                               .destination
//                           }
//                         </h5>
//                         <p>
//                           {formatTime(
//                             flightData.segments[flightData.segments.length - 1]
//                               .arrival_time
//                           )}
//                         </p>
//                       </div>
//                     </div>
//                   </>
//                 ) : (
//                   // Round-trip or Multi-city flight (using legs)
//                   <>
//                     <div className="flightsBookingSummaryPlaceType">
//                       <h5>{`${flightData.legs[0][0].origin} to ${
//                         flightData.legs[flightData.legs.length - 1][
//                           flightData.legs[flightData.legs.length - 1].length - 1
//                         ].destination
//                       }`}</h5>
//                       <h6>
//                         {flightData.legs.length === 2
//                           ? "Round Trip"
//                           : "Multi City"}
//                       </h6>
//                     </div>
//                     <div className="flightBookingDetailsBorder"></div>
//                     {flightData.legs.map((leg, legIndex) => {
//                       // Calculate total time for the leg
//                       const totalMinutes = leg.reduce((total, segment) => {
//                         const [hours, minutes] = segment.total_time.split("h ");
//                         return total + parseInt(hours) * 60 + parseInt(minutes);
//                       }, 0);
//                       const totalHours = Math.floor(totalMinutes / 60);
//                       const remainingMinutes = totalMinutes % 60;
//                       const totalTime = `${totalHours}h ${remainingMinutes}m`;

//                       return (
//                         <div key={legIndex} className="flightLegSummary">
//                           <div className="flightSummaryDurationFlightName">
//                             <div className="flightSummaryDetail">
//                               <div className="flightSummaryDetailDepartDate">
//                                 <h5>
//                                   {flightData.legs.length === 2
//                                     ? legIndex === 0
//                                       ? "Departure"
//                                       : "Return"
//                                     : `Flight ${legIndex + 1}`}
//                                 </h5>
//                                 <h6>{formatDate(leg[0].departure_date)}</h6>
//                               </div>

//                               <h4
//                                 className="flightSummaryChangeFlight"
//                                 onClick={() => navigate(-1)}
//                                 style={{ cursor: "pointer" }}
//                               >
//                                 Change Flight
//                               </h4>
//                             </div>
//                           </div>
//                           <div className="flightBookingSummaryFlightPic">
//                             <img
//                               src={`/AirlinesLogos/${leg[0].operated_by}.png`}
//                               alt={leg[0].operated_by}
//                             />
//                           </div>
//                           <div className="flightsBookingSummaryDestination">
//                             <div className="flightsBookingSummaryLocationArrival">
//                               <h5>{leg[0].origin}</h5>
//                               <p>{formatTime(leg[0].departure_time)}</p>
//                             </div>
//                             <div className="flightsBookingSummaryFlightPointsDistance">
//                               <img
//                                 src="/destinationFlightPoints.png"
//                                 alt="destinationFlightPoints"
//                               />
//                               <div className="flightsBookingSummaryTimeAndFlightType">
//                                 <h5>{totalTime}</h5>
//                                 <div className="flightsBookingSummaryTypeBorder"></div>
//                                 <h6>
//                                   {leg.length === 1
//                                     ? "Direct Flight"
//                                     : `${leg.length - 1} Stop${
//                                         leg.length > 2 ? "s" : ""
//                                       }`}
//                                 </h6>
//                               </div>
//                               <img
//                                 src="/destinationFlightPoints.png"
//                                 alt="destinationFlightPoints"
//                               />
//                             </div>
//                             <div className="flightsBookingSummaryLocationArrival">
//                               <h5>{leg[leg.length - 1].destination}</h5>
//                               <p>
//                                 {formatTime(leg[leg.length - 1].arrival_time)}
//                               </p>
//                             </div>
//                           </div>
//                           {legIndex < flightData.legs.length - 1 && (
//                             <div className="flightSummaryDashedBorder"></div>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </>
//                 )}
//                 <div className="flightSummaryDashedBorder"></div>
//                 <div className="flightSummaryCheckedbaggages">
//                   <i
//                     className="fa-solid fa-suitcase-rolling"
//                     aria-hidden="true"
//                   ></i>
//                   <h5>Check-In Baggage Included</h5>
//                 </div>
//                 <div className="flightBookingDetailsBorder"></div>

//                 <div className="flightBookingDetailsPriceInformation">
//                   <h5>Price breakdown</h5>
//                 </div>
//                 <div className="flightBookingDetailsTaxesAndTotal">
//                   <div className="flightBookingDetailsOverall">
//                     <h6>{`Adult(s) x ${flightData.pax.AD}`}</h6>
//                     <h6>{`USD ${
//                       (
//                         getCurrentFare("adult")?.total * flightData.pax.AD
//                       ).toFixed(2) || "0.00"
//                     }`}</h6>
//                   </div>
//                   {flightData.pax.CD > 0 && (
//                     <div className="flightBookingDetailsOverall">
//                       <h6>{`Child(s) x ${flightData.pax.CD}`}</h6>
//                       <h6>{`USD ${
//                         (
//                           getCurrentFare("child")?.total * flightData.pax.CD
//                         ).toFixed(2) || "0.00"
//                       }`}</h6>
//                     </div>
//                   )}
//                   {flightData.pax.IN > 0 && (
//                     <div className="flightBookingDetailsOverall">
//                       <h6>{`Infant(s) x ${flightData.pax.IN}`}</h6>
//                       <h6>{`USD ${
//                         (
//                           getCurrentFare("infant")?.total * flightData.pax.IN
//                         ).toFixed(2) || "0.00"
//                       }`}</h6>
//                     </div>
//                   )}
//                   <div className="flightBookingDetailsOverall2">
//                     <h6>Total Amount</h6>
//                     <h6 className="flightBookingDetailsOverall2Total">
//                       {`USD ${calculateSubtotal().toFixed(2)}`}
//                     </h6>
//                   </div>
//                   <div className="flightBookingDetailsOverall2">
//                     <h6>Tax</h6>
//                     <h6 className="flightBookingDetailsOverall2Total">
//                       {`USD ${calculateTotalTax().toFixed(2)}`}
//                     </h6>
//                   </div>
//                   <div className="flightBookingDetailsOverall1">
//                     <h6>Total (incl. VAT)</h6>
//                     <h6 className="flightBookingDetailsOverallTotal1">
//                       {`${flightData.fare_currency} ${currentTotalFare.toFixed(
//                         2
//                       )}`}
//                     </h6>
//                   </div>
//                 </div>
//                 <div className="flightBookingDetailsBorder"></div>
//                 <div className="secureYourPayment">
//                   <h5>Secure payment with</h5>
//                   <div className="secureYourPaymentImages">
//                     <img src="/secureVisa.png" alt="secureVisa" />
//                     <img src="/secureMaster.png" alt="secureMaster" />
//                     <img src="/secureAmerican.png" alt="secureAmerican" />
//                   </div>
//                 </div>
//                 <div className="flightBookingDetailsBorder"></div>
//                 <div className="flightBookingDetailsUpgradePlan">
//                   <h2>Upgrade your plan</h2>
//                   <p>
//                     Step up to Business Class: Elevate your plan for a premium
//                     experience at a slightly higher cost
//                   </p>
//                   <h5>Price</h5>
//                   <h3>USD 1785.00</h3>
//                   <h6>+USD 20 taxes and fees In property currency: USD 129</h6>
//                   <button>Upgrade Your Plan</button>
//                 </div>
//                 <div className="flightBookingDetailsUpgradePlan">
//                   <h2>Choose Seats & Add-ons</h2>
//                   <p>
//                     You can choose your seats,extra luggage,travel
//                     insurance,airport lounges access and more.
//                   </p>
//                   <button>Choose Add-ons</button>
//                 </div>
//               </div>
//             </div>
//             <div className="flightBookingDetailsSectionRight">
//               <form onSubmit={handleSubmit}>
//                 <div className="flightBookingPassengersDetailsCard">
//                   <div className="flightBookingDetailsHeading">
//                     <h5>Passengers Details</h5>
//                   </div>
//                   <div className="flightBookingDetailsBorder"></div>
//                   {/* Render Adult Fields */}
//                   {[...Array(travelers.adults)].map((_, index) => (
//                     <div key={`adult-${index + 1}`}>
//                       <div className="flightBookingPassengersLabel">
//                         Adult {index + 1}
//                       </div>
//                       <div className="flightBookingPassengersInputs">
//                         <div className="flightBookingPassengersInputsRow">
//                           <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
//                             <Select
//                               value={formData.adults[index].title}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "title",
//                                   selectedOption
//                                 )
//                               }
//                               options={titleOptions}
//                               className={
//                                 invalidFields[`adult-${index}-title`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Mr."
//                             />
//                           </div>
//                           <input
//                             type="text"
//                             placeholder="First name"
//                             maxLength={28}
//                             className={
//                               invalidFields[`adult-${index}-firstName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "adults",
//                                 index,
//                                 "firstName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <input
//                             type="text"
//                             placeholder="Last name"
//                             maxLength={28}
//                             className={
//                               invalidFields[`adult-${index}-lastName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "adults",
//                                 index,
//                                 "lastName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div
//                           className={
//                             invalidFields[`adult-${index}-dateOfBirth`]
//                               ? "flightBookingPassengersInputsRow invalidPassenger2"
//                               : "flightBookingPassengersInputsRow"
//                           }
//                         >
//                           <div className="passengersDatepickerContainer passengersDatepickerContainer1">
//                             <DatePicker
//                               selected={formData.adults[index].dateOfBirth}
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "dateOfBirth",
//                                   date
//                                 )
//                               }
//                               placeholderText="Date of Birth"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={100}
//                               maxDate={
//                                 new Date(
//                                   new Date().setFullYear(
//                                     new Date().getFullYear() - 12
//                                   )
//                                 )
//                               }
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.adults[index].nationality}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "nationality",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`adult-${index}-nationality`]
//                                   ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
//                                   : "passengersSelect passengersSelectNationalitytip"
//                               }
//                               placeholder="Nationality"
//                             />
//                             <img
//                               src="/passengersNationality.png"
//                               className="passengersNationality"
//                               alt="passengersNationality"
//                             />
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.adults[index].gender}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "gender",
//                                   selectedOption
//                                 )
//                               }
//                               options={genderOptions}
//                               className={
//                                 invalidFields[`adult-${index}-gender`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Gender"
//                             />
//                           </div>
//                         </div>
//                         <div className="flightBookingPassengersInputsRow">
//                           <input
//                             type="text"
//                             placeholder="Passport Number"
//                             className={
//                               invalidFields[`adult-${index}-passportNumber`]
//                                 ? "passporter invalidPassenger" // Updated to include "passporter" class
//                                 : "passporter" // Default class
//                             }
//                             minLength={8}
//                             maxLength={9}
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "adults",
//                                 index,
//                                 "passportNumber",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <div
//                             className={
//                               invalidFields[`adult-${index}-passportExpiryDate`]
//                                 ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
//                                 : "passengersDatepickerContainer" // Default class
//                             }
//                           >
//                             <DatePicker
//                               selected={
//                                 formData.adults[index].passportExpiryDate
//                               }
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "passportExpiryDate",
//                                   date
//                                 )
//                               }
//                               placeholderText="Passport Expiry Date"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={11}
//                               minDate={new Date()} // This sets the minimum date to today
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.adults[index].passportCountry}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "adults",
//                                   index,
//                                   "passportCountry",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`adult-${index}-passportCountry`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Passport Country"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}

//                   {/* Render Child Fields */}
//                   {[...Array(travelers.children)].map((_, index) => (
//                     <div key={`child-${index + 1}`}>
//                       <div className="flightBookingPassengersLabel">
//                         Child {index + 1}
//                       </div>
//                       <div className="flightBookingPassengersInputs">
//                         <div className="flightBookingPassengersInputsRow">
//                           <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
//                             <Select
//                               value={formData.children[index].title}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "title",
//                                   selectedOption
//                                 )
//                               }
//                               options={titleOptions}
//                               className={
//                                 invalidFields[`child-${index}-title`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Mr."
//                             />
//                           </div>
//                           <input
//                             type="text"
//                             maxLength={28}
//                             className={
//                               invalidFields[`child-${index}-firstName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             placeholder="First name"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "children",
//                                 index,
//                                 "firstName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <input
//                             type="text"
//                             className={
//                               invalidFields[`child-${index}-lastName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             maxLength={28}
//                             placeholder="Last name"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "children",
//                                 index,
//                                 "lastName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div
//                           className={
//                             invalidFields[`child-${index}-dateOfBirth`]
//                               ? "flightBookingPassengersInputsRow invalidPassenger2"
//                               : "flightBookingPassengersInputsRow"
//                           }
//                         >
//                           <div className="passengersDatepickerContainer">
//                             <DatePicker
//                               selected={formData.children[index].dateOfBirth}
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "dateOfBirth",
//                                   date
//                                 )
//                               }
//                               placeholderText="Date of Birth"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={11}
//                               maxDate={
//                                 new Date(
//                                   new Date().setFullYear(
//                                     new Date().getFullYear() - 2
//                                   )
//                                 )
//                               }
//                               minDate={
//                                 new Date(
//                                   new Date().setFullYear(
//                                     new Date().getFullYear() - 12
//                                   )
//                                 )
//                               }
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.children[index].nationality}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "nationality",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`child-${index}-nationality`]
//                                   ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
//                                   : "passengersSelect passengersSelectNationalitytip"
//                               }
//                               placeholder="Nationality"
//                             />
//                             <img
//                               src="/passengersNationality.png"
//                               className="passengersNationality"
//                               alt="passengersNationality"
//                             />
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.children[index].gender}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "gender",
//                                   selectedOption
//                                 )
//                               }
//                               options={genderOptions}
//                               className={
//                                 invalidFields[`child-${index}-gender`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Gender"
//                             />
//                           </div>
//                         </div>
//                         <div className="flightBookingPassengersInputsRow">
//                           <input
//                             className={
//                               invalidFields[`child-${index}-passportNumber`]
//                                 ? "passporter invalidPassenger" // Updated to include "passporter" class
//                                 : "passporter" // Default class
//                             }
//                             minLength={8}
//                             maxLength={9}
//                             type="text"
//                             placeholder="Passport Number"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "children",
//                                 index,
//                                 "passportNumber",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <div
//                             className={
//                               invalidFields[`child-${index}-passportExpiryDate`]
//                                 ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
//                                 : "passengersDatepickerContainer" // Default class
//                             }
//                           >
//                             <DatePicker
//                               selected={
//                                 formData.children[index].passportExpiryDate
//                               }
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "passportExpiryDate",
//                                   date
//                                 )
//                               }
//                               placeholderText="Passport Expiry Date"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={11}
//                               minDate={new Date()}
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.children[index].passportCountry}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "children",
//                                   index,
//                                   "passportCountry",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`child-${index}-passportCountry`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Passport Country"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                   {/* Render Infant Fields */}
//                   {[...Array(travelers.infants)].map((_, index) => (
//                     <div key={`infant-${index + 1}`}>
//                       <div className="flightBookingPassengersLabel">
//                         Infant {index + 1}
//                       </div>
//                       <div className="flightBookingPassengersInputs">
//                         <div className="flightBookingPassengersInputsRow">
//                           <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
//                             <Select
//                               value={formData.infants[index].title}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "title",
//                                   selectedOption
//                                 )
//                               }
//                               options={titleOptions}
//                               className={
//                                 invalidFields[`infant-${index}-title`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Mr."
//                             />
//                           </div>
//                           <input
//                             type="text"
//                             className={
//                               invalidFields[`infant-${index}-firstName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             maxLength={28}
//                             placeholder="First name"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "infants",
//                                 index,
//                                 "firstName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <input
//                             type="text"
//                             className={
//                               invalidFields[`infant-${index}-lastName`]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             maxLength={28}
//                             placeholder="Last name"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "infants",
//                                 index,
//                                 "lastName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div
//                           className={
//                             invalidFields[`infant-${index}-dateOfBirth`]
//                               ? "flightBookingPassengersInputsRow invalidPassenger2"
//                               : "flightBookingPassengersInputsRow"
//                           }
//                         >
//                           <div className="passengersDatepickerContainer">
//                             <DatePicker
//                               selected={formData.infants[index].dateOfBirth}
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "dateOfBirth",
//                                   date
//                                 )
//                               }
//                               placeholderText="Date of Birth"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={2}
//                               maxDate={new Date()}
//                               minDate={
//                                 new Date(
//                                   new Date().setFullYear(
//                                     new Date().getFullYear() - 2
//                                   )
//                                 )
//                               }
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.infants[index].nationality}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "nationality",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`infant-${index}-nationality`]
//                                   ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
//                                   : "passengersSelect passengersSelectNationalitytip"
//                               }
//                               placeholder="Nationality"
//                             />
//                             <img
//                               src="/passengersNationality.png"
//                               className="passengersNationality"
//                               alt="passengersNationality"
//                             />
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.infants[index].gender}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "gender",
//                                   selectedOption
//                                 )
//                               }
//                               options={genderOptions}
//                               className={
//                                 invalidFields[`infant-${index}-gender`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Gender"
//                             />
//                           </div>
//                         </div>
//                         <div className="flightBookingPassengersInputsRow">
//                           <input
//                             className={
//                               invalidFields[`infant-${index}-passportNumber`]
//                                 ? "passporter invalidPassenger" // Updated to include "passporter" class
//                                 : "passporter" // Default class
//                             }
//                             type="text"
//                             minLength={8}
//                             maxLength={9}
//                             placeholder="Passport Number"
//                             onChange={(e) =>
//                               handleInputChange(
//                                 "infants",
//                                 index,
//                                 "passportNumber",
//                                 e.target.value
//                               )
//                             }
//                           />
//                           <div
//                             className={
//                               invalidFields[
//                                 `infant-${index}-passportExpiryDate`
//                               ]
//                                 ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
//                                 : "passengersDatepickerContainer" // Default class
//                             }
//                           >
//                             <DatePicker
//                               required={
//                                 formData.infants[index].passportExpiryDate
//                               }
//                               onChange={(date) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "passportExpiryDate",
//                                   date
//                                 )
//                               }
//                               placeholderText="Passport Expiry Date"
//                               showPopperArrow={false}
//                               className="passengersDatePicker custom-datepicker"
//                               showYearDropdown
//                               scrollableYearDropdown
//                               yearDropdownItemNumber={11}
//                               minDate={new Date()}
//                             />
//                             <img
//                               src="/passengersCalender.png"
//                               className="passengersCalender"
//                               alt="passengersCalender"
//                             />
//                             <i className="fa-solid fa-angle-down passengersCaret"></i>
//                           </div>
//                           <div className="passengersDatepickerContainer">
//                             <Select
//                               value={formData.infants[index].passportCountry}
//                               onChange={(selectedOption) =>
//                                 handleInputChange(
//                                   "infants",
//                                   index,
//                                   "passportCountry",
//                                   selectedOption
//                                 )
//                               }
//                               options={nationalities}
//                               className={
//                                 invalidFields[`infant-${index}-passportCountry`]
//                                   ? "passengersSelect passengersSelectMr invalidPassenger1"
//                                   : "passengersSelect passengersSelectMr"
//                               }
//                               placeholder="Passport Country"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="hotelBookingDetailsSectionContainerRight2">
//                   <div className="hotelBookingDetailsHeading">
//                     <h5>Additional Booking</h5>
//                   </div>
//                   <div className="hotelBookingDetailsBorder"></div>
//                   <div className="additionalBookingFlightCard">
//                     <div className="additionalBookingFlighText">
//                       <h3>
//                         Convenient Travel Solutions: Book Flights and Hotels
//                         Together
//                       </h3>
//                       <p>
//                         Streamline your itinerary, save time, and ensure a
//                         hassle-free experience from start to finish.
//                       </p>
//                     </div>
//                     {/* <button>Book Hotel</button> */}
//                   </div>
//                 </div>
//                 <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1">
//                   <div className="flightBookingDetailsHeading">
//                     <h5>Enter Payment Details</h5>
//                   </div>
//                   <div className="flightBookingDetailsBorder"></div>
//                   <div className="revoltPaymentMain">
//                     <p>We don’t hold your card details so its fully secure.</p>
//                     <div className="revoltPaymentSSL">
//                       <img src="/sslPic.png" alt="sslPic" />
//                       <p>SSL certificate is on on the site </p>
//                     </div>
//                     <div className="poweredBy">
//                       <p>
//                         Powered by <span>Revolut</span>
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flightBookingPaymentMethod">
//                     <div
//                       className={`flightBookingPaymentMethods ${
//                         paymentMethod === "Debit/Credit" ? "active" : ""
//                       }`}
//                       onClick={() => handlePaymentMethodChange("Debit/Credit")}
//                     >
//                       <i className="fa-regular fa-credit-card"></i>

//                       <span>Debit/Credit</span>
//                     </div>
//                     <div
//                       className={`flightBookingPaymentMethods ${
//                         paymentMethod === "Google Pay" ? "active" : ""
//                       }`}
//                       onClick={() => handlePaymentMethodChange("Google Pay")}
//                     >
//                       <i className="fa-brands fa-google-pay"></i>
//                       <span>Google Pay</span>
//                     </div>

//                     <div
//                       className={`flightBookingPaymentMethods ${
//                         paymentMethod === "Apple Pay" ? "active" : ""
//                       }`}
//                       onClick={() => handlePaymentMethodChange("Apple Pay")}
//                     >
//                       <i className="fa-brands fa-apple"></i>
//                       <span className="applePayDivTransaction">Apple Pay</span>
//                     </div>
//                   </div>

//                   {paymentMethod === "Debit/Credit" && (
//                     <div className="passengerCardDetails">
//                       <div
//                         className="paymentFailedCardDiv"
//                         style={{ display: "none" }}
//                       >
//                         <div className="paymentFailedCardDivText">
//                           <h4>Payment Failed!</h4>
//                           <p>There is a problem with your payment details:</p>
//                         </div>
//                         <i className="fa-solid fa-circle-exclamation"></i>
//                       </div>
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Cardholder's Name</label>
//                           <input
//                             type="text"
//                             placeholder="Enter name"
//                             className={
//                               invalidFields["payment-cardholderName"]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             value={paymentFields.cardholderName}
//                             onChange={(e) =>
//                               handlePaymentFieldChange(
//                                 "cardholderName",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>Card Number</label>
//                           <input
//                             type="text"
//                             placeholder="Enter number"
//                             className={
//                               invalidFields["payment-cardNumber"]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             value={paymentFields.cardNumber}
//                             onChange={(e) =>
//                               handlePaymentFieldChange(
//                                 "cardNumber",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                       </div>
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Card Expiry</label>
//                           <input
//                             type="text"
//                             placeholder="MM/YY"
//                             className={
//                               invalidFields["payment-cardExpiry"]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             value={paymentFields.cardExpiry}
//                             onChange={(e) =>
//                               handlePaymentFieldChange(
//                                 "cardExpiry",
//                                 e.target.value
//                               )
//                             }
//                           />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>CVC</label>
//                           <input
//                             type="text"
//                             placeholder="Enter number"
//                             className={
//                               invalidFields["payment-cvc"]
//                                 ? "invalidPassenger"
//                                 : ""
//                             }
//                             value={paymentFields.cvc}
//                             onChange={(e) =>
//                               handlePaymentFieldChange("cvc", e.target.value)
//                             }
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                   {paymentMethod === "Google Pay" && (
//                     <div className=" passengerCardDetails">
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Google User Name</label>
//                           <input type="text" placeholder="Enter name" />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>Google Number</label>
//                           <input type="text" placeholder="Enter number" />
//                         </div>
//                       </div>
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Google Expiry</label>
//                           <input type="text" placeholder="MM/YY" />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>Google</label>
//                           <input type="text" placeholder="Enter number" />
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                   {paymentMethod === "Apple Pay" && (
//                     <div className=" passengerCardDetails">
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Apple User Name</label>
//                           <input type="text" placeholder="Enter name" />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>Apple Number</label>
//                           <input type="text" placeholder="Enter number" />
//                         </div>
//                       </div>
//                       <div className="passengerCardRow">
//                         <div className="passengerCardFields">
//                           <label>Apple Expiry</label>
//                           <input type="text" placeholder="MM/YY" />
//                         </div>
//                         <div className="passengerCardFields">
//                           <label>Apple</label>
//                           <input type="text" placeholder="Enter number" />
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//                 <div className="hotelBookingDetailsSectionContainerRight2">
//                   <div className="flightBookingPassengersLabel">
//                     Contact Details
//                   </div>
//                   <div className="flightBookingDetailsBorder"></div>
//                   <div className="flightBookingPassengersInputs inputersBookingDetailsContact">
//                     <div className="flightBookingPassengersInputsRow flightBookingPassengersInputsRowWrap">
//                       <PhoneInput
//                         country={"pk"}
//                         value={`${formData.contactDetails.countryCode}${formData.contactDetails.phoneNumber}`}
//                         onChange={(value, country) =>
//                           handleContactDetailsChanges("phone", {
//                             value,
//                             country,
//                           })
//                         }
//                         className="ReactTelNumber phoneInputBookingDetails ReactTelNumberSignUp"
//                         inputProps={{
//                           name: "phonenumber",
//                           required: true,
//                           className: invalidFields["contact-phoneNumber"]
//                             ? "invalidPassenger"
//                             : "",
//                         }}
//                       />
//                       ;
//                       <input
//                         id="moreSpaceEmailField"
//                         type="email"
//                         placeholder="Email address"
//                         className={
//                           invalidFields["contact-email"]
//                             ? "invalidPassenger"
//                             : ""
//                         }
//                         onChange={(e) =>
//                           handleContactDetailsChanges("email", e.target.value)
//                         }
//                       />
//                     </div>
//                   </div>
//                   <div className="flightBookingDetailsBorder"></div>
//                   <div className="FlightDetailsAgreements">
//                     <div className="flightBookingPassengersCheckBoxes">
//                       <div className="flightBookingPassengersCheckBoxesRow">
//                         <div className="flightBookingPassengersCheckCol">
//                           <input
//                             className="flightBookingPassCheckboxes"
//                             type="checkbox"
//                             defaultValue
//                             id="saveLaterCheckbox"
//                           />
//                           <label
//                             className="flightBookingPassCheckboxesLabel"
//                             // htmlFor="saveLaterCheckbox"
//                           >
//                             Save my details for later{" "}
//                           </label>
//                         </div>
//                       </div>
//                       <div className="flightBookingPassengersCheckBoxesRow">
//                         <div className="flightBookingPassengersCheckCol">
//                           <input
//                             className="flightBookingPassCheckboxes"
//                             type="checkbox"
//                             defaultValue
//                             id="agreementCheckbox"
//                           />
//                           <label
//                             className="flightBookingPassCheckboxesLabel"
//                             htmlFor="agreementCheckbox"
//                           >
//                             I agree with the{" "}
//                             <Link
//                               type="button"
//                               data-bs-toggle="modal"
//                               data-bs-target="#exampleModal11"
//                             >
//                               Booking Notes
//                             </Link>
//                           </label>
//                         </div>
//                       </div>
//                       <div className="flightBookingPassengersCheckBoxesRow">
//                         <div className="flightBookingPassengersCheckCol">
//                           <input
//                             className="flightBookingPassCheckboxes"
//                             type="checkbox"
//                             defaultValue
//                             id="cancelCheckbox"
//                           />
//                           <label
//                             className="flightBookingPassCheckboxesLabel"
//                             htmlFor="cancelCheckbox"
//                           >
//                             I agree with the{" "}
//                             <Link
//                               type="button"
//                               data-bs-toggle="modal"
//                               data-bs-target="#exampleModal1"
//                             >
//                               Cancellation Terms & Conditions
//                             </Link>
//                           </label>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="FlightDetailsEndingDiv">
//                   <button type="submit">Check Out </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </section>
//         <div className="footerPart">
//           <Footer />
//         </div>
//         <BookingNotesPopup />
//       </main>
//     </>
//   );
// };

// export default FlightBookingDetailsCopy;

// Hotel API USe Effect Get hotels APi Backup

// useEffect(() => {
//   let pollIntervalId;
//   const fetchHotelResults = async () => {
//     let response;
//     try {
//       setLoading(true);

//       // Initial API call
//       response = await axios.get(
//         `${hotelBaseUrl}hotels/getresults/${searchId}`,
//         {
//           params: {
//             currency_id: currencyId,
//           },
//         }
//       );
//       console.log(response, "Response is ");

//       // setHotelResults(response.data.data || []);
//       // setOriginalHotels(response.data.data || []);
//       // setFilteredHotels(response.data.data || []);
//       setError(false);
//       const isCompleted = response?.data?.is_completed === true;
//       setIsPriceLoading(!isCompleted);
//       setLoading(false);

//       // If not completed, keep polling until completed
//       if (!isCompleted) {
//         let pollResponse = null;
//         pollIntervalId = setInterval(async () => {
//           try {
//             pollResponse = await axios.get(
//               `${hotelBaseUrl}hotels/getresults/${searchId}`,
//               {
//                 params: {
//                   currency_id: currencyId,
//                 },
//               }
//             );
//             setHotelResults(pollResponse.data.data || []);
//             setOriginalHotels(pollResponse.data.data || []);
//             // setFilteredHotels(pollResponse.data.data || []);
//             console.log("Checking is complted key", response.data);
//             const done = pollResponse?.data?.is_completed === true;
//             if (done) {
//               try {
//                 const finalList = pollResponse.data.data || [];
//                 setHotelResults(finalList);
//                 setOriginalHotels(finalList);
//                 setFilteredHotels(finalList);
//                 console.log("Is completed Done", pollResponse.data);
//               } catch (finalErr) {
//                 console.error(
//                   "Final fetch after completion failed:",
//                   finalErr
//                 );
//               }
//             }
//             setIsPriceLoading(!done);
//             if (done && pollIntervalId) {
//               clearInterval(pollIntervalId);
//               pollIntervalId = null;
//             }
//           } catch (pollError) {
//             console.error("Error polling hotel results:", pollError);
//           }
//         }, 1000);
//       }
//       // No immediate re-poll when already completed; initial data already set above
//     } catch (error) {
//       console.error("Error fetching hotel results:", error);
//       setError(true);
//     } finally {
//       console.log("is complted key", response.data);
//       setLoading(false);
//     }
//   };

//   if (searchId && currencyId) {
//     fetchHotelResults();
//   }

//   return () => {
//     if (pollIntervalId) {
//       clearInterval(pollIntervalId);
//     }
//   };
// }, [searchId, currencyId]);

// Try 2

// useEffect(() => {
//   let pollIntervalId;
//   const fetchHotelResults = async () => {
//     let response;
//     try {
//       setLoading(true);

//       // Initial API call
//       response = await axios.get(
//         `${hotelBaseUrl}hotels/getresults/${searchId}`,
//         {
//           params: {
//             currency_id: currencyId,
//           },
//         }
//       );

//       // setHotelResults(response.data.data || []);
//       // setOriginalHotels(response.data.data || []);
//       setError(false);
//       const isCompleted = response?.data?.is_completed === true;
//       setIsPriceLoading(!isCompleted);
//       // setLoading(false);

//       // If not completed, keep polling until completed
//       if (!isCompleted) {
//         let pollResponse = null;
//         pollIntervalId = setInterval(async () => {
//           try {
//             pollResponse = await axios.get(
//               `${hotelBaseUrl}hotels/getresults/${searchId}`,
//               {
//                 params: {
//                   currency_id: currencyId,
//                 },
//               }
//             );
//             setLoading(false);
//             setHotelResults(pollResponse.data.data || []);
//             setOriginalHotels(pollResponse.data.data || []);
//             setFilteredHotels(pollResponse.data.data || []);
//             console.log("Checking is complted key", response.data);
//             const done = pollResponse?.data?.is_completed === true;
//             if (done) {
//               try {
//                 // const finalResponse = await axios.get(
//                 //   `${hotelBaseUrl}hotels/getresults/${searchId}`,
//                 //   {
//                 //     params: {
//                 //       currency_id: currencyId,
//                 //     },
//                 //   }
//                 // );
//                 // setLoading(false);
//                 const finalList = pollResponse.data.data || [];
//                 setHotelResults(finalList);
//                 setOriginalHotels(finalList);
//                 setFilteredHotels(finalList);
//               } catch (finalErr) {
//                 console.error(
//                   "Final fetch after completion failed:",
//                   finalErr
//                 );
//               }
//             }
//             setIsPriceLoading(!done);
//             if (done && pollIntervalId) {
//               clearInterval(pollIntervalId);
//               pollIntervalId = null;
//             }
//           } catch (pollError) {
//             console.error("Error polling hotel results:", pollError);
//           }
//         }, 2000);
//       }
//       // No immediate re-poll when already completed; initial data already set above
//     } catch (error) {
//       console.error("Error fetching hotel results:", error);
//       setError(true);
//     } finally {
//       console.log("is complted key", response.data);
//       setLoading(false);
//     }
//   };

//   if (searchId && currencyId) {
//     fetchHotelResults();
//   }

//   return () => {
//     if (pollIntervalId) {
//       clearInterval(pollIntervalId);
//     }
//   };
// }, [searchId, currencyId]);
