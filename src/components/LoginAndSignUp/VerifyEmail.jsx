import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import authAnim from "../../assets/animation/auth.json";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import LoginSwiper from "./LoginSwiper";
import "./Login.css";
import { GLOBAl } from "../../config/constants";

const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your email...");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      const verificationToken = searchParams.get("token");
      if (!verificationToken) {
        setError("Invalid or missing verification token");
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.post(
          `${apiBaseUrl}/auth/verify-email-link`,
          { verificationToken },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
          }
        );

        if (response.data.success) {
          setMessage("Email verified successfully! Redirecting to login...");
          setTimeout(() => {
            navigate("/login");
          }, 3000);
        } else {
          setError(response.data.message || "Email verification failed");
        }
      } catch (err) {
        console.error("Email verification error:", err);
        setError(err.response?.data?.message || "Email verification failed");
      } finally {
        setIsLoading(false);
      }
    };

    verifyEmail();
  }, [searchParams, navigate]);

  return (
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
            <img className="loginBGUser" src={GLOBAl.loginBGUser} alt="User" />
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
                <div className="verifyEmailForm">
                  <h2>
                    {error ? "Verification Failed" : "Email Verification"}
                  </h2>
                  {!isLoading && (error || message) && (
                    <p>{error || message}</p>
                  )}
                  {!isLoading && error && (
                    <div className="loginErrorMessage">{error}</div>
                  )}
                  {!isLoading && error && (
                    <button
                      type="button"
                      className="downloadAppNav"
                      onClick={() => navigate("/login")}
                    >
                      Go to Login
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="footerPart">
        <Footer />
      </div>
    </main>
  );
};

export default VerifyEmail;
