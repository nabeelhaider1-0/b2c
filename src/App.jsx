/* eslint-disable react/prop-types */
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";
import "./App.css";
import ContactUs from "./components/contactus/ContactUs";
import PrivacyPolicy from "./components/privacyPolicy/PrivacyPolicy";
import TermsAndConditions from "./components/TermsAndConditions/TermsAndConditions";
import AboutUs from "./components/AboutUs/AboutUs";
import SignUp from "./components/LoginAndSignUp/SignUp";
import Login from "./components/LoginAndSignUp/Login";
import SignUpAgent from "./components/LoginAndSignUp/SignUpAgent";
import ForgetPassword from "./components/LoginAndSignUp/ForgetPassword";
import PasswordOTP from "./components/LoginAndSignUp/PasswordOTP";
import ResetPassword from "./components/LoginAndSignUp/ResetPassword";
import RefundProtect from "./components/Products/RefundProtect";
import SmartDelay from "./components/Products/SmartDelay";
import Entertainer from "./components/Products/Entertainer";
import Profile from "./components/Profile/Profile";
import Packages from "./components/Products/Packages";
import Insurance from "./components/Products/Insurance";
import Transfers from "./components/Transfers/Transfers";
import Visa from "./components/Visa/Visa";
import Attractions from "./components/Attractions/Attractions";
import MyBookings from "./components/My Bookings/MyBookingsSignOut";
import FAQs from "./components/FAQs/FAQs";
import HomePage from "./components/Homepage/HomePage";
import FlightsHomepage from "./components/Homepage/FlightsHomepage";
import FlightBookingDetails from "./components/FlightsListing/FlightBooking/FlightBookingDetails";
import MyBookingsMain from "./components/My Bookings/MyBookingsMain";
import HotelListing from "./components/Hotels/HotelListing";
import { useEffect, useState } from "react";
import NotFoundPage from "./components/NotFoundPage/NotFoundPage";
import WebsiteUnderConstruction from "./components/NotFoundPage/WebsiteUnderConstruction";
import FlightPayementDetails from "./components/FlightsListing/FlightBooking/FlightBookingConfirmation";
import Cookies from "js-cookie";
import HotelsHomepage from "./components/Homepage/HotelsHomepage";
import LoginEmail from "./components/LoginAndSignUp/LoginEmail";
import LoginEmailOTP from "./components/LoginAndSignUp/LoginEmailOTP";
import Callback from "./components/LoginAndSignUp/Callback";
import FlightsModifySearch from "./components/FlightsListing/FlightsModifySearch";
import OfflinePage from "./components/NotFoundPage/OfflinePage";
import BookingFailurePage from "./components/FlightsListing/FlightBooking/BookingFailurePage";
import PaymentFailurePage from "./components/FlightsListing/FlightBooking/PaymentFailurePage";
import HotelDetails from "./components/Hotels/HotelDetails/HotelDetails";
import HotelBookingDetails from "./components/Hotels/HotelBooking/HotelBookingDetails";
import HotelBookingOverview from "./components/Hotels/HotelBooking/HotelBookingOverview";
//// Direct Payments Link Related Components///////////
import PaymentPage from "./components/DirectPayments/PaymentPage";
import {
  SuccessPage,
  FailurePage,
  CancelPage,
} from "./components/DirectPayments/RedirectPages";
import PaymentFailurePageHotel from "./components/Hotels/HotelBooking/PaymentFailurePage";
import FlightsListingOneWay from "./components/FlightsListing/FlightsListingOneWay";
import FlightsListingRoundAndMulticty from "./components/FlightsListing/FlightsListingRoundAndMulticity";
import VerifyEmail from "./components/LoginAndSignUp/VerifyEmail";
import axios from "axios";
import UmrahLandingPage from "./components/Umrah/UmrahLandingPage/UmrahLandingPage";
import UmrahStaticPackagesListing from "./components/Umrah/StaticPackages/UmrahStaticPackagesListing";
import StaticPackagesDetails from "./components/Umrah/StaticPackages/StaticPackagesDetails/StaticPackagesDetails";
import StaticPackagesCheckout from "./components/Umrah/StaticPackages/StaticPackagesCheckoutPage/StaticPackagesCheckout";
// Add this component for auth protection
const PublicRoute = ({ children }) => {
  const authToken = Cookies.get("authToken");

  // If user is authenticated, redirect to home
  if (authToken) {
    return <Navigate to="/" replace />;
  }

  return children;
};
// Token refresh logic
const setupTokenRefresh = () => {
  const checkToken = async () => {
    const accessToken = Cookies.get("authToken");
    const refreshToken = Cookies.get("refreshToken");

    if (!accessToken || !refreshToken) {
      console.log("No tokens found, user is not logged in");
      return; // No tokens, user is not logged in
    }

    const decodedToken = jwtDecode(accessToken);
    if (!decodedToken || !decodedToken.exp) {
      console.error("Invalid access token");
      Cookies.remove("authToken");
      Cookies.remove("refreshToken");
      navigate('/login?message=Session%20Expired,%20please%20login%20again');
      return;
    }

    const currentTime = Math.floor(Date.now() / 1000);
    const tokenExpired = decodedToken.exp < currentTime + 60; // Refresh 1 minute before expiry

    if (tokenExpired) {
       console.log('Access token expired, refreshing...');
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
          { refreshToken }
        );

        if (response.data.success && response.status === 200) {
          Cookies.set("authToken", response.data.data.accessToken, {
            expires: 7,
          });
          if (response.data.data.refreshToken) {
            Cookies.set("refreshToken", response.data.data.refreshToken, {
              expires: 10,
            });
          }
        } else {
          throw new Error("Refresh token request failed");
        }
      } catch (error) {
        console.error("Token refresh failed:", error);
        Cookies.remove("authToken");
        Cookies.remove("refreshToken");
        navigate('/login?message=Session%20Expired,%20please%20login%20again');
      }
    }
  };

  const intervalId = setInterval(checkToken, 25 * 60 * 1000);
  // console.log("Token refresh setup complete, checking every 25 minutes");
  return () => clearInterval(intervalId);
};

