/* eslint-disable react/prop-types */
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import { TokenRefreshWrapper } from "../../App";

const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

const ChangePassword = () => {
  const [curPasswordShown, setCurPasswordShown] = useState(false);
  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const toggleCurPasswordVisibility = () => {
    setCurPasswordShown(!curPasswordShown);
  };

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setFormData((prev) => ({
      ...prev,
      newPassword,
    }));
    setFieldErrors((prev) => ({
      ...prev,
      newPassword: "",
    }));
    setErrorMessage("");

    if (newPassword === "" || !passwordRegex.test(newPassword)) {
      setFieldErrors((prev) => ({
        ...prev,
        newPassword: "Password does not meet requirements.",
      }));
    }

    if (formData.confirmNewPassword && newPassword !== formData.confirmNewPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmNewPassword: "Passwords do not match.",
      }));
    } else if (formData.confirmNewPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmNewPassword: "",
      }));
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setFormData((prev) => ({
      ...prev,
      confirmNewPassword: newConfirmPassword,
    }));
    setFieldErrors((prev) => ({
      ...prev,
      confirmNewPassword: "",
    }));
    setErrorMessage("");

    if (formData.newPassword !== newConfirmPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmNewPassword: "Passwords do not match.",
      }));
    }
  };

  const handleOldPasswordChange = (e) => {
    const oldPassword = e.target.value;
    setFormData((prev) => ({
      ...prev,
      oldPassword,
    }));
    setFieldErrors((prev) => ({
      ...prev,
      oldPassword: "",
    }));
    setErrorMessage("");
  };

  const validateForm = () => {
    setFieldErrors({
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });

    let isValid = true;

    if (!formData.oldPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        oldPassword: "Please enter your old password.",
      }));
      isValid = false;
    }

    if (!formData.newPassword || !passwordRegex.test(formData.newPassword)) {
      setFieldErrors((prev) => ({
        ...prev,
        newPassword: "Password does not meet requirements.",
      }));
      isValid = false;
    }

    if (formData.newPassword !== formData.confirmNewPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmNewPassword: "Passwords do not match.",
      }));
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setFieldErrors({ oldPassword: "", newPassword: "", confirmNewPassword: "" });

    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    setIsLoading(true);
    const token = await TokenRefreshWrapper();
    try {
      const userId = JSON.parse(localStorage.getItem("user"))?.id;
      const response = await axios.post(
        `${apiBaseUrl}/auth/change-password`,
        {
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get("authToken")}`,
          },
        }
      );

      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      setSuccessMessage("Password updated successfully!");
      setTimeout(() => {
        setSuccessMessage("");
      }, 6000);
    } catch (error) {
      if (error.response?.data?.success === false && error.response.data.errors) {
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
          oldPassword: "Old password is incorrect.",
        }));
        setErrorMessage("Validation failed");
      } else {
        setErrorMessage(error.response?.data?.message || "Failed to update password");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="profileChangePasswordScreen">
      {isLoading && (
        <div className="loginloadingOverlay">
          <Lottie animationData={authAnim} loop autoplay />
        </div>
      )}
      <h2>Change Password</h2>
      <form className="profileChangePasswordForm" onSubmit={handleSubmit}>
        <label>
          Old Password <span className="required-asterisk">*</span>
          <div className="changePasswordContainer">
            <input
              type={curPasswordShown ? "text" : "password"}
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleOldPasswordChange}
              className={fieldErrors.oldPassword ? "errorInputer" : ""}
            />
            <i
              className={`changePasswordEyeIcon ${curPasswordShown ? "bx bx-show" : "bx bx-hide"}`}
              onClick={toggleCurPasswordVisibility}
            ></i>
            {fieldErrors.oldPassword && <p className="changePasswordError">{fieldErrors.oldPassword}</p>}
          </div>
        </label>
        <label>
          New Password <span className="required-asterisk">*</span>
          <div className="changePasswordWrapper">
            <div className="changePasswordContainer">
              <input
                type={passwordShown ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                className={fieldErrors.newPassword ? "errorInputer" : ""}
                onChange={handlePasswordChange}
              />
              <i
                className={`changePasswordEyeIcon ${passwordShown ? "bx bx-show" : "bx bx-hide"}`}
                onClick={togglePasswordVisibility}
              ></i>
            </div>
            {fieldErrors.newPassword && (
              <div className="passwordRequirements">
                <p className="changePasswordError">{fieldErrors.newPassword}</p>
                <ul>
                  <li style={{ color: /[A-Z]/.test(formData.newPassword) ? "green" : "red" }}>
                    {/[A-Z]/.test(formData.newPassword) ? (
                      <i className="fa-regular fa-square-check"></i>
                    ) : (
                      <i className="fa-regular fa-square-check"></i>
                    )}{" "}
                    Include at least one uppercase letter
                  </li>
                  <li style={{ color: /[a-z]/.test(formData.newPassword) ? "green" : "red" }}>
                    {/[a-z]/.test(formData.newPassword) ? (
                      <i className="fa-regular fa-square-check"></i>
                    ) : (
                      <i className="fa-regular fa-square-check"></i>
                    )}{" "}
                    Include at least one lowercase letter
                  </li>
                  <li style={{ color: /\d/.test(formData.newPassword) ? "green" : "red" }}>
                    {/\d/.test(formData.newPassword) ? (
                      <i className="fa-regular fa-square-check"></i>
                    ) : (
                      <i className="fa-regular fa-square-check"></i>
                    )}{" "}
                    Include at least one number
                  </li>
                  <li style={{ color: /[!@#$%^&*]/.test(formData.newPassword) ? "green" : "red" }}>
                    {/[!@#$%^&*]/.test(formData.newPassword) ? (
                      <i className="fa-regular fa-square-check"></i>
                    ) : (
                      <i className="fa-regular fa-square-check"></i>
                    )}{" "}
                    Include at least one special character
                  </li>
                  <li style={{ color: formData.newPassword.length >= 8 ? "green" : "red" }}>
                    {formData.newPassword.length >= 8 ? (
                      <i className="fa-regular fa-square-check"></i>
                    ) : (
                      <i className="fa-regular fa-square-check"></i>
                    )}{" "}
                    Password must be at least 8 characters long
                  </li>
                </ul>
              </div>
            )}
          </div>
        </label>
        <label>
          Confirm New Password <span className="required-asterisk">*</span>
          <div className="changePasswordContainer">
            <input
              type={confirmPasswordShown ? "text" : "password"}
              name="confirmNewPassword"
              value={formData.confirmNewPassword}
              className={fieldErrors.confirmNewPassword ? "errorInputer" : ""}
              onChange={handleConfirmPasswordChange}
            />
            <i
              className={`changePasswordEyeIcon ${confirmPasswordShown ? "bx bx-show" : "bx bx-hide"}`}
              onClick={toggleConfirmPasswordVisibility}
            ></i>
            {fieldErrors.confirmNewPassword && (
              <p className="changePasswordError">{fieldErrors.confirmNewPassword}</p>
            )}
            {errorMessage && <p className="changePasswordError">{errorMessage}</p>}
            {successMessage && <p className="changePasswordSuccess">{successMessage}</p>}
          </div>
        </label>
        <button type="submit">Change Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;