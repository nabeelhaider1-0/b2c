import { useState, useLayoutEffect, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import "./ForgetPassword.css";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import { GLOBAl } from "../../config/constants";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const LoginEmailOTP = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const forgetPasswordPage = document.getElementsByClassName(
      "forgetPassword-page"
    );
    if (forgetPasswordPage.length > 0) {
      forgetPasswordPage[0].scrollIntoView({ behavior: "instant" });
    }
  }, []);
  const [isLoading, setIsLoading] = useState(false); // New loading state
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Reset error on submit
    setIsLoading(true); // Set loading state to true

    // New email validation
    if (!email) {
      setError("Please enter an email address"); // Set error message for empty email
      setIsLoading(false); // Reset loading on error
      return;
    }

    // New email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
    if (!emailPattern.test(email)) {
      setError("Invalid email format"); // Set error message for invalid email
      setIsLoading(false); // Reset loading on error
      return;
    }

    try {
      const response = await axios.post(
        `${apiBaseUrl}/otp/sendotp`,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.statusCode === 200) {
        setSuccessMessage("Reset link or OTP sent to your email.");
        setTimeout(() => navigate("/passwordOTP", { state: { email } }), 3000);
      } else {
        setError(
          response.data.message || "Failed to send reset link. Try again."
        );
      }
    } catch (error) {
      console.error("Error:", error);
      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false); // Set loading state back to false
    }
  };
  const [timeLeft, setTimeLeft] = useState(120); // Initialize timer state

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timerId); // Cleanup on unmount
    }
  }, [timeLeft]);

  const handleResend = () => {
    setTimeLeft(120); // Reset timer to 120 seconds
    // Add any additional logic for resending the code here
  };
  return (
    <main className="forgetPassword-page">
      {isLoading && (
        <div className="loginloadingOverlay">
          <Lottie animationData={authAnim} loop autoplay />
        </div>
      )}
      <section className="forgetPasswordpage">
        <header className="headernav">
          <Navbar />
        </header>

        <div className="forgetPasswordBorder">
          <img
            className="forgetPasswordBGUser"
            src={GLOBAl.forgetPasswordBGUser}
            alt="forgetPasswordBGUser"
          />
          <img
            className="loginBGFlight"
            src={GLOBAl.loginBGFlight}
            alt="loginBGFlight"
          />

          <div className="forgetPasswordFormcontainer">
            <form className="forgetPasswordForm" onSubmit={handleSubmit}>
              <div className="backButton">
                <Link to="/loginEmail">
                  <i className="bx bx-chevron-left"></i>
                  <span>Back</span>
                </Link>
              </div>

              <h2>Enter Code</h2>
              <p>
                To continue enter the secure code we have sent to your email
                address <span className="otpEmail">usmankhalid@gmail.com</span>
              </p>
              <div className="forgetEmailPasswordWrapper">
                <label htmlFor="email">
                  Secure Code <span className="required-asterisk">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`forgetPasswordplaceholder ${
                    error ? "errorInput" : ""
                  }`}
                  placeholder="Your email address here"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Real-time email validation
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
                    if (e.target.value && !emailPattern.test(e.target.value)) {
                      setError("Invalid email format"); // Set error message for invalid email
                    } else {
                      setError(null); // Clear error if valid
                    }
                  }}
                />
                {error && <div className="errorForgetPassword">{error}</div>}
                {successMessage && (
                  <div className="successForgetPassword">{successMessage}</div>
                )}
              </div>
              <div className="loginExtraOptions1">
                <label className="loginCheckbox">
                  <input type="checkbox" name="remember" />
                  <span>Keep me Signed In</span>
                </label>
              </div>

              <div className="expiresOTP">
                <p>
                  Expires in :
                  <span>
                    {" "}
                    {Math.floor(timeLeft / 60)}:
                    {(timeLeft % 60).toString().padStart(2, "0")}
                  </span>
                </p>
              </div>
              <div className="alreadyAccount">
                <p>
                  Didn’t get code? <Link onClick={handleResend}>Resend</Link>
                </p>
              </div>
              <button type="submit">Continue</button>
              <div className="alreadyAccount">
                <p>
                  Sign in via <Link to="/login">Password</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="footerPart">
        <Footer />
      </div>
    </main>
  );
};

export default LoginEmailOTP;
