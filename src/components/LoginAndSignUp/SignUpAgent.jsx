import { Link } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import "./SignUpAgent.css";
import { useLayoutEffect, useState } from "react";
import SignUpSwiper from "./SignUpSwiper";

const SignUpAgent = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("signUpAgent-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);

  const togglePasswordVisiblity = () => {
    setPasswordShown(!passwordShown);
  };

  const toggleConfirmPasswordVisiblity = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };
  return (
    <>
      <main className="signUpAgent-page">
        <section className="signUpAgentpage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="signUpAgentPart">
            <div className="signUpAgentPartRow row">
              <div className="signUpAgentPartColLeft col-md-6">
                <SignUpSwiper />
              </div>
              <div className="signUpAgentPartColRight col-md-6">
                <div className="signUpAgentFormcontainer">
                  <form className="signUpAgentForm">
                    <h2>Sign up as Agent</h2>
                    <p>Start your 30-day free trial.</p>
                    <label htmlFor="name">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      className="signUpAgentplaceholder"
                      required
                    />
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="signUpAgentplaceholder"
                      placeholder="Your email address here"
                      required
                    />
                    <label htmlFor="password">Password *</label>
                    <div className="passwordEyeContainer">
                      <input
                        type={passwordShown ? "text" : "password"}
                        id="password"
                        name="password"
                        className="signUpplaceholder"
                        placeholder="Enter your password"
                        required
                      />
                      <i
                        className={`eye-icon ${
                          passwordShown ? "bx bx-show" : "bx bx-hide"
                        }`}
                        onClick={togglePasswordVisiblity}
                      ></i>
                    </div>
                    <label htmlFor="confirm-password">Confirm Password *</label>
                    <div className="passwordEyeContainer">
                      <input
                        type={confirmPasswordShown ? "text" : "password"}
                        id="confirm-password"
                        name="confirm-password"
                        className="signUpplaceholder"
                        placeholder="Enter your password"
                        required
                      />
                      <i
                        className={`eye-icon ${
                          confirmPasswordShown ? "bx bx-show" : "bx bx-hide"
                        }`}
                        onClick={toggleConfirmPasswordVisiblity}
                      ></i>
                    </div>
                    <label htmlFor="password">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phonne"
                      className="signUpAgentplaceholder"
                      placeholder="Your phone number"
                      required
                    />
                    <button type="submit">Sign up</button>
                    <div className="alreadyAccount">
                      <p>
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default SignUpAgent;
