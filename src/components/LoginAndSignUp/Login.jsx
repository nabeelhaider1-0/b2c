import { Link, useNavigate } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import "./Login.css";
import { useLayoutEffect, useState } from "react";
import LoginSwiper from "./LoginSwiper";
import Footer from "../footer/Footer";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import Cookies from "js-cookie";
import { GLOBAl } from "../../config/constants";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
} from "firebase/auth";
import { initializeApp } from "firebase/app";

const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqV6OkSwvlKGDLaiqR_KUvH_Rb7Xo9Sww",
  authDomain: "escapera-android-app.firebaseapp.com",
  projectId: "escapera-android-app",
  storageBucket: "escapera-android-app.firebasestorage.app",
  messagingSenderId: "545702392365",
  appId: "1:545702392365:web:c7bbefed9f504bdac47ea4",
  measurementId: "G-Q40X1EEZRD",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const Login = () => {
  const [passwordShown, setPasswordShown] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    provider: "email",
  });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResendLink, setShowResendLink] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => setPasswordShown(!passwordShown);

  const validateField = (name, value) => {
    switch (name) {
      case "email":
        if (!value) return "Please enter an email address";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? "Invalid email format" : "";
      case "password":
        return !value ? "Please enter a password" : "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
    setErrorMessage("");
    setSuccessMessage("");
  };

  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("login-page");
    if (aboutBgElements.length > 0) {
      aboutBgElements[0].scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    const { email, password } = formData;

    // Validate fields
    const newErrors = {
      email: validateField("email", email),
      password: validateField("password", password),
    };
    setErrors(newErrors);

    if (newErrors.email || newErrors.password) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${apiBaseUrl}/auth/login`, {
        email,
        password,
        provider: "email",
      });

      if (response.data.success) {
        if (!response.data.is_verified) {
          setSuccessMessage("Please verify your email first.");
          setShowResendLink(true);
          setIsLoading(false);
          return;
        }
        const { accessToken, refreshToken, user } = response.data.data;
        Cookies.set("authToken", accessToken, { expires: 7 });
        Cookies.set("refreshToken", refreshToken, { expires: 7 });
        localStorage.setItem("user", JSON.stringify(user));

        navigate("/", { state: { user } });
      } else {
        setErrorMessage(
          response.data.message || "Login failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Login failed:", error);
      const message =
        error.response?.data?.message ||
        "Invalid email or password. Please try again.";
      if (message.includes("not verified")) {
        setErrorMessage("Your email is not verified.");
        setShowResendLink(true);
      } else {
        setErrorMessage(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${apiBaseUrl}/auth/resend-verification-link`,
        { email: formData.email },
        { headers: { Authorization: `Bearer ${Cookies.get("authToken")}` } }
      );

      if (response.data.success) {
        setSuccessMessage("Verification link resent. Please check your email.");
        setPopupMessage(
          "A new verification link has been sent to your email. Please check your inbox and click the link to verify your account."
        );
        setShowPopup(true);
      } else {
        setErrorMessage(
          response.data.message || "Failed to resend verification link."
        );
      }
    } catch (error) {
      console.error("Resend verification failed:", error);
      setErrorMessage(
        error.response?.data?.message || "Failed to resend verification link."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (providerName, providerInstance) => {
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const result = await signInWithPopup(auth, providerInstance);
      const idToken = await result.user.getIdToken();
      const email = result.user.email;

      const response = await axios.post(`${apiBaseUrl}/auth/login`, {
        provider: providerName,
        token: idToken,
        email: email,
      });

      if (response.data.success) {
        const { accessToken, refreshToken, user } = response.data.data;
        Cookies.set("authToken", accessToken, { expires: 7 });
        Cookies.set("refreshToken", refreshToken, { expires: 7 });
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/", { state: { user } });
      } else {
        setErrorMessage(
          response.data.message ||
            `${providerName} login failed. Please try again.`
        );
      }
    } catch (error) {
      // Handle popup closed by user
      if (error.code === "auth/popup-closed-by-user") {
        setIsLoading(false); // Reset loading state
        return; // Exit without showing an error message
      }
      if (error.code === "auth/account-exists-with-different-credential") {
        const email = error.customData?.email;
        let pendingCred = null;
        if (providerName === "google") {
          pendingCred = GoogleAuthProvider.credentialFromError(error);
        } else if (providerName === "facebook") {
          pendingCred = FacebookAuthProvider.credentialFromError(error);
        } else if (providerName === "apple") {
          pendingCred = OAuthProvider.credentialFromError(error);
        }

        if (pendingCred && email) {
          setErrorMessage(
            `This email is already registered with another provider. Please sign in with the original provider or use a different email.`
          );
          setPopupMessage(
            `The email ${email} is already in use. Please sign in via the login page with the original provider (Google, Facebook, Apple, or Email/Password) or use a different email.`
          );
          setShowPopup(true);
        } else {
          setErrorMessage(
            `${providerName} login failed. Unable to process credentials or email. Please try again.`
          );
          setPopupMessage(
            `Unable to process the ${providerName} login. Please try again or use a different email.`
          );
          setShowPopup(true);
        }
      } else {
        console.error(`${providerName} login error:`, error);
        setErrorMessage(
          error.response?.data?.message ||
            `${providerName} login failed. Please try again.`
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider();
    handleSocialLogin("google", provider);
  };

  const handleFacebookLogin = () => {
    const provider = new FacebookAuthProvider();
    handleSocialLogin("facebook", provider);
  };

  const handleAppleLogin = () => {
    const provider = new OAuthProvider("apple.com");
    provider.addScope("email");
    provider.addScope("name");
    handleSocialLogin("apple", provider);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <main className="login-page">
        <section className="loginpage">
          {showPopup && (
            <div className="SignUpPopup">
              <div className="signUpPopupContent">
                <span className="signUpPopupContentClose" onClick={closePopup}>
                  <i className="fa fa-times"></i>
                </span>
                <img src={GLOBAl.emailVerification} alt="Email Verification" />
                <h3>Login Issue</h3>
                <p>{popupMessage}</p>
                <button
                  className="downloadAppNav"
                  onClick={() => navigate("/login")}
                >
                  Go to Login Page
                </button>
              </div>
            </div>
          )}
          <header className="headernav">
            <Navbar />
          </header>
          <div className="loginPart">
            {isLoading && (
              <div className="loginloadingOverlay">
                <Lottie animationData={authAnim} loop autoplay />
              </div>
            )}
            <div className="loginPartRow row">
              <svg
                width="113"
                className="loginBGUser"
                height="158"
                viewBox="0 0 113 158"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.64">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M33.9961 54.3125C28.7581 54.3125 23.7346 56.3933 20.0307 60.0971C16.3269 63.801 14.2461 68.8245 14.2461 74.0625C14.2461 79.3005 16.3269 84.324 20.0307 88.0279C23.7346 91.7317 28.7581 93.8125 33.9961 93.8125C39.2341 93.8125 44.2576 91.7317 47.9614 88.0279C51.6653 84.324 53.7461 79.3005 53.7461 74.0625C53.7461 68.8245 51.6653 63.801 47.9614 60.0971C44.2576 56.3933 39.2341 54.3125 33.9961 54.3125ZM4.37109 74.0625C4.37109 66.2055 7.49229 58.6702 13.0481 53.1145C18.6038 47.5587 26.1391 44.4375 33.9961 44.4375C41.8531 44.4375 49.3884 47.5587 54.9441 53.1145C60.4999 58.6702 63.6211 66.2055 63.6211 74.0625C63.6211 81.9195 60.4999 89.4548 54.9441 95.0105C49.3884 100.566 41.8531 103.688 33.9961 103.688C26.1391 103.688 18.6038 100.566 13.0481 95.0105C7.49229 89.4548 4.37109 81.9195 4.37109 74.0625Z"
                    fill="var(--primary-color)"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M33.9977 103.688C26.7037 103.688 19.5522 105.707 13.3358 109.523C7.11939 113.338 2.0808 118.8 -1.22153 125.304C-1.51525 125.882 -1.92002 126.397 -2.41272 126.819C-2.90542 127.241 -3.47641 127.562 -4.09308 127.763C-4.70975 127.964 -5.36002 128.042 -6.00677 127.992C-6.65352 127.942 -7.28409 127.765 -7.86246 127.471C-8.44084 127.178 -8.95569 126.773 -9.37764 126.28C-9.79958 125.788 -10.1203 125.217 -10.3216 124.6C-10.5229 123.983 -10.6007 123.333 -10.5507 122.686C-10.5007 122.039 -10.3237 121.409 -10.03 120.83C-5.90266 112.699 0.39579 105.87 8.1671 101.1C15.9384 96.3291 24.879 93.8039 33.9977 93.8039C43.1163 93.8039 52.0569 96.3291 59.8282 101.1C67.5995 105.87 73.898 112.699 78.0254 120.83C78.6186 121.999 78.7234 123.354 78.317 124.6C77.9105 125.845 77.0259 126.878 75.8578 127.471C74.6897 128.065 73.3338 128.17 72.0884 127.763C70.843 127.357 69.8101 126.472 69.2169 125.304C65.9152 118.799 60.8769 113.336 54.6604 109.52C48.444 105.704 41.2921 103.688 33.9977 103.688ZM58.6852 34.5625C58.6852 33.253 59.2054 31.9971 60.1313 31.0712C61.0573 30.1452 62.3132 29.625 63.6227 29.625H93.2477C94.5572 29.625 95.813 30.1452 96.739 31.0712C97.665 31.9971 98.1852 33.253 98.1852 34.5625C98.1852 35.872 97.665 37.1279 96.739 38.0538C95.813 38.9798 94.5572 39.5 93.2477 39.5H63.6227C62.3132 39.5 61.0573 38.9798 60.1313 38.0538C59.2054 37.1279 58.6852 35.872 58.6852 34.5625Z"
                    fill="var(--primary-color)"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M78.4336 14.8125C79.7431 14.8125 80.999 15.3327 81.9249 16.2587C82.8509 17.1846 83.3711 18.4405 83.3711 19.75V49.375C83.3711 50.6845 82.8509 51.9404 81.9249 52.8663C80.999 53.7923 79.7431 54.3125 78.4336 54.3125C77.1241 54.3125 75.8682 53.7923 74.9423 52.8663C74.0163 51.9404 73.4961 50.6845 73.4961 49.375V19.75C73.4961 18.4405 74.0163 17.1846 74.9423 16.2587C75.8682 15.3327 77.1241 14.8125 78.4336 14.8125Z"
                    fill="var(--primary-color)"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M42.5294 25.3639C39.7118 24.9078 36.8617 24.6815 34.0073 24.6875H33.9974C23.2554 24.6875 12.7547 27.8729 3.82304 33.8408C-5.10861 39.8087 -12.07 48.2912 -16.1808 58.2155C-20.2915 68.1398 -21.3671 79.0602 -19.2715 89.5958C-17.1758 100.131 -12.003 109.809 -4.40729 117.405C3.18845 125 12.866 130.173 23.4016 132.269C33.9372 134.365 44.8576 133.289 54.7819 129.178C64.7063 125.067 73.1887 118.106 79.1566 109.174C85.1246 100.243 88.3099 89.742 88.3099 79V78.9901C88.3158 76.1358 88.0895 73.2857 87.6335 70.468C87.5189 69.8234 87.5337 69.1624 87.677 68.5236C87.8202 67.8847 88.0891 67.2807 88.468 66.7468C88.8468 66.2128 89.3281 65.7595 89.8838 65.4133C90.4394 65.0671 91.0584 64.8348 91.7047 64.73C92.351 64.6253 93.0117 64.6501 93.6483 64.803C94.2849 64.956 94.8847 65.234 95.4128 65.621C95.941 66.0079 96.3869 66.496 96.7246 67.0569C97.0624 67.6177 97.2852 68.2402 97.3801 68.888C99.4483 81.852 97.4916 95.1385 91.7739 106.956C86.0563 118.773 76.8525 128.553 65.4038 134.977C53.955 141.401 40.8117 144.161 27.7461 142.883C14.6805 141.605 2.32086 136.351 -7.66626 127.831C-17.6534 119.31 -24.7877 107.932 -28.1073 95.2308C-31.427 82.5295 -30.7722 69.1157 -26.2314 56.7981C-21.6905 44.4805 -13.482 33.8514 -2.71248 26.344C8.057 18.8365 20.8695 14.8118 33.9974 14.8125M98.185 79.0099L93.2474 79H98.185V79.0099Z"
                    fill="var(--primary-color)"
                  />
                </g>
              </svg>
              <svg
                width="146"
                height="224"
                className="loginBGFlight"
                viewBox="0 0 146 224"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.64" clipPath="url(#clip0_18106_88774)">
                  <path
                    d="M37.8643 44.3839L4.37898 85.9337L14.0985 102.767L53.8685 71.8078M29.005 4.375C27.0152 8.16973 26.0175 12.4061 26.1046 16.6899C26.1917 20.9738 27.3609 25.1661 29.5033 28.8767L56.7963 76.1495C65.2147 90.7306 77.0203 103.07 91.2148 112.125C90.4702 95.3047 85.6866 78.9108 77.2682 64.3296L49.9752 17.0568C47.8327 13.3462 44.7866 10.2378 41.1201 8.02051C37.4537 5.80324 33.2861 4.54919 29.005 4.375Z"
                    stroke="var(--primary-color)"
                    strokeWidth="8.75"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M29.0076 4.375C33.2889 4.54912 37.4566 5.80318 41.123 8.02054C44.7894 10.2379 47.8355 13.3465 49.9779 17.0572L77.2709 64.33C85.6892 78.9112 90.4729 95.3051 91.2175 112.126C77.0229 103.071 65.2173 90.731 56.7989 76.1499L29.5059 28.8772C27.3635 25.1665 26.1944 20.9742 26.1073 16.6904C26.0201 12.4065 27.0179 8.17017 29.0076 4.37544M59.2918 32.0421L111.952 23.828L121.672 40.6617L74.9867 59.619"
                    stroke="var(--primary-color)"
                    strokeWidth="8.75"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M86.5516 108.971L68.8783 125.022L60.2456 110.069L71.485 96.4301M90.8155 106.509L113.553 99.2292L104.92 84.2764L87.6537 87.163M184.109 106.228C189.006 106.848 193.747 108.364 198.095 110.699M214.734 127.376C217.195 131.654 218.849 136.348 219.613 141.224M215.168 164.895C212.897 169.277 209.839 173.204 206.147 176.48M186.124 186.948C181.273 187.862 176.296 187.875 171.441 186.988M129.343 169.917C125.187 167.254 121.557 163.849 118.633 159.873M106.004 142.96C102.8 139.206 100.314 134.894 98.6699 130.24M149.349 119.205C152.744 115.622 156.769 112.694 161.223 110.567M139.026 154.115C138.142 149.259 138.159 144.282 139.076 139.432M151.801 190.551C149.262 186.319 147.523 181.655 146.67 176.794M181.141 212.918C176.518 211.19 172.252 208.627 168.556 205.355M215.225 218.948C210.372 219.849 205.395 219.85 200.542 218.952"
                    stroke="var(--primary-color)"
                    strokeWidth="8.75"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_18106_88774">
                    <rect
                      width="224"
                      height="224"
                      fill="white"
                      transform="matrix(-1 0 0 1 224 0)"
                    />
                  </clipPath>
                </defs>
              </svg>
              <div className="loginPartColLeft col-md-6">
                <LoginSwiper />
              </div>
              <div className="loginPartColRight col-md-6">
                <div className="loginFormcontainer">
                  <form className="loginForm" onSubmit={handleSubmit}>
                    <h2>Sign In</h2>
                    <p>Welcome back! Please enter your details.</p>

                    <div className="loginFieldsWrapper">
                      <label htmlFor="email">
                        Email Address{" "}
                        <span className="required-asterisk">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`loginplaceholder ${
                          errors.email ? "error-input" : ""
                        }`}
                        placeholder="Your email address here"
                      />

                      {errors.email && (
                        <div className="loginErrorMessage">{errors.email}</div>
                      )}
                    </div>

                    <div className="loginFieldsWrapper">
                      <label htmlFor="password">
                        Password <span className="required-asterisk">*</span>
                      </label>
                      <div className="passwordEyeContainer">
                        <input
                          type={passwordShown ? "text" : "password"}
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          className={`loginplaceholder ${
                            errors.password ? "error-input" : ""
                          }`}
                          placeholder="Enter your password"
                        />
                        <i
                          className={`eye-icon ${
                            passwordShown ? "bx bx-show" : "bx bx-hide"
                          }`}
                          onClick={togglePasswordVisibility}
                        ></i>
                      </div>
                      {errors.password && (
                        <div className="loginErrorMessage">
                          {errors.password}
                        </div>
                      )}
                      {errorMessage && (
                        <div className="loginErrorMessage">{errorMessage}</div>
                      )}
                      {successMessage && (
                        <div className="loginSuccessMessage">
                          {successMessage}
                        </div>
                      )}
                    </div>

                    {showResendLink && (
                      <div className="resendLinkWrapper">
                        <button
                          type="button"
                          onClick={handleResendVerification}
                        >
                          Resend Verification Link
                        </button>
                      </div>
                    )}

                    <div className="loginExtraOptions">
                      <label className="loginCheckbox">
                        <input type="checkbox" name="remember" />
                        <span>Remember me</span>
                      </label>
                      <Link to="/forgetPassword" className="forgot-password">
                        Forgot password
                      </Link>
                    </div>

                    <button type="submit">Sign in</button>

                    <div className="otherWaysSignUp">
                      <p>Other ways to sign in</p>
                      <div
                        className="socialSignUps"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "15px",
                        }}
                      >
                        <button
                          type="button"
                          onClick={handleGoogleLogin}
                          style={{
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                            borderRadius: "50%",
                            padding: "15px",
                            width: "50px",
                            height: "50px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        >
                          <img
                            src={GLOBAl.socialGoogle}
                            alt="Google"
                            style={{ width: "24px", height: "24px" }}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={handleFacebookLogin}
                          style={{
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                            borderRadius: "50%",
                            padding: "15px",
                            width: "50px",
                            height: "50px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        >
                          <img
                            src={GLOBAl.socialFacebook}
                            alt="Facebook"
                            style={{ width: "24px", height: "24px" }}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={handleAppleLogin}
                          style={{
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                            borderRadius: "50%",
                            padding: "15px",
                            width: "50px",
                            height: "50px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        >
                          <img
                            src={GLOBAl.socialApple}
                            alt="Apple"
                            style={{ width: "24px", height: "24px" }}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="alreadyAccount acoountAlreadyTop">
                      <p>
                        Don’t have an account? <Link to="/signUp">Sign up</Link>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default Login;
