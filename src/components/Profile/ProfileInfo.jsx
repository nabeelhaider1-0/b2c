/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import axios from "axios";
import Cookies from "js-cookie";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import { isValidPhoneNumber } from "libphonenumber-js";

const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;
const ProfileInfo = ({ user, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    phone_number: user?.phone_number || "",
  });
  const [phoneValidation, setPhoneValidation] = useState({
        message: "",
        isValid: null,
    });
  const [currentCountry, setCurrentCountry] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({ full_name: "", phone_number: "", email: "" });

  useEffect(() => {
    if (user) {
      setFormData({
        full_name: user.full_name || "",
        email: user.email || "",
        phone_number: user.phone_number || "",
      });
      // Clear field errors when user data updates
      setFieldErrors({ full_name: "", phone_number: "", email: "" });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for the field being edited
    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
    setErrorMessage("");
  };
   const validatePhone = (value, country) => {
        console.log("Validating phone:", value, country);
        if (!value) {
            return { message: "", isValid: null };
        }


        // Validate using libphonenumber-js
        if (!isValidPhoneNumber(value, country.countryCode.toUpperCase())) {
            return {
                message: `Invalid phone number for ${country.name}`,
                isValid: false,
            };
        }

        
        return { message: "Valid phone number", isValid: true };
    };

  const handlePhoneChange = (phone,country) => {
    setFormData((prev) => ({
      ...prev,
      phone_number: `+${phone}`,
    }));
    // Clear phone number error when changed
    setFieldErrors((prev) => ({
      ...prev,
      phone_number: "",
    }));
    setErrorMessage("");
    setCurrentCountry(country);
    const result = validatePhone(phone, country);
    setPhoneValidation(result);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMessage("");
  setSuccessMessage("");
  setFieldErrors({ full_name: "", phone_number: "", email: "" });

  const { full_name, phone_number } = formData;

  // 1️⃣ Check name
  if (!full_name) {
    setFieldErrors((prev) => ({
      ...prev,
      full_name: "Name is required!",
    }));
    return;
  }

  // 2️⃣ Check phone validity
  if (!phone_number) {
    setFieldErrors((prev) => ({
      ...prev,
      phone_number: "Phone number is required!",
    }));
    return;
  }

  // If phoneValidation is explicitly invalid
  if (phoneValidation.isValid === false) {
    setFieldErrors((prev) => ({
      ...prev,
      phone_number: phoneValidation.message || "Invalid phone number!",
    }));
    return;
  }

  // Optional: handle cases where validation hasn't been run yet
  if (phoneValidation.isValid === null) {
    const country = currentCountry || { countryCode: "PK", name: "Pakistan" };
    const result = validatePhone(phone_number.replace("+", ""), country);
    if (!result.isValid) {
      setFieldErrors((prev) => ({
        ...prev,
        phone_number: result.message,
      }));
      return;
    }
  }

  setIsLoading(true);
  try {
    const userId = user?.id;
    const token = Cookies.get("authToken");
    const response = await axios.put(
      `${apiBaseUrl}/auth/update-profile/${userId}`,
      {
        full_name,
        email: formData.email,
        phone_number,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const updatedUser = {
      id: userId,
      full_name,
      email: formData.email,
      phone_number,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    onUpdateUser(updatedUser);
    window.dispatchEvent(new CustomEvent("userUpdated", { detail: updatedUser }));

    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => {
      setSuccessMessage("");
      setPhoneValidation({ message: "", isValid: null })
    }, 1000);
  } catch (error) {
    if (error.response?.data?.success === false && error.response.data.errors) {
      const apiErrors = error.response.data.errors.reduce((acc, err) => {
        if (err.type === "field" && err.path) acc[err.path] = err.msg;
        return acc;
      }, {});
      setFieldErrors((prev) => ({ ...prev, ...apiErrors }));
    } else {
      setErrorMessage(error.response?.data?.message || "Failed to update profile");
    }
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="profileEditScreen">
      {isLoading && (
        <div className="loginloadingOverlay">
          <Lottie animationData={authAnim} loop autoplay />
        </div>
      )}
      <h2>{user?.full_name}</h2>
      <form className="profileEditForm" onSubmit={handleSubmit}>
        <div className="profileEditScreenfields">
          <label>
            Name <span className="required-asterisk">*</span>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className={fieldErrors.full_name ? "error-input" : ""}
            />
            {fieldErrors.full_name && (
              <p className="password-erroror">{fieldErrors.full_name}</p>
            )}
          </label>
          <label>
            Phone Number
            <PhoneInput
              className={`ReactTelNumber ${fieldErrors.phone_number ? "error-input" : ""}`}
              country={"pk"}
              value={formData.phone_number}
              onChange={handlePhoneChange}
              inputProps={{
                name: "phone_number",
                required: true,
              }}
            />
             {(phoneValidation.message && !fieldErrors.phone_number) && (
                                <div
                                    style={{
                                        color: phoneValidation.isValid ? "green" : "red",
                                        fontSize: "12px",
                                        marginTop: "5px",
                                    }}
                                >
                                    {phoneValidation.message}
                                </div>
            )}
            {fieldErrors.phone_number && (
              <p className="password-erroror">{fieldErrors.phone_number}</p>
            )}
          </label>
        </div>
        <div className="profileEditScreenfields">
          <label>
            Email <span className="required-asterisk">*</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              readOnly
              required
              style={{ backgroundColor: "#f5f5f5", cursor: "not-allowed" }}
            />
            {fieldErrors.email && (
              <p className="password-erroror">{fieldErrors.email}</p>
            )}
          </label>
        </div>
        {errorMessage && <p className="password-erroror">{errorMessage}</p>}
        {successMessage && <p className="password-successer">{successMessage}</p>}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default ProfileInfo;