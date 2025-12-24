import "./InquiryForm.css";
import { useState } from "react";

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: type === "checkbox" ? checked : value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [id]: false,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    for (const [key, value] of Object.entries(formData)) {
      if (key !== "privacy" && !value) {
        newErrors[key] = true;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log(formData);
    // Clear form data
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      tel: "",
      message: "",
    });
  };
  return (
    <>
      <div className="inquiryForm">
        <h2>Inquiry Form</h2>
        <div className="inquiryFormBorder"></div>
        <form className="inquiryFormOfficial" onSubmit={handleSubmit}>
          <div className="inquiryNameFields">
            <div className="inquiryNameFieldsInner">
              <label htmlFor="firstName">First name</label>
              <input
                type="text"
                id="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`inquiryConatctformfields ${
                  errors.firstName ? "inquiryContactError" : ""
                }`}
                placeholder="First name"
              />
            </div>
            <div className="inquiryNameFieldsInner">
              <label htmlFor="lastName">Last name</label>
              <input
                type="text"
                id="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`inquiryConatctformfields ${
                  errors.lastName ? "inquiryContactError" : ""
                }`}
                placeholder="Last name"
              />
            </div>
          </div>

          <div className="IquiryContactFields">
            <div className="inquiryNameFieldsInner">
              <label htmlFor="tel">Phone number</label>
              <input
                type="tel"
                id="tel"
                value={formData.tel}
                onChange={handleChange}
                className={`inquiryConatctformfields ${
                  errors.tel ? "inquiryContactError" : ""
                }`}
                placeholder="(000) 000-0000"
              />
            </div>
            <div className="inquiryNameFieldsInner">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className={`inquiryConatctformfields ${
                  errors.email ? "inquiryContactError" : ""
                }`}
                placeholder="ex: myname@example.com"
              />
            </div>
          </div>
          <div className="inquiryNameFieldsInner">
            <label htmlFor="message" className="conatactMessage">
              Leave Your Inquiry
            </label>
            <textarea
              id="message"
              className={`inquiryConatctformfields ${
                errors.message ? "inquiryContactError" : ""
              }`}
              placeholder="Your Inquiry Here"
              value={formData.message}
              onChange={handleChange}
              rows={8}
            ></textarea>
          </div>

          <button type="submit" className="conatactSubmitButton">
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default InquiryForm;
