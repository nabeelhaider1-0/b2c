/* eslint-disable react/prop-types */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";

const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

const DeleteAccount = ({ user, setActiveTab }) => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [reason, setReason] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [reasonError, setReasonError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [passwordShown, setPasswordShown] = useState(false);

  // 🔹 modal state
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  // Validate and then show confirmation modal
  const handleFormSubmit = () => {
    const reasonInput = document.querySelector('input[name="reason"]:checked');
    setReason(reasonInput ? reasonInput.value : null);

    let hasError = false;
    if (!password) {
      setPasswordError(true);
      hasError = true;
    }
    if (!reason) {
      setReasonError(true);
      hasError = true;
    }

    if (!hasError) {
      setErrorMessage("");
      setShowConfirmModal(true); // ✅ open confirmation modal
    }
  };

  // Final delete
  const confirmDeleteAccount = async (password, reason) => {
    const userId = user?.id;
    const token = Cookies.get("authToken");
    setShowConfirmModal(false);
    setIsLoading(true);

    try {
      const response = await axios.delete(
        `${apiBaseUrl}/auth/profile/delete/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          data: {
            password,
            reason,
          },
        }
      );

      console.log("Account deleted successfully:", response.data);
      localStorage.removeItem("user");
      Cookies.remove("authToken");
      navigate("/login");
    } catch (error) {
      if (
        error.response?.data?.success === false &&
        error.response.data.errors
      ) {
        // Handle validation errors from API
        const apiErrors = error.response.data.errors.reduce((acc, err) => {
          if (err.type === "field" && err.path) {
            acc[err.path] = err.msg;
          }
          return acc;
        }, {});
        setFieldErrors((prev) => ({
          ...prev,
          ...apiErrors,
        }));
        setErrorMessage(error.response.data.message || "Validation failed");
      } else if (error.response?.status === 401) {
        setFieldErrors((prev) => ({
          ...prev,
          password: "The password entered is incorrect.",
        }));
        setErrorMessage("Validation failed");
      } else {
        setErrorMessage(
          error.response?.data?.message || "Failed to delete account"
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && (
        <div className="loginloadingOverlay">
          <Lottie animationData={authAnim} loop autoplay />
        </div>
      )}

      {/* 🔹 Delete Form (normal view, not modal) */}
      <div className="deleteAccountWrapper">
        {/* 🔹 Delete Form */}
        <div className="deleteAccountWrapper">
          <div className="confirmation-popup">
            <h2>Delete Account</h2>
            <div className="profileConfirmModalBorder"></div>
            <p>
              To continue, you must enter your password to delete your account.
            </p>

            {/* Password */}
            <div className="delPasswordContainer">
              <label htmlFor="confirm-password">
                Password <span className="required-asterisk">*</span>
              </label>
              <div className="passwordEyeContainer">
                <input
                  type={passwordShown ? "text" : "password"}
                  id="password"
                  name="password"
                  className={`signUpplaceholder ${
                    passwordError ? "errorInput" : ""
                  }`}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError(false);
                    setErrorMessage("");
                  }}
                  placeholder="Enter your password"
                  required
                />
                <i
                  className={`eye-icon deleteEyeicon ${
                    passwordShown ? "bx bx-show" : "bx bx-hide"
                  }`}
                  onClick={togglePasswordVisibility}
                ></i>
              </div>
              {passwordError && (
                <p className="delUserPass">Please enter your password.</p>
              )}
              {errorMessage && <p className="delUserPass">{errorMessage}</p>}
            </div>

            {/* Reason */}
            <div className="WhyLeaveEscapra">
              <h5>Why are you deciding to leave Escapra?</h5>
              <p>Share optional feedback to help to make Escapra better.</p>
            </div>
            <div className="reasonsChecksWrapper">
              <div className="reasonsChecks">
                {[
                  "Privacy concerns",
                  "Inactivity",
                  "Dissatisfaction with the platform or service",
                  "Lack of interest in the platform or service",
                  "Moving on to a different platform or service",
                ].map((r) => (
                  <label key={r} className="reasonLabel">
                    <input
                      type="radio"
                      name="reason"
                      value={r}
                      className="reasonInput"
                      onChange={(e) => {
                        setReason(e.target.value);
                        setReasonError(false);
                      }}
                    />
                    {r}
                  </label>
                ))}
              </div>
              {reasonError && (
                <p className="delUserDelete">Please select a reason.</p>
              )}
            </div>

            {/* Delete button */}
            <button className="deleteUserButtoner" onClick={handleFormSubmit}>
              Delete Account
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 Pure React Confirmation Modal */}
      {showConfirmModal && (
        <div className="customModalOverlay">
          <div className="customModalContent">
            <div className="modal-header profileLogoutModalHeader">
              <i
                className="fas fa-times"
                role="button"
                onClick={() => setShowConfirmModal(false)}
              ></i>
            </div>
            <div className="modal-body profileLogoutModalBody1">
              <h2 className="profileLogoutModaltitle">Delete Account</h2>
              <div className="profileLogoutModalBorder"></div>
              <div className="logoutConfirmationDiv1">
                <p>
                  If you delete your account your data can’t be recovered. All
                  your personal data will be completely erased. Are you sure you
                  want to delete your account?
                </p>
                <div className="yesNoDiv yesNoDel">
                  <button
                    className="noButton"
                    onClick={() => {
                      setShowConfirmModal(false);
                      setActiveTab("editProfile");
                    }}
                  >
                    No
                  </button>
                  <button
                    className="yesButton sassas"
                    onClick={() => {
                      confirmDeleteAccount(password, reason);
                    }}
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeleteAccount;