// Token refresh wrapper component
export const TokenRefreshWrapper = () => {
  const cleanup = setupTokenRefresh();
  return cleanup;
};
// Component to handle root path logic
const RootRouteHandler = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const accessToken = queryParams.get("access_token");
    const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;
    if (accessToken) {
      //setIsLoading(true);
      const fetchUserProfile = async () => {
        try {
          const response = await axios.get(`${apiBaseUrl}/auth/profile`, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          });
          if (response.data.success) {
            // Store user session in cookies
            Cookies.set("authToken", accessToken, { expires: 7 });
            Cookies.set("user", JSON.stringify(response.data.user), {
              expires: 7,
            });
            localStorage.setItem(
              "user",
              JSON.stringify(response.data.data.user)
            );
            // Remove access_token from URL
            window.history.replaceState({}, document.title, location.pathname);
          } else {
            console.error(
              "Failed to fetch user profile:",
              response.data.message
            );
            // Optionally, handle invalid token (e.g., clear cookies, show error)
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          // Optionally, handle error (e.g., redirect to login)
        } finally {
          setIsLoading(false);
          // Redirect to /en/flights regardless of success or failure
          window.location.replace("/en/flights");
        }
      };

      fetchUserProfile();
    }
  }, [location.search]);

  // If no access_token, redirect immediately
  if (!new URLSearchParams(location.search).get("access_token")) {
    return <Navigate to="/en/flights" replace />;
  }

  // Show loading state while fetching profile
  //return isLoading ? <div>Loading...</div> : null;
};
function App() {
  // Add offline detection
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    TokenRefreshWrapper();

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Show offline page if there's no internet
  // if (isOffline) {
  //   return <OfflinePage />;
  // }

  const FlightsTypeHandler = () => {
    const { tripType } = useParams();

    if (tripType === "one-way") {
      return <FlightsListingOneWay />;
    }

    if (tripType === "round-trip" || tripType === "multicity") {
      return <FlightsListingRoundAndMulticty />;
    }

    return <div>Invalid Trip Type</div>;
  };

  return (
    <>
      <Router>
        {" "}
        <Routes>
          <Route path="/" element={<RootRouteHandler />} />

          {/* Main /en route without a tab */}
          <Route path="/en" element={<HomePage />} />

          {/* Dynamic route for active tabs */}
          <Route path="/en/:tabName" element={<HomePage />} />
          {/*Route For Page Not Found page */}
          <Route path="*" element={<NotFoundPage />} />
          <Route
            exact
            path="/Flights"
            element={
              <>
                <FlightsHomepage />
              </>
            }
          />
          <Route
            exact
            path="/Hotels"
            element={
              <>
                <HotelsHomepage />
              </>
            }
          />
          <Route
            exact
            path="/Umrah"
            element={
              <>
                <UmrahLandingPage />
              </>
            }
          />
          <Route
            exact
            path="/UmrahStaticPackagesListing"
            element={
              <>
                <UmrahStaticPackagesListing />
              </>
            }
          />
          <Route
            exact
            path="/UmrahStaticPackagesDetails"
            element={
              <>
                <StaticPackagesDetails />
              </>
            }
          />
          <Route
            exact
            path="/StaticPackagesCheckout"
            element={
              <>
                <StaticPackagesCheckout />
              </>
            }
          />
          {/*Route For Website Under Construction page */}
          <Route
            exact
            path="/WebsiteUnderConstruction"
            element={
              <>
                <WebsiteUnderConstruction />
              </>
            }
          />

          <Route
            exact
            path="/en/flights/search/:searchId/:additionalParam/:tripType"
            element={<FlightsTypeHandler />}
          />
          <Route
            exact
            path="/en/flights/search/:searchId/:tripType"
            element={<FlightsTypeHandler />}
          />
          <Route
            exact
            path="/FlightsModifySearch"
            element={
              <>
                <FlightsModifySearch />
              </>
            }
          />
          <Route
            exact
            path="/FlightBookingDetails/:id"
            element={
              <>
                <FlightBookingDetails />
              </>
            }
          />
          <Route
            exact
            path="/FlightPaymentDetails/:id"
            element={
              <>
                <FlightPayementDetails />
              </>
            }
          />
          <Route
            exact
            path="/PaymentFailurePage"
            element={
              <>
                <PaymentFailurePage />
              </>
            }
          />
          <Route
            exact
            path="/PaymentFailurePageHotel"
            element={
              <>
                <PaymentFailurePageHotel />
              </>
            }
          />
          <Route
            exact
            path="/BookingFailurePage"
            element={
              <>
                <BookingFailurePage />
              </>
            }
          />
          <Route
            exact
            path="/contactUs"
            element={
              <>
                <ContactUs />
              </>
            }
          />
          <Route
            exact
            path="/AboutUs"
            element={
              <>
                <AboutUs />
              </>
            }
          />
          <Route
            exact
            path="/FAQs"
            element={
              <>
                <FAQs />
              </>
            }
          />
          <Route
            exact
            path="/privacyPolicy"
            element={
              <>
                <PrivacyPolicy />
              </>
            }
          />
          <Route
            exact
            path="/terms&Conditions"
            element={
              <>
                <TermsAndConditions />
              </>
            }
          />
          <Route
            exact
            path="/signUp"
            element={
              <>
                <SignUp />
              </>
            }
          />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route
            exact
            path="/callback"
            element={
              <>
                {/* <Auth0Provider
                  domain={domain}
                  clientId={clientId}
                  authorizationParams={{ redirect_uri: window.location.origin }}
                > */}
                <Callback />
                {/* </Auth0Provider> */}
              </>
            }
          />
          <Route
            exact
            path="/signUpAgent"
            element={
              <>
                <SignUpAgent />
              </>
            }
          />
          <Route
            exact
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            exact
            path="/loginEmail"
            element={
              <PublicRoute>
                <LoginEmail />
              </PublicRoute>
            }
          />
          <Route
            exact
            path="/loginEmailOTP"
            element={
              <PublicRoute>
                <LoginEmailOTP />
              </PublicRoute>
            }
          />
          <Route
            exact
            path="/forgetPassword"
            element={
              <>
                <ForgetPassword />
              </>
            }
          />
          <Route
            exact
            path="/passwordOTP"
            element={
              <>
                <PasswordOTP />
              </>
            }
          />
          <Route
            exact
            path="/resetPassword"
            element={
              <>
                <ResetPassword />
              </>
            }
          />
          <Route
            exact
            path="/refundProtect"
            element={
              <>
                <RefundProtect />
              </>
            }
          />
          <Route
            exact
            path="/smartDelay"
            element={
              <>
                <SmartDelay />
              </>
            }
          />
          <Route
            exact
            path="/Entertainer"
            element={
              <>
                <Entertainer />
              </>
            }
          />
          <Route
            exact
            path="/Packages"
            element={
              <>
                <Packages />
              </>
            }
          />
          <Route
            exact
            path="/Insurance"
            element={
              <>
                <Insurance />
              </>
            }
          />

          <Route
            exact
            path="/Transfers"
            element={
              <>
                <Transfers />
              </>
            }
          />
          <Route
            exact
            path="/Visa"
            element={
              <>
                <Visa />
              </>
            }
          />
          <Route
            exact
            path="/Attractions"
            element={
              <>
                <Attractions />
              </>
            }
          />
          {/* <Route
            exact
            path="/MyBookings"
            element={
              <>
                <PrivteRoute>
                  <MyBookings />
                </PrivteRoute>
              </>
            }
          />
          <Route
            exact
            path="/MyBookingsMain"
            element={
              <>
                <PrivteRoute></PrivteRoute>
                <MyBookingsMain />
              </>
            }
          /> */}
          {/* <Route
            exact
            path="/MyBookingsMain"
            element={
              Cookies.get("authToken") ? ( // Check if user is authenticated
                <MyBookingsMain /> // Show MyBookingsMain if authenticated
              ) : (
                <MyBookings /> // Show MyBookings if not authenticated
              )
            }
          /> */}
          <Route
            exact
            path="/Bookings"
            element={<MyBookings />} // Show MyBookingsMain if authenticated
          />
          <Route
            exact
            path="/MyBookings"
            element={<MyBookingsMain />} // Show MyBookingsMain if authenticated
          />
          <Route
            exact
            path="/en/hotels/search/:searchId/:additionalParam"
            element={
              <>
                <HotelListing />
              </>
            }
          />
          <Route
            exact
            path="/HotelDetails/:searchId/:hotelId"
            element={
              <>
                <HotelDetails />
              </>
            }
          />
          <Route
            exact
            path="/HotelBookingDetails/:bookingId"
            element={
              <>
                <HotelBookingDetails />
              </>
            }
          />
          <Route
            exact
            path="/HotelBookingOverview/:bookingId"
            element={
              <>
                <HotelBookingOverview />
              </>
            }
          />
          <Route
            exact
            path="/profile"
            element={
              <>
                <Profile />
              </>
            }
          />
          <Route exact path="/offline" element={<OfflinePage />} />
          <Route path="/pay/:payment_id" element={<PaymentPage />} />
          <Route path="/pay/success" element={<SuccessPage />} />
          <Route path="/pay/failure" element={<FailurePage />} />
          <Route path="/pay/cancel" element={<CancelPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
