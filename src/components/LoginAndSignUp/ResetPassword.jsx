import { Link, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import "./ForgetPassword.css";
import { useState } from "react";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import { GLOBAl } from "../../config/constants";
const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const resetToken = location.state?.resetToken || "";
  console.log("Reset Token:", resetToken); // Debugging line

  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // New loading state
  const [passwordFieldError, setPasswordFieldError] = useState(false); // Track password field error
  const [confirmPasswordFieldError, setConfirmPasswordFieldError] =
    useState(false); // Track confirm password field error

  // Password regex pattern
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  // Toggle visibility of password fields
  const togglePasswordVisibility = () => setPasswordShown(!passwordShown);
  const toggleConfirmPasswordVisibility = () =>
    setConfirmPasswordShown(!confirmPasswordShown);

  // Function to render password requirements
  const renderPasswordRequirements = () => {
    return (
      <div className="passwordRequirements">
        <ul>
          <li style={{ color: /[A-Z]/.test(password) ? "green" : "red" }}>
            {/[A-Z]/.test(password) ? (
              <i className="fa-regular fa-square-check"></i>
            ) : (
              <i className="fa-regular fa-square-check"></i>
            )}{" "}
            Include at least one uppercase letter
          </li>
          <li style={{ color: /[a-z]/.test(password) ? "green" : "red" }}>
            {/[a-z]/.test(password) ? (
              <i className="fa-regular fa-square-check"></i>
            ) : (
              <i className="fa-regular fa-square-check"></i>
            )}{" "}
            Include at least one lowercase letter
          </li>
          <li style={{ color: /\d/.test(password) ? "green" : "red" }}>
            {/\d/.test(password) ? (
              <i className="fa-regular fa-square-check"></i>
            ) : (
              <i className="fa-regular fa-square-check"></i>
            )}{" "}
            Include at least one number
          </li>
          <li
            style={{
              color: /[!@#$%^&*]/.test(password) ? "green" : "red",
            }}
          >
            {/[!@#$%^&*]/.test(password) ? (
              <i className="fa-regular fa-square-check"></i>
            ) : (
              <i className="fa-regular fa-square-check"></i>
            )}{" "}
            Include at least one special character
          </li>
          <li style={{ color: password.length >= 8 ? "green" : "red" }}>
            {password.length >= 8 ? (
              <i className="fa-regular fa-square-check"></i>
            ) : (
              <i className="fa-regular fa-square-check"></i>
            )}{" "}
            Password must be at least 8 characters long
          </li>
        </ul>
      </div>
    );
  };

  // Handle password change with validation
  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);

    // Show password requirements if empty or invalid
    if (newPassword === "" || !passwordRegex.test(newPassword)) {
      setPasswordError(renderPasswordRequirements());
      setPasswordFieldError(true); // Keep error state
    } else {
      setPasswordError("");
      setPasswordFieldError(false); // Reset error state on change
    }

    // Check confirm password match if it's already entered
    if (confirmPassword && newPassword !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      setConfirmPasswordFieldError(true); // Keep error state
    } else if (confirmPassword) {
      setConfirmPasswordError("");
      setConfirmPasswordFieldError(false); // Clear error state
    }
  };

  // Handle confirm password change with validation
  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);

    if (password !== newConfirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      setConfirmPasswordFieldError(true); // Keep error state
    } else {
      setConfirmPasswordError("");
      setConfirmPasswordFieldError(false); // Clear error state
    }
  };

  // Client-side validation function
  const validateForm = () => {
    let isValid = true;

    if (!resetToken) {
      setError("resetToken is required.");
      isValid = false;
    }
    if (!password) {
      alert("Password is required.");
      setPasswordFieldError(true); // Set error for password field
      setPasswordError(renderPasswordRequirements()); // Show requirements if empty
      isValid = false;
    } else if (!passwordRegex.test(password)) {
      alert("Password does not meet the requirements.");
      setPasswordError(renderPasswordRequirements()); // Show requirements if invalid
      isValid = false;
    } else {
      setPasswordError(""); // Clear error if valid
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      setConfirmPasswordFieldError(true); // Set error for confirm password field
      setConfirmPasswordError("Passwords do not match."); // Set specific error message
      isValid = false;
    }

    return isValid;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateForm();
    if (!isValid) {
      return;
    }
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${apiBaseUrl}/auth/reset-password`,
        {
          reset_token: resetToken,
          newPassword: password,
          confirmPassword: confirmPassword,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setSuccessMessage("Password reset successfully! Redirecting...");
        setTimeout(() => navigate("/login"), 3000);
      } else {
        setError(response.data.message || "Failed to reset password.");
      }
    } catch (error) {
      console.error("Error:", error);
      setError(error.response?.data?.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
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
          <svg
            width="243"
            height="369"
            viewBox="0 0 243 369"
            className="forgetPasswordBGUser"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30.9827 172.357C8.77837 157.661 -19.2083 180.698 -9.1461 205.217L-15.027 214.048C-26.2951 232.449 -0.559886 249.568 12.0589 232.086L18.8468 221.893C43.8644 219.251 51.975 186.34 30.9827 172.357ZM15.8621 211.2C14.9648 211.196 14.0806 211.415 13.2888 211.837C12.4969 212.259 11.8221 212.871 11.3249 213.618L3.03029 226.073C-1.18084 231.904 -9.75322 226.188 -5.99833 220.061L1.59911 208.652C2.15546 207.817 2.46909 206.843 2.5051 205.84C2.54111 204.837 2.29809 203.844 1.80309 202.971C-6.53756 188.098 10.7112 172.042 24.9706 181.386C38.3019 190.336 31.9122 211.245 15.8621 211.2Z"
              fill="var(--primary-color)"
            />
            <path
              d="M105.474 236.626C103.952 235.613 102.401 234.679 100.824 233.824L119.599 205.631C121.259 203.138 120.583 199.771 118.091 198.111L109.062 192.098L133.113 155.983C185.698 70.1104 65.5993 -9.7762 6.712 71.8071L-17.3388 107.922L-26.3674 101.91C-28.8602 100.25 -32.2276 100.925 -33.888 103.418L-100.026 202.733C-101.686 205.226 -101.011 208.593 -98.5179 210.253L12.7897 284.378C10.9438 343.589 88.5006 369.157 122.063 319.351C140.297 291.972 132.855 254.86 105.474 236.626ZM15.7406 77.8196C66.2775 7.85378 169.146 76.4372 124.084 149.97L100.033 186.086L87.3265 177.623L111.377 141.508C145.878 85.1687 67.0829 32.7559 28.448 86.282L4.39721 122.397L-8.31013 113.935L15.7406 77.8196ZM-87.991 204.231L-27.8656 113.945L19.5333 145.51C25.6645 149.272 31.3782 140.683 25.5459 136.481L13.4254 128.41L37.4761 92.2942C67.736 50.4011 129.33 91.4662 102.348 135.495L78.2974 171.611L66.1747 163.538C60.0435 159.775 54.3298 168.365 60.1621 172.566L107.564 204.133L90.6812 229.484C59.1562 218.635 21.7185 238.898 14.3782 272.403L-87.991 204.231ZM45.3487 326.912C22.946 311.994 16.8574 281.63 31.7763 259.227C69.6637 206.762 146.834 258.174 113.034 313.341C98.115 335.743 67.7514 341.831 45.3487 326.912Z"
              fill="var(--primary-color)"
            />
            <path
              d="M90.4445 259.199C82.4136 253.851 71.529 256.033 66.1809 264.064C64.5205 266.557 65.1961 269.925 67.6889 271.585C70.1817 273.245 73.5491 272.57 75.2095 270.077C77.2423 267.024 81.3794 266.195 84.432 268.227C89.2686 271.362 87.8428 279.065 82.2064 280.252C70.269 282.936 67.5772 283.752 62.8456 290.857C61.1853 293.35 61.8609 296.717 64.3537 298.378C66.8465 300.038 70.2139 299.363 71.8743 296.87C73.4847 294.451 74.0102 293.927 74.8707 293.488C76.4276 292.693 79.5768 291.962 84.5868 290.835C99.4642 287.615 103.177 267.554 90.4445 259.199ZM60.3818 304.342L60.3791 304.34C57.8863 302.68 54.5202 303.356 52.8599 305.849C49.099 311.978 57.6864 317.696 61.8899 311.862C63.5502 309.369 62.8746 306.002 60.3818 304.342ZM39.8508 159.04C45.982 162.802 51.6957 154.213 45.8634 150.011L45.8598 150.009C39.728 146.247 34.0183 154.84 39.8508 159.04Z"
              fill="var(--primary-color)"
            />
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
          <div className="forgetPasswordFormcontainer">
            <form className="forgetPasswordForm" onSubmit={handleSubmit}>
              <div className="backButton">
                <Link to="/passwordOTP">
                  <i className="bx bx-chevron-left"></i>
                  <span>Back</span>
                </Link>
              </div>

              <h2>Reset Password</h2>
              <p>Your new password must be different from previous ones.</p>

              <label htmlFor="password">
                New Password <span className="required-asterisk">*</span>
              </label>
              <div className="passwordEyeContainer">
                <input
                  type={passwordShown ? "text" : "password"}
                  id="password"
                  name="password"
                  className={`forgetPasswordplaceholder ${
                    passwordFieldError ? "errorInput" : ""
                  }`}
                  placeholder="Enter your new password"
                  value={password}
                  onChange={handlePasswordChange}
                />
                <i
                  className={`eye-icon ${
                    passwordShown ? "bx bx-show" : "bx bx-hide"
                  }`}
                  onClick={togglePasswordVisibility}
                ></i>
              </div>
              {passwordError && <p className="errorReset">{passwordError}</p>}
              <label htmlFor="confirmPassword">
                Confirm New Password{" "}
                <span className="required-asterisk">*</span>
              </label>
              <div className="passwordEyeContainer">
                <input
                  type={confirmPasswordShown ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  className={`forgetPasswordplaceholder ${
                    confirmPasswordFieldError ? "errorInput" : ""
                  }`} // Add error class if needed
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                />
                <i
                  className={`eye-icon ${
                    confirmPasswordShown ? "bx bx-show" : "bx bx-hide"
                  }`}
                  onClick={toggleConfirmPasswordVisibility}
                ></i>
              </div>
              {confirmPasswordError && (
                <p className="errorReset">{confirmPasswordError}</p>
              )}
              {error && <p className="errorReset">{error}</p>}
              {successMessage && (
                <p className="successReset">{successMessage}</p>
              )}

              <button type="submit">Reset Password</button>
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

export default ResetPassword;
