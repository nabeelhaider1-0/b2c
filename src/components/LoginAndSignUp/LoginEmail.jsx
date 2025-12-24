import { Link, useNavigate } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import "./Login.css";
import { useEffect, useLayoutEffect, useState } from "react";
import LoginSwiper from "./LoginSwiper";
import Footer from "../footer/Footer";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import Cookies from "js-cookie"; // Import the js-cookie library
import { GoogleLogin } from "@react-oauth/google";
// import FacebookLogin from "react-facebook-login";
// import { LoginSocialFacebook } from "reactjs-social-login";
import { GLOBAl } from "../../config/constants";

// import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const LoginEmail = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorMessage, setErrorMessage] = useState(""); // Single error state
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("login-page");
    if (aboutBgElements.length > 0) {
      aboutBgElements[0].scrollIntoView({ behavior: "instant" });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setErrorMessage(""); // Clear error when user types

    // New email validation
    if (name === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
      if (!emailPattern.test(value)) {
        setErrorMessage("Invalid email format"); // Set error message for invalid email
      }
    }
  };
  const [isLoading, setIsLoading] = useState(false); // New loading state
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(""); // Reset error on submit
    setIsLoading(true); // Set loading to true

    const { email } = formData;

    if (!email) {
      setErrorMessage("Please enter an email address");
      setIsLoading(false); // Reset loading on error
      return;
    }

    try {
      const response = await axios.post(`${apiBaseUrl}/users/login/`, formData);
      if (response.status === 200) {
        console.log("Login successful", response.data);
        const userData = response.data.data.user; // Extract user data
        // Set the token in a cookie
        Cookies.set("authToken", response.data.data.token, { expires: 7 }); // Set cookie to expire in 7 days
        console.log("Signed In User data");
        // Store user data in localStorage
        localStorage.setItem("user", JSON.stringify(userData));

        // Navigate to dashboard or homepage after successful login
        navigate("/", { state: { user: userData } }); // Pass user data in state);
      } else {
        console.error("Login failed with status code", response.status);
        setErrorMessage("Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login failed", error);
      setErrorMessage("Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize the Facebook SDK
  useEffect(() => {
    window.fbAsyncInit = function () {
      window.FB.init({
        appId: "1090166995720907",
        cookie: true,
        xfbml: true,
        version: "v16.0",
      });
      window.FB.AppEvents.logPageView();
    };

    // Load the Facebook SDK script dynamically
    (function (d, s, id) {
      let js,
        fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) return;
      js = d.createElement(s);
      js.id = id;
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      fjs.parentNode.insertBefore(js, fjs);
    })(document, "script", "facebook-jssdk");
  }, []);

  // const handleResponse = (response) => {
  //   if (response.authResponse) {
  //     console.log("Facebook login successful!");
  //     console.log("Access Token:", response.accessToken);
  //     // Fetch additional user info if needed
  //     window.FB.api("/me", { fields: "name,email,picture" }, (userInfo) => {
  //       console.log("User Info:", userInfo);
  //     });
  //   } else {
  //     console.log("User cancelled login or did not authorize.");
  //   }
  // };

  // Google Login Success Handler

  const handleGoogleLoginSuccess = async (credentialResponse) => {
    try {
      const idToken = credentialResponse.credential;
      console.log(idToken, "id Token");
      const response = await axios.get(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`
      );

      const data = response.data;

      if (data) {
        console.log("ID Token is valid. User Info:", data);

        const backendResponse = await axios.post(
          `${apiBaseUrl}users/socialLogin/`,
          {
            accessToken: idToken,
            type: "web",
          }
        );

        if (backendResponse.data.access_token) {
          console.log(
            "Access Token received from backend:",
            backendResponse.data.access_token
          );
        } else {
          console.error("Error: No access token received from backend.");
        }
      } else {
        console.error("Invalid token audience.");
      }
    } catch (error) {
      console.error("Error verifying Google ID Token:", error);
    }
  };

  // Google Login Failure Handler
  const handleGoogleLoginFailure = (error) => {
    console.error("Google login error:", error);
    setErrorMessage("Google login failed. Please try again.");
  };

  return (
    <>
      <main className="login-page">
        <section className="loginpage">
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
              <img
                className="loginBGUser"
                src={GLOBAl.loginBGUser}
                alt="User"
              />
              <img
                className="loginBGFlight"
                src={GLOBAl.loginBGFlight}
                alt="Flight"
              />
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
                          errorMessage.includes("email") ? "error" : ""
                        }`}
                        placeholder="Your email address here"
                      />
                      {(errorMessage === "Please enter an email address" ||
                        errorMessage === "Invalid email format") && (
                        <div className="loginErrorMessage">{errorMessage}</div>
                      )}
                    </div>

                    <button type="submit">Continue with Email</button>
                    <div className="otherWaysSignUp">
                      <p>Other ways to sign up</p>
                      <div
                        className="socialSignUps"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "15px",
                        }}
                      >
                        {/* Google Login Button */}
                        <Link to="">
                          <GoogleLogin
                            onSuccess={handleGoogleLoginSuccess}
                            onError={handleGoogleLoginFailure}
                            cookiePolicy="single_host_origin"
                            redirectUri="http://localhost:5173/callback"
                            uxMode="popup"
                            render={(renderProps) => (
                              <button
                                onClick={renderProps.onClick}
                                disabled={renderProps.disabled}
                                style={{
                                  backgroundColor: "white",
                                  border: "1px solid #ccc",
                                  borderRadius: "50%",
                                  padding: "15px",
                                  width: "50px",
                                  height: "50px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  cursor: renderProps.disabled
                                    ? "not-allowed"
                                    : "pointer",
                                  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                                }}
                              >
                                <img
                                  src={GLOBAl.socialGoogle}
                                  alt="Google"
                                  style={{
                                    width: "24px",
                                    height: "24px",
                                  }}
                                />
                              </button>
                            )}
                          />
                        </Link>

                        {/* Facebook Login Button */}
                        <Link to="">
                          {/* <button
                            onClick={() => {
                              window.FB.login(handleResponse, {
                                scope: "public_profile,email",
                              });
                            }}
                            style={{
                              backgroundColor: "#fff", // Facebook blue color
                              border: "none",
                              borderRadius: "50%",
                              padding: "15px",
                              width: "50px",
                              height: "50px",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              cursor: "pointer",
                            }}
                          > */}
                          <LoginSocialFacebook
                            appId="1090166995720907"
                            onResolve={(response) => {
                              console.log(response);
                            }}
                            onReject={(error) => {
                              console.log(error);
                            }}
                          >
                            <img
                              src={GLOBAl.socialFacebook}
                              alt="Facebook"
                              style={{
                                width: "24px",
                                height: "24px",
                              }}
                            />
                          </LoginSocialFacebook>
                          {/* </button> */}
                        </Link>

                        {/* Apple Login Button */}
                        <Link to="">
                          <img
                            src={GLOBAl.socialApple}
                            alt="Apple"
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "50%",
                              padding: "15px",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              cursor: "pointer",
                            }}
                          />
                        </Link>
                      </div>
                    </div>
                    <div className="alreadyAccount">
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

export default LoginEmail;
