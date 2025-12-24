/* eslint-disable react/no-unescaped-entities */

import { useLayoutEffect, useState } from "react";
import "./Umrah.css";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { GLOBAl } from "../../config/constants";

const Umrah = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("umrah-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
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
      <main className="umrah-page">
        <section className="insurancePage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="insurancePageMain">
            <img
              src={GLOBAl.umrahBGTopLeft}
              className="isuranceBGTopLeft"
              alt="umrahBGTopLeft"
            />
            <img
              src={GLOBAl.isuranceBGBottomRight}
              className="isuranceBGBottomRight"
              alt="isuranceBGBottomRight"
            />
            <div className="insurancePageHead">
              <img src={GLOBAl.UmrahcomingSoon} alt="comingSoon" />
              <h4>Umrah is Landing Soon</h4>
              <p>Inquire about Umrah to get notified on its arrival</p>
              <button
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
      {/* Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog inquiryModalDialog">
          <div className="modal-content inquiryModalContent">
            <div className="modal-header inquiryModalHeader">
              <i
                className="fas fa-times"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body inquiryModalBody">
              <h2 className="inquiryModaltitle">Inquiry Form</h2>
              <div className="inquiryFormBorder"></div>
              <form
                className="inquiryFormOfficial inquiryFormModal"
                onSubmit={handleSubmit}
              >
                <div className="inquiryNameFields">
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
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
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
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
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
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
                  <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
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
                <div className="inquiryNameFieldsInner inquiryNameFieldsModal">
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
          </div>
        </div>
      </div>
    </>
  );
};

export default Umrah;
