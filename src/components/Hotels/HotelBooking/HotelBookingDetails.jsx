/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Navbar from "../../navbar/Navbar";
import "./HotelBookingDetails.css";
import "react-datepicker/dist/react-datepicker.css";
import Footer from "../../footer/Footer";
import Select from "react-select";
import { Link, useParams, useLocation } from "react-router-dom";
import HotelBookingLeftSummary from "./HotelBookingLeftSummary";
import HotelTravelersContactDetails from "./HotelTravelersContactDetails";
import HotelTravelersBookingDetails from "./HotelTravelersBookingDetails";
import HotelBookingPopups from "./HotelBookingPopUps";
import { GLOBAl, HOTELS } from "../../../config/constants";
import RevolutCheckout from "@revolut/checkout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import hotelLoader from "../../../assets/animation/hotelLoader.json";
import { debounce } from "lodash";
import PhoneInput from "react-phone-input-2";
import RevolutSVGComponent from "../../FlightsListing/FlightBooking/RevolutSVGComponent"; // Assuming this exists or needs to be created
import AlfalahSVGComponent from "../../FlightsListing/FlightBooking/AlfalahSVGComponent"; // Assuming this exists or needs to be created

const HotelBookingDetails = () => {
  const revolutPublicToken = import.meta.env.VITE_REVOLUT_PUBLIC_TOKEN;
  const revolutMode = import.meta.env.VITE_REVOLUT_MODE;
  const apiBookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  const bookingBaseUrl = import.meta.env.VITE_API_BOOKINGS_BASE_URL;
  const paymentServiceUrl =
    import.meta.env.VITE_API_PAYMENT_SERVICE_BASE_URL ||
    "https://payment.stg.escapra.com";
  const notificationApiBaseUrl =
    import.meta.env.VITE_API_CONTACTUS_URL ||
    "https://notification.stg.escapra.com";
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotelData, setSelectedHotelData] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [selectedAlfaMethod, setSelectedAlfaMethod] = useState(null);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [invalidFields, setInvalidFields] = useState({});

  const rulesData = selectedHotelData?.hotelinfo?.searchedRoomDetails?.rules;
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const hotelTravelers = (() => {
    const savedHotelTravelers = localStorage.getItem("hotelTravelers");
    return savedHotelTravelers
      ? JSON.parse(savedHotelTravelers)
      : {
          rooms: [
            {
              adults: 1,
              children: 0,
              children_ages: [],
            },
          ],
        };
  })();

  const [formData, setFormData] = useState({
    rooms: hotelTravelers.value.rooms.map((room) => ({
      adults: Array(room.adults).fill({}),
      children: Array(room.children).fill({}),
    })),
    contactDetails: {},
  });

  const [currencyId, setCurrencyId] = useState(() =>
    localStorage.getItem("selectedCurrencyId")
  );

  const passengersInputsRef = useRef(null);
  const passengersInputsRef2 = useRef(null);

  const debouncedApiCall = useRef(
    debounce(async (payload) => {
      try {
        await axios.post(`${apiBookingBaseUrl}book/saveContactInfo`, payload);
      } catch (error) {
        console.error("Error saving contact details:", error);
      }
    }, 1000)
  ).current;

  const debouncedApiCallHotel = useRef(
    debounce(async (payload) => {
      try {
        await axios.post(
          `${apiBookingBaseUrl}book/savePassengersInfo`,
          payload
        );
      } catch (error) {
        console.error("Error saving hotel travelers info:", error);
      }
    }, 1000)
  ).current;

  // Handle return from payment gateway
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const rc = queryParams.get("RC");
    const rd = queryParams.get("RD");
    const ts = queryParams.get("TS");
    const orderId = bookingId || queryParams.get("O");

    if (orderId && rc && rd && ts) {
      if (
        selectedPaymentMethod?.paymentGatewayName
          .toLowerCase()
          .includes("alfalah") ||
        selectedPaymentMethod?.paymentGatewayName.toLowerCase().includes("alfa")
      ) {
        handleAlfalahReturn(orderId);
      }
    }
  }, [location.search, selectedPaymentMethod]);

  const handleAlfalahReturn = async (orderId) => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${paymentServiceUrl}/api/gateway/get-order/${orderId}`,
        {
          params: {
            paymentGateway: "alfalah",
            gatewayUuid: "72a0f3b2-7036-41dd-917d-ec8d2b777ff1",
          },
        }
      );

      const orderData = response.data.data;
      if (orderData.order.status === "succeeded") {
        const payload = {
          api:
            selectedHotelData?.hotelinfo?.searchedRoomDetails?.api === "GRN"
              ? 3
              : 4,
          booking_id: bookingId,
          revolutOrderId: paymentDetails.providerOrderRef,
        };

        const createOrderResponse = await axios.post(
          `${apiBookingBaseUrl}book/createOrder/`,
          payload
        );

        if (createOrderResponse.data.statusCode === 200) {
          navigate(`/HotelBookingOverview/${bookingId}`, {
            state: {
              bookingResponse: createOrderResponse.data,
              selectedHotelData,
            },
          });
        } else {
          setErrorMessage(
            createOrderResponse.data.message ||
              "Failed to create order after successful payment."
          );
          setShowErrorModal(true);
        }
      } else {
        const holderPassenger = formData.rooms[0]?.adults?.[0] || {};
        const failurePayload = {
          email: formData.contactDetails?.email || "",
          name: holderPassenger.firstName || "",
          booking_id: bookingId,
          booking_date: formatToday(),
          passengersInfo: buildPassengersInfoFromRooms(formData.rooms),
          payment_status: `Payment ${orderData.order.status}`,
        };
        await callPaymentFailureAPI(failurePayload, bookingId);
        navigate(`/PaymentFailurePageHotel`, {
          state: { booking_id: bookingId },
        });
      }
    } catch (error) {
      console.error("Error fetching order details:", error);
      setErrorMessage(
        error.response?.data?.message ||
          "An error occurred while verifying payment."
      );
      setShowErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleCurrencyChange = () => {
      setCurrencyId(localStorage.getItem("selectedCurrencyId"));
    };
    window.addEventListener("currencyChanged", handleCurrencyChange);
    return () =>
      window.removeEventListener("currencyChanged", handleCurrencyChange);
  }, []);

  useEffect(() => {
    const getBookingDetails = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(
          `${apiBookingBaseUrl}book/getBookingDetails/${bookingId}`,
          {
            params: {
              currency_id: currencyId,
            },
          }
        );

        if (response.data.statusCode === 200) {
          setSelectedHotelData(response.data.data);
          const transaction = response?.data?.data?.transactions[0];
          setPaymentDetails({
            token: transaction.token,
            providerOrderRef: transaction.providerOrderRef,
            amount: transaction.orderAmount.value,
            amountMinor: transaction.amountMinor,
            currency: transaction.orderAmount.currency,
            state: transaction.state,
            checkout_url: transaction.checkout_url,
            gatewayCheckoutMethod: transaction.gatewayCheckoutMethod,
            gatewayCheckoutParams: transaction.gatewayCheckoutParams,
            gatewayName: transaction.gatewayName,
          });

          if (response?.data?.data?.contact) {
            setFormData((prevState) => ({
              ...prevState,
              contactDetails: {
                countryCode:
                  response?.data?.data?.contact?.countryCode ||
                  prevState.contactDetails.countryCode,
                phoneNumber:
                  response?.data?.data?.contact?.phoneNumber ||
                  prevState.contactDetails.phoneNumber,
                email:
                  response?.data?.data?.contact?.email ||
                  prevState.contactDetails.email,
              },
            }));
          }

          if (response.data.data?.passengers?.length > 0) {
            const passengers = response.data.data.passengers;
            const updatedRooms = hotelTravelers.value.rooms.map((room) => ({
              adults: Array(room.adults).fill({}),
              children: Array(room.children).fill({}),
            }));

            let currentPassengerIndex = 0;
            hotelTravelers.value.rooms.forEach((roomConfig, roomIndex) => {
              for (let i = 0; i < roomConfig.adults; i++) {
                if (currentPassengerIndex < passengers.length) {
                  const passenger = passengers[currentPassengerIndex];
                  if (passenger.PassengerType === "AD") {
                    updatedRooms[roomIndex].adults[i] = {
                      title: passenger.PassengerTitle,
                      firstName: passenger.PassengerFirstName,
                      lastName: passenger.PassengerLastName,
                      email: passenger.email,
                      nationality: passenger.PassengerNationality,
                    };
                    currentPassengerIndex++;
                  }
                }
              }

              for (let i = 0; i < roomConfig.children; i++) {
                if (currentPassengerIndex < passengers.length) {
                  const passenger = passengers[currentPassengerIndex];
                  if (passenger.PassengerType === "CD") {
                    updatedRooms[roomIndex].children[i] = {
                      title: passenger.PassengerTitle,
                      firstName: passenger.PassengerFirstName,
                      lastName: passenger.PassengerLastName,
                      email: passenger.email,
                      nationality: passenger.PassengerNationality,
                      age: passenger.age,
                    };
                    currentPassengerIndex++;
                  }
                }
              }
            });

            setFormData((prevState) => ({
              ...prevState,
              rooms: updatedRooms,
            }));
          }

          // Fetch payment methods
          const fetchPaymentMethods = async () => {
            try {
              const paymentResponse = await axios.get(
                `${paymentServiceUrl}/api/paymentGateway/active`,
                { headers: { accept: "application/json" } }
              );
              setPaymentMethods(paymentResponse.data.data.gateways);
              console.log(
                "Transaction Gateway Name:",
                transaction?.rawGatewayResponse
              );
              const transactionGatewayName =
                transaction?.rawGatewayResponse?.gatewayId;
              const matchingMethod = paymentResponse.data.data.gateways.find(
                (method) => method.id === transactionGatewayName
              );
              console.log(
                "Matching method:",
                matchingMethod,
                paymentResponse.data.data.gateways,
                transactionGatewayName
              );
              if (matchingMethod) {
                setSelectedPaymentMethod(matchingMethod);
                if (
                  matchingMethod.paymentGatewayName
                    .toLowerCase()
                    .includes("alfalah") ||
                  matchingMethod.paymentGatewayName
                    .toLowerCase()
                    .includes("alfa")
                ) {
                  console.log(
                    "Transaction Payment Method:",
                    transaction?.rawGatewayResponse?.paymentMethod
                  );
                  setSelectedAlfaMethod(
                    transaction?.rawGatewayResponse?.paymentMethod || null
                  );
                }
              } else {
                const defaultMethod = paymentResponse.data.data.gateways.find(
                  (method) => method.is_default
                );
                if (defaultMethod) {
                  setSelectedPaymentMethod(defaultMethod);
                }
              }
            } catch (error) {
              console.error("Error fetching payment methods:", error);
            }
          };

          fetchPaymentMethods();
        } else if (response.data.statusCode === 404) {
          console.log("Booking not found");
          setSelectedHotelData(null);
        } else {
          console.log(response.data.message || "Failed to fetch hotel details");
          setSelectedHotelData(null);
        }
      } catch (error) {
        console.error("Error fetching hotel details:", error);
        setSelectedHotelData(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (bookingId && currencyId) {
      getBookingDetails();
    }
  }, [bookingId, currencyId]);

  useEffect(() => {
    if (paymentDetails && paymentMethods.length > 0 && !selectedPaymentMethod) {
      const matchingMethod = paymentMethods.find(
        (m) =>
          m.paymentGatewayName.toLowerCase() ===
          paymentDetails.gatewayName?.toLowerCase()
      );
      if (matchingMethod) {
        setSelectedPaymentMethod(matchingMethod);
        if (
          matchingMethod.paymentGatewayName.toLowerCase().includes("alfalah") ||
          matchingMethod.paymentGatewayName.toLowerCase().includes("alfa")
        ) {
          setSelectedAlfaMethod(
            paymentDetails?.rawGatewayResponse?.paymentMethod || null
          );
        }
      }
    }
  }, [paymentDetails, paymentMethods]);

  const [bookingFor, setBookingFor] = useState("mainGuest");
  const [errorMessages, setErrorMessages] = useState({
    rooms: [],
  });

  const titleOptions = [
    { value: "Mr", label: "Mr" },
    { value: "Ms", label: "Ms" },
    { value: "Mrs", label: "Mrs" },
    { value: "Mstr", label: "Mstr" },
  ];

  const formatToday = () => {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${mm}-${dd}-${yyyy}`;
  };

  const buildPassengersInfoFromRooms = (rooms) => {
    const adults =
      (rooms || []).reduce(
        (sum, r) => sum + ((r && r.adults && r.adults.length) || 0),
        0
      ) || 0;
    const children =
      (rooms || []).reduce(
        (sum, r) => sum + ((r && r.children && r.children.length) || 0),
        0
      ) || 0;
    return `adult ${adults}, child ${children}`;
  };

  const isAlfaMethod = (method) => {
    const name = method?.paymentGatewayName?.toLowerCase() || "";
    return (
      !name.includes("revolut") &&
      (name.includes("alfa") || name.includes("alfalah"))
    );
  };

  const handlePaymentMethodSelection = async (method) => {
    if (method.id === selectedPaymentMethod?.id) return;

    setSelectedPaymentMethod(method);
    setSelectedAlfaMethod(null);

    if (!isAlfaMethod(method)) {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `${apiBookingBaseUrl}book/getBookingDetails/${bookingId}`,
          { params: { currency_id: currencyId, gateway_id: method.id } }
        );
        setSelectedHotelData(response.data.data);
        const transaction = response?.data?.data?.transactions[0];
        setPaymentDetails({
          token: transaction.token,
          providerOrderRef: transaction.providerOrderRef,
          amount: transaction.orderAmount.value,
          amountMinor: transaction.amountMinor,
          currency: transaction.orderAmount.currency,
          state: transaction.state,
          checkout_url: transaction.checkout_url,
          gatewayCheckoutMethod: transaction.gatewayCheckoutMethod,
          gatewayCheckoutParams: transaction.gatewayCheckoutParams,
          gatewayName: transaction.gatewayName,
        });

        if (response?.data?.data?.contact) {
          setFormData((prevState) => ({
            ...prevState,
            contactDetails: {
              countryCode:
                response?.data?.data?.contact?.countryCode ||
                prevState.contactDetails.countryCode,
              phoneNumber:
                response?.data?.data?.contact?.phoneNumber ||
                prevState.contactDetails.phoneNumber,
              email:
                response?.data?.data?.contact?.email ||
                prevState.contactDetails.email,
            },
          }));
        }

        if (response.data.data?.passengers?.length > 0) {
          const passengers = response.data.data.passengers;
          const updatedRooms = hotelTravelers.value.rooms.map((room) => ({
            adults: Array(room.adults).fill({}),
            children: Array(room.children).fill({}),
          }));

          let currentPassengerIndex = 0;
          hotelTravelers.value.rooms.forEach((roomConfig, roomIndex) => {
            for (let i = 0; i < roomConfig.adults; i++) {
              if (currentPassengerIndex < passengers.length) {
                const passenger = passengers[currentPassengerIndex];
                if (passenger.PassengerType === "AD") {
                  updatedRooms[roomIndex].adults[i] = {
                    title: passenger.PassengerTitle,
                    firstName: passenger.PassengerFirstName,
                    lastName: passenger.PassengerLastName,
                    email: passenger.email,
                    nationality: passenger.PassengerNationality,
                  };
                  currentPassengerIndex++;
                }
              }
            }

            for (let i = 0; i < roomConfig.children; i++) {
              if (currentPassengerIndex < passengers.length) {
                const passenger = passengers[currentPassengerIndex];
                if (passenger.PassengerType === "CD") {
                  updatedRooms[roomIndex].children[i] = {
                    title: passenger.PassengerTitle,
                    firstName: passenger.PassengerFirstName,
                    lastName: passenger.PassengerLastName,
                    email: passenger.email,
                    nationality: passenger.PassengerNationality,
                    age: passenger.age,
                  };
                  currentPassengerIndex++;
                }
              }
            }
          });

          setFormData((prevState) => ({
            ...prevState,
            rooms: updatedRooms,
          }));
        }
      } catch (error) {
        console.error("Error switching payment method:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleContactDetailsChanges = (field, data) => {
    if (field === "phone") {
      const { value, country } = data;
      const countryCode = `+${country.dialCode}`;
      const phoneNumber = value.replace(country.dialCode, "");

      setFormData((prevState) => {
        const updatedContactDetails = {
          ...prevState.contactDetails,
          countryCode,
          phoneNumber,
        };
        const isAllFieldsFilled =
          updatedContactDetails.phoneNumber &&
          updatedContactDetails.email &&
          updatedContactDetails.countryCode;

        const payload = {
          booking_id: bookingId,
          CountryCode: countryCode,
          PhoneNumber: phoneNumber,
          Email: updatedContactDetails.email,
        };

        if (isAllFieldsFilled) {
          debouncedApiCall(payload);
        }

        return {
          ...prevState,
          contactDetails: updatedContactDetails,
        };
      });

      if (
        invalidFields["contact-countryCode"] ||
        invalidFields["contact-phoneNumber"]
      ) {
        setInvalidFields((prev) => ({
          ...prev,
          "contact-countryCode": false,
          "contact-phoneNumber": false,
        }));
      }
    } else {
      setFormData((prevState) => {
        const updatedContactDetails = {
          ...prevState.contactDetails,
          [field]: data,
        };
        const isAllFieldsFilled =
          updatedContactDetails.phoneNumber &&
          updatedContactDetails.email &&
          updatedContactDetails.countryCode;

        const payload = {
          booking_id: bookingId,
          CountryCode: updatedContactDetails.countryCode,
          PhoneNumber: updatedContactDetails.phoneNumber,
          Email: updatedContactDetails.email,
        };

        if (isAllFieldsFilled) {
          debouncedApiCall(payload);
        }

        return {
          ...prevState,
          contactDetails: updatedContactDetails,
        };
      });

      if (invalidFields[`contact-${field}`]) {
        setInvalidFields((prev) => ({
          ...prev,
          [`contact-${field}`]: false,
        }));
      }
    }
  };

  const scrollToPassengersSection = () => {
    setTimeout(() => {
      if (passengersInputsRef.current) {
        passengersInputsRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 100);
  };

  const scrollToPassengersSection2 = () => {
    setTimeout(() => {
      if (passengersInputsRef2.current) {
        passengersInputsRef2.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 100);
  };

  const validateForm = () => {
    const newInvalidFields = {};
    let hasErrors = false;
    let hasErrorss = false;

    hotelTravelers.value.rooms.forEach((room, roomIndex) => {
      [...Array(room.adults)].forEach((_, adultIndex) => {
        const adult = formData.rooms[roomIndex]?.adults[adultIndex];
        const fields = {
          title: adult?.title,
          firstName: adult?.firstName,
          lastName: adult?.lastName,
          ...(roomIndex === 0 &&
            adultIndex === 0 && {
              nationality: adult?.nationality,
            }),
        };

        Object.entries(fields).forEach(([field, value]) => {
          if (!value) {
            newInvalidFields[
              `room-${roomIndex}-adult-${adultIndex}-${field}`
            ] = true;
            hasErrorss = true;
          }
        });
      });

      [...Array(room.children)].forEach((_, childIndex) => {
        const child = formData.rooms[roomIndex]?.children[childIndex];
        const fields = {
          title: child?.title,
          firstName: child?.firstName,
          lastName: child?.lastName,
        };

        Object.entries(fields).forEach(([field, value]) => {
          if (!value) {
            newInvalidFields[
              `room-${roomIndex}-child-${childIndex}-${field}`
            ] = true;
            hasErrorss = true;
          }
        });
      });
    });

    if (!formData.contactDetails?.countryCode) {
      newInvalidFields["contact-countryCode"] = true;
      hasErrors = true;
    }
    if (!formData.contactDetails?.phoneNumber) {
      newInvalidFields["contact-phoneNumber"] = true;
      hasErrors = true;
    }
    if (!formData.contactDetails?.email) {
      newInvalidFields["contact-email"] = true;
      hasErrors = true;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.contactDetails.email)) {
        newInvalidFields["contact-email"] = true;
        hasErrors = true;
      }
    }

    if (hasErrors) {
      setInvalidFields(newInvalidFields);
      scrollToPassengersSection();
      return false;
    }

    if (!hasErrorss) {
      setInvalidFields({});
    } else {
      setInvalidFields(newInvalidFields);
      scrollToPassengersSection2();
      return false;
    }
    return true;
  };

  const handleInputChange = (roomIndex, type, passengerIndex, field, value) => {
    setFormData((prevData) => {
      const updatedFormData = { ...prevData };
      const updatedPassenger = {
        ...updatedFormData.rooms[roomIndex][type][passengerIndex],
        [field]:
          value && typeof value === "object" && "value" in value
            ? value.value
            : value,
      };

      updatedFormData.rooms[roomIndex][type][passengerIndex] = updatedPassenger;

      if (!errorMessages.rooms[roomIndex]) {
        errorMessages.rooms[roomIndex] = { adults: [], children: [] };
      }

      const newErrorMessages = {
        title: "",
        firstName: "",
        lastName: "",
        nationality: "",
      };
      if (!updatedPassenger.title) newErrorMessages.title = "Title is missing";
      if (!updatedPassenger.firstName)
        newErrorMessages.firstName = "First name is missing";
      if (!updatedPassenger.lastName)
        newErrorMessages.lastName = "Last name is missing";
      if (
        type === "adults" &&
        roomIndex === 0 &&
        passengerIndex === 0 &&
        !updatedPassenger.nationality
      ) {
        newErrorMessages.nationality = "Nationality is missing";
      }

      if (type === "adults") {
        errorMessages.rooms[roomIndex].adults[passengerIndex] =
          newErrorMessages;
      } else {
        errorMessages.rooms[roomIndex].children[passengerIndex] =
          newErrorMessages;
      }

      setErrorMessages({ ...errorMessages });

      const isPassengerValid = (passenger, isFirstHolder = false) => {
        const baseValidation =
          passenger?.title && passenger?.firstName && passenger?.lastName;
        if (isFirstHolder) {
          return baseValidation && passenger?.nationality;
        }
        return baseValidation;
      };

      const allRoomsValid = updatedFormData.rooms.every((room, rIndex) => {
        const adultsValid = room.adults.every((adult, adultIndex) =>
          isPassengerValid(adult, rIndex === 0 && adultIndex === 0)
        );
        const childrenValid = room.children.every((child) =>
          isPassengerValid(child)
        );
        return adultsValid && childrenValid;
      });

      if (allRoomsValid) {
        const transformedPayload = {
          booking_id: bookingId,
          TravelersInfo: [],
        };

        updatedFormData.rooms.forEach((room, rIndex) => {
          room.adults.forEach((adult, i) => {
            const passengerInfo = {
              PassengerType: "AD",
              PassengerTitle: adult.title,
              PassengerFirstName: adult.firstName,
              PassengerLastName: adult.lastName,
              guest_type: rIndex === 0 && i === 0 ? "holder" : "",
            };
            if (rIndex === 0 && i === 0 && adult.nationality) {
              passengerInfo.PassengerNationality = adult.nationality;
            }
            transformedPayload.TravelersInfo.push(passengerInfo);
          });

          room.children.forEach((child, cIndex) => {
            const childAge =
              hotelTravelers?.value?.rooms?.[rIndex]?.children_ages?.[cIndex] ||
              0;
            const passengerInfo = {
              PassengerType: "CD",
              PassengerTitle: child.title,
              PassengerFirstName: child.firstName,
              PassengerLastName: child.lastName,
              age: childAge,
            };
            transformedPayload.TravelersInfo.push(passengerInfo);
          });
        });

        debouncedApiCallHotel(transformedPayload);
      }

      return updatedFormData;
    });
  };

  const callPaymentFailureAPI = (payload, bookingId) => {
    const emailPromise = axios.post(
      `${notificationApiBaseUrl}/email/send-payment-failure`,
      payload
    );
    const statusPromise = axios.post(
      `${bookingBaseUrl}book/updateBookingStatus`,
      {
        bookingId,
        status: "Payment Failed",
      }
    );

    return Promise.all([emailPromise, statusPromise])
      .then(([emailRes, statusRes]) => {
        console.log("Payment failure email sent successfully:", emailRes.data);
        console.log("Booking status updated successfully:", statusRes.data);
      })
      .catch((err) => {
        console.error("Error processing payment failure:", err);
        throw err;
      });
  };

  const initializeRevolutPay = (payload) => {
    return new Promise((resolve, reject) => {
      let revolutPayElement = document.getElementById("revolut-pay");
      if (revolutPayElement && revolutPayElement.hasChildNodes()) {
        revolutPayElement.innerHTML = "";
      }

      if (revolutPayElement) {
        RevolutCheckout.payments({
          publicToken: revolutPublicToken,
          locale: "en",
          mode: revolutMode,
        })
          .then(({ revolutPay }) => {
            const paymentOptions = {
              currency: paymentDetails.currency,
              totalAmount: paymentDetails.amountMinor,
              createOrder: () => ({ publicId: paymentDetails.token }),
              mobileRedirectUrls: {
                success: `${bookingBaseUrl}book/createOrder?booking_id=${payload?.booking_id}&api=${payload?.api}&revolutOrderId=${payload?.revolutOrderId}`,
                failure: "https://www.example.com/failure",
                cancel: "https://www.example.com/cancel",
              },
            };

            revolutPay.mount(revolutPayElement, paymentOptions);

            setTimeout(() => {
              const payButton = document.querySelector(
                '[data-testid="payments-revolut-pay-trigger-button"]'
              );
              if (payButton) {
                payButton.style.display = "block";
                payButton.click();
              } else {
                console.warn("Revolut Pay button not found!");
              }
            }, 1000);

            revolutPay.on("payment", (event) => {
              switch (event.type) {
                case "success":
                case "completed":
                  resolve(true);
                  break;
                case "cancel":
                  reject("Payment canceled");
                  break;
                case "error":
                case "failure":
                  const holderPassenger = formData.rooms[0]?.adults?.[0] || {};
                  const failurePayload = {
                    email: formData.contactDetails?.email || "",
                    name: holderPassenger.firstName || "",
                    booking_id: bookingId,
                    booking_date: formatToday(),
                    passengersInfo: buildPassengersInfoFromRooms(
                      formData.rooms
                    ),
                    payment_status: "Payment Failed",
                  };
                  callPaymentFailureAPI(failurePayload, bookingId);
                  navigate(`/PaymentFailurePageHotel`, {
                    state: { booking_id: bookingId },
                  });
                  reject(event.error || event.failure);
                  break;
                default:
                  reject("Unknown event");
              }
            });
          })
          .catch((error) => {
            console.error("Error initializing Revolut payment:", error);
            reject(error);
          });
      } else {
        console.error("Revolut payment element not found.");
        reject("Element not found");
      }
    });
  };

  const handleNonRevolutPayment = (paymentDetails) => {
    if (paymentDetails.gatewayCheckoutMethod === "POST") {
      const form = document.createElement("form");
      form.method = "POST";
      form.action = paymentDetails.checkout_url;
      Object.entries(paymentDetails.gatewayCheckoutParams || {}).forEach(
        ([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        }
      );
      document.body.appendChild(form);
      form.submit();
    } else if (paymentDetails.gatewayCheckoutMethod === "GET") {
      window.location.href = paymentDetails.checkout_url;
    } else {
      setErrorMessage("Unsupported checkout method.");
      setShowErrorModal(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const agreementCheckbox = document.getElementById("agreementCheckbox");
    if (!agreementCheckbox.checked) {
      setErrorMessage(
        "Please accept our Booking notes and Cancellation terms to continue."
      );
      setShowErrorModal(true);
      return;
    }

    if (!validateForm()) return;

    try {
      const payload = {
        api:
          selectedHotelData?.hotelinfo?.searchedRoomDetails?.api === "GRN"
            ? 3
            : 4,
        booking_id: bookingId,
        revolutOrderId: paymentDetails.providerOrderRef,
      };

      if (
        selectedPaymentMethod?.paymentGatewayName
          .toLowerCase()
          .includes("revolut")
      ) {
        const paymentSuccess = await initializeRevolutPay(payload);
        if (!paymentSuccess) return;

        setIsLoading(true);
        const response = await axios.post(
          `${apiBookingBaseUrl}book/createOrder/`,
          payload
        );
        if (response.data.statusCode === 200) {
          navigate(`/HotelBookingOverview/${bookingId}`, {
            state: { bookingResponse: response.data, selectedHotelData },
          });
        } else {
          setErrorMessage(
            response.data.message ||
              "An unexpected error occurred. Please try again."
          );
          setShowErrorModal(true);
        }
      } else if (isAlfaMethod(selectedPaymentMethod)) {
        if (!selectedAlfaMethod) {
          setErrorMessage("Please select an Alfalah payment method.");
          setShowErrorModal(true);
          return;
        }

        setIsLoading(true);
        const returnUrl = window.location.href;
        try {
          const response = await axios.get(
            `${apiBookingBaseUrl}book/getBookingDetails/${bookingId}`,
            {
              params: {
                currency_id: currencyId,
                gateway_id: selectedPaymentMethod.id,
                returnUrl,
                paymentMethod: selectedAlfaMethod,
              },
            }
          );

          setSelectedHotelData(response.data.data);
          const transaction = response?.data?.data?.transactions[0];

          const newPaymentDetails = {
            token: transaction.token,
            providerOrderRef: transaction.providerOrderRef,
            amount: transaction.orderAmount.value,
            amountMinor: transaction.amountMinor,
            currency: transaction.orderAmount.currency,
            state: transaction.state,
            checkout_url: transaction.checkout_url,
            gatewayCheckoutMethod: transaction.gatewayCheckoutMethod,
            gatewayCheckoutParams: transaction.gatewayCheckoutParams,
            gatewayName: transaction.gatewayName,
          };
          setPaymentDetails(newPaymentDetails);

          if (response?.data?.data?.contact) {
            setFormData((prevState) => ({
              ...prevState,
              contactDetails: {
                countryCode:
                  response?.data?.data?.contact?.countryCode ||
                  prevState.contactDetails.countryCode,
                phoneNumber:
                  response?.data?.data?.contact?.phoneNumber ||
                  prevState.contactDetails.phoneNumber,
                email:
                  response?.data?.data?.contact?.email ||
                  prevState.contactDetails.email,
              },
            }));
          }

          if (response.data.data?.passengers?.length > 0) {
            const passengers = response.data.data.passengers;
            const updatedRooms = hotelTravelers.value.rooms.map((room) => ({
              adults: Array(room.adults).fill({}),
              children: Array(room.children).fill({}),
            }));

            let currentPassengerIndex = 0;
            hotelTravelers.value.rooms.forEach((roomConfig, roomIndex) => {
              for (let i = 0; i < roomConfig.adults; i++) {
                if (currentPassengerIndex < passengers.length) {
                  const passenger = passengers[currentPassengerIndex];
                  if (passenger.PassengerType === "AD") {
                    updatedRooms[roomIndex].adults[i] = {
                      title: passenger.PassengerTitle,
                      firstName: passenger.PassengerFirstName,
                      lastName: passenger.PassengerLastName,
                      email: passenger.email,
                      nationality: passenger.PassengerNationality,
                    };
                    currentPassengerIndex++;
                  }
                }
              }

              for (let i = 0; i < roomConfig.children; i++) {
                if (currentPassengerIndex < passengers.length) {
                  const passenger = passengers[currentPassengerIndex];
                  if (passenger.PassengerType === "CD") {
                    updatedRooms[roomIndex].children[i] = {
                      title: passenger.PassengerTitle,
                      firstName: passenger.PassengerFirstName,
                      lastName: passenger.PassengerLastName,
                      email: passenger.email,
                      nationality: passenger.PassengerNationality,
                      age: passenger.age,
                    };
                    currentPassengerIndex++;
                  }
                }
              }
            });

            setFormData((prevState) => ({
              ...prevState,
              rooms: updatedRooms,
            }));
          }

          handleNonRevolutPayment(newPaymentDetails);
        } catch (error) {
          console.error("Error fetching booking details for Alfa:", error);
          setErrorMessage("Error preparing payment. Please try again.");
          setShowErrorModal(true);
        } finally {
          setIsLoading(false);
        }
      } else {
        handleNonRevolutPayment(paymentDetails);
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "An error occurred during booking."
      );
      setShowErrorModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingForChange = (e) => {
    setBookingFor(e.target.value);
  };

  const handleErrorCloseModal = () => {
    setShowErrorModal(false);
  };

  useEffect(() => {
    return () => {
      debouncedApiCall.cancel();
      debouncedApiCallHotel.cancel();
    };
  }, []);

  return (
    <>
      <main className="hotelListing-page">
        {isLoading && (
          <div className="hotelLoadingOverlay">
            <Lottie animationData={hotelLoader} loop autoplay />
          </div>
        )}
        <section className="hotelListingPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="hotelListingNavBorder"></div>
        </section>
        <section>
          <div className="flightBookingDetailsMain">
            {showErrorModal && (
              <div
                className={`modal-overlay1 ${showErrorModal ? "active" : ""}`}
              >
                <div className="modal-content11">
                  <button
                    className="modal-close11"
                    onClick={handleErrorCloseModal}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                  <img
                    src={GLOBAl.sessionExpired}
                    alt="Clock icon"
                    className="modal-icon"
                  />
                  <h2>{errorMessage}</h2>
                </div>
              </div>
            )}
            <HotelBookingLeftSummary selectedHotelData={selectedHotelData} />
            <div className="hotelBookingDetailsSectionRight">
              <form onSubmit={handleSubmit}>
                <HotelTravelersContactDetails
                  PhoneInput={PhoneInput}
                  handleContactDetailsChanges={handleContactDetailsChanges}
                  formData={formData}
                  invalidFields={invalidFields}
                  passengersInputsRef={passengersInputsRef}
                />
                <HotelTravelersBookingDetails
                  Select={Select}
                  titleOptions={titleOptions}
                  formData={formData}
                  handleInputChange={handleInputChange}
                  bookingFor={bookingFor}
                  handleBookingForChange={handleBookingForChange}
                  errorMessages={errorMessages}
                  hotelTravelers={hotelTravelers}
                  selectedHotelData={selectedHotelData}
                  invalidFields={invalidFields}
                  passengersInputsRef2={passengersInputsRef2}
                />
                <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1">
                  <div className="flightBookingDetailsHeading">
                    <h5>Enter Payment Details</h5>
                  </div>
                  <div className="flightBookingDetailsBorder"></div>
                  <div className="flightBookingPaymentMethod">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`flightBookingPaymentMethods ${
                          selectedPaymentMethod?.id === method.id
                            ? "active"
                            : ""
                        }`}
                        onClick={() => handlePaymentMethodSelection(method)}
                      >
                        {method.paymentGatewayName
                          .toLowerCase()
                          .includes("revolut") && <RevolutSVGComponent />}
                        {(method.paymentGatewayName
                          .toLowerCase()
                          .includes("alfalah") ||
                          method.paymentGatewayName
                            .toLowerCase()
                            .includes("alfa")) && <AlfalahSVGComponent />}
                        {!method.paymentGatewayName
                          .toLowerCase()
                          .includes("alfalah") &&
                          !method.paymentGatewayName
                            .toLowerCase()
                            .includes("alfa") &&
                          !method.paymentGatewayName
                            .toLowerCase()
                            .includes("revolut") && (
                            <i className="fa-brands fa-credit-card"></i>
                          )}
                        <span>{method.paymentGatewayName}</span>
                      </div>
                    ))}
                  </div>
                  {selectedPaymentMethod?.paymentGatewayName
                    .toLowerCase()
                    .includes("revolut") && (
                    <div id="revolut-pay" style={{ display: "none" }}></div>
                  )}
                  {isAlfaMethod(selectedPaymentMethod) && (
                    <div className="flightBookingPaymentMethod">
                      <div className="flightBookingPaymentMethod">
                        <input
                          type="radio"
                          id="credit_debit_card"
                          value="credit_debit_card"
                          checked={selectedAlfaMethod === "credit_debit_card"}
                          onChange={(e) =>
                            setSelectedAlfaMethod(e.target.value)
                          }
                        />
                        <label htmlFor="credit_debit_card">
                          Credit/Debit Card
                        </label>
                      </div>
                      <div className="flightBookingPaymentMethod">
                        <input
                          type="radio"
                          id="alfalah_account"
                          value="alfalah_account"
                          checked={selectedAlfaMethod === "alfalah_account"}
                          onChange={(e) =>
                            setSelectedAlfaMethod(e.target.value)
                          }
                        />
                        <label htmlFor="alfalah_account">Alfalah Account</label>
                      </div>
                      <div className="flightBookingPaymentMethod">
                        <input
                          type="radio"
                          id="alfa_wallet"
                          value="alfa_wallet"
                          checked={selectedAlfaMethod === "alfa_wallet"}
                          onChange={(e) =>
                            setSelectedAlfaMethod(e.target.value)
                          }
                        />
                        <label htmlFor="alfa_wallet">Alfa Wallet</label>
                      </div>
                    </div>
                  )}

                  <div className="passengerCardDetailsForm">
                    {paymentDetails &&
                    paymentDetails.state.toLowerCase() === "pending" ? (
                      <div id="revolut-pay" style={{ display: "none" }}></div>
                    ) : null}
                    <div className="revoltPaymentMain">
                      <p>
                        We don’t hold your card details so its fully secure.
                      </p>
                      <div className="revoltPaymentSSL">
                        <img src={HOTELS.SSLPIC} alt="sslPic" />
                        <p>SSL certificate is on on the site </p>
                      </div>
                    </div>
                  </div>
                  <div className="FlightDetailsAgreements">
                    <div className="flightBookingPassengersCheckBoxes">
                      <div className="flightBookingPassengersCheckBoxesRow"></div>
                      <div className="flightBookingPassengersCheckBoxesRow">
                        <div className="flightBookingPassengersCheckCol">
                          <input
                            className="flightBookingPassCheckboxes"
                            type="checkbox"
                            defaultValue
                            id="agreementCheckbox"
                          />
                          <label
                            className="flightBookingPassCheckboxesLabel"
                            htmlFor="agreementCheckbox"
                          >
                            I agree with the{" "}
                            <Link
                              // type="button"
                              // data-bs-toggle="modal"
                              // data-bs-target="#exampleModal11"
                              to="/terms&Conditions"
                              target="_blank"
                            >
                              Terms & Conditions
                              {/* Booking Notes */}
                            </Link>{" "}
                            and{" "}
                            <Link
                              // type="button"
                              // data-bs-toggle="modal"
                              // data-bs-target="#exampleModal1"
                              to="/privacyPolicy"
                              target="_blank"
                            >
                              {/* Cancellation Terms & Conditions */}
                              Privacy Policy
                            </Link>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {(paymentDetails?.state.toLowerCase() === "pending" ||
                  paymentDetails?.state.toLowerCase() === "authorised") && (
                  <div className="FlightDetailsEndingDiv">
                    <button type="submit">
                      Pay {selectedHotelData?.currency}{" "}
                      {selectedHotelData?.amount}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
        <HotelBookingPopups />
        <div
          className="modal fade"
          id="exampleModaler"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog viewRoomPolicyDialog">
            <div className="modal-content viewRoomPolicyContent">
              <div className="modal-header viewRoomPolicyHeader">
                <i
                  className="fas fa-times"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  role="button"
                ></i>
              </div>
              <div className="modal-body viewRoomPolicyBody">
                <h2 className="viewRoomPolicyTitle">Policies</h2>
                <div className="inquiryFormBorder viewRoomPolicyBorder"></div>
                <div className="hotelDetailPopularAmenitiesCard">
                  <div className="hotelDetailPoliciesMain">
                    {rulesData?.ratePolicy?.checkinTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-in</h6>
                        <p>
                          Check-in time starts at{" "}
                          {rulesData.ratePolicy.checkinTime}
                        </p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.checkoutTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-out</h6>
                        <p>
                          Check-out time is {rulesData.ratePolicy.checkoutTime}
                        </p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.checkinEndTime && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Check-in End Time</h6>
                        <p>
                          Check-in End time is{" "}
                          {rulesData.ratePolicy.checkinEndTime}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="hotelDetailPoliciesMain">
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                      <h6>Cancellation Policy</h6>
                      {rulesData?.cancellation_rules?.statusText && (
                        <p className="cancellation-status">
                          {rulesData.cancellation_rules.statusText}
                        </p>
                      )}
                      {rulesData?.cancellation_rules
                        ?.noCancellationFeeMessage && (
                        <p>
                          {
                            rulesData.cancellation_rules
                              .noCancellationFeeMessage
                          }
                        </p>
                      )}
                      {rulesData?.cancellation_rules?.amount_type && (
                        <p>
                          <strong>Amount Type: </strong>
                          {rulesData.cancellation_rules.amount_type
                            ? rulesData.cancellation_rules.amount_type
                                .charAt(0)
                                .toUpperCase() +
                              rulesData.cancellation_rules.amount_type
                                .slice(1)
                                .toLowerCase()
                            : ""}
                        </p>
                      )}
                    </div>
                  </div>
                  {rulesData?.ratePolicy?.remarks && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Remarks</h6>
                      <div
                        className="viewRoomPolicyRemarks"
                        dangerouslySetInnerHTML={{
                          __html: rulesData.ratePolicy.remarks,
                        }}
                      ></div>
                    </div>
                  )}
                  {rulesData?.ratePolicy?.comments && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Comments</h6>
                      <div
                        className="viewRoomPolicyRemarks"
                        dangerouslySetInnerHTML={{
                          __html: rulesData.ratePolicy.comments,
                        }}
                      />
                    </div>
                  )}
                  {rulesData?.ratePolicy?.paxComments && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Pax Comments</h6>
                      <div className="viewRoomPolicyRemarks">
                        {rulesData?.ratePolicy?.paxComments}
                      </div>
                    </div>
                  )}
                  <div className="hotelDetailPoliciesMain">
                    {rulesData?.ratePolicy?.promotions &&
                    rulesData.ratePolicy.promotions.length > 0 ? (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Promotions</h6>
                        <p>{rulesData.ratePolicy.promotions}</p>
                      </div>
                    ) : (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Promotions</h6>
                        <p>N/A</p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.boardType && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Board Type</h6>
                        <p>{rulesData.ratePolicy.boardType}</p>
                      </div>
                    )}
                    {rulesData?.ratePolicy?.mandatoryTaxNote && (
                      <div className="hotelDetailPoliciesParts viewRoomPolicyParts">
                        <h6>Mandatory Tax Note</h6>
                        <p>{rulesData.ratePolicy.mandatoryTaxNote}</p>
                      </div>
                    )}
                  </div>
                  {rulesData?.ratePolicy?.mealplan && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Meal Plan</h6>
                      <div className="viewRoomPolicyRemarks">
                        {rulesData?.ratePolicy?.mealplan}
                      </div>
                    </div>
                  )}
                  {rulesData?.fare && (
                    <div className="hotelDetailPoliciesParts viewRoomPolicyParts1">
                      <h6>Rate Information</h6>
                      <p>
                        Base Price: {rulesData.fare.currency}{" "}
                        {rulesData.fare.basePrice}
                      </p>
                      <p>
                        Price Per Night: {rulesData.fare.currency}{" "}
                        {rulesData.fare.pricePerNight}
                      </p>
                      {rulesData.fare.components?.map((component, index) => (
                        <p key={index}>
                          {component.name}: {component.currency}{" "}
                          {component.amount}
                          <strong>
                            {component.included
                              ? " (Included)"
                              : " (Pay At Hotel)"}
                          </strong>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default HotelBookingDetails;
