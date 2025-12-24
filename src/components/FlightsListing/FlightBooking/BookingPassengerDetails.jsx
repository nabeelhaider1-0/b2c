/* eslint-disable react/prop-types */
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
const BookingPassengerDetails = ({
  Select,
  nationalities,
  titleOptions,
  titleOptionsCI,
  genderOptions,
  handleInputChange,
  travelers,
  formData,
  invalidFields,
  passengersInputsRef,
}) => {
  // Add these helper functions
  const parseDate = (date) => {
    if (!date) return null;
    const parsedDate = dayjs(date);
    return parsedDate.isValid() ? parsedDate : null;
  };

  const checkDuplicatePassport = (type, index, value) => {
    // Get all passport numbers except current one being edited
    const allPassports = [];

    // Check adults
    formData.adults?.forEach((adult, idx) => {
      if (!(type === "adults" && idx === index) && adult?.passportNumber) {
        allPassports.push({
          number: adult.passportNumber,
          type: "Adult",
          index: idx + 1,
        });
      }
    });

    // Check children
    formData.children?.forEach((child, idx) => {
      if (!(type === "children" && idx === index) && child?.passportNumber) {
        allPassports.push({
          number: child.passportNumber,
          type: "Child",
          index: idx + 1,
        });
      }
    });

    // Check infants
    formData.infants?.forEach((infant, idx) => {
      if (!(type === "infants" && idx === index) && infant?.passportNumber) {
        allPassports.push({
          number: infant.passportNumber,
          type: "Infant",
          index: idx + 1,
        });
      }
    });

    // Check if current value matches any existing passport numbers
    const duplicate = allPassports.find(
      (passport) => passport.number === value
    );

    if (duplicate) {
      return `This passport number is already used by ${duplicate.type} ${duplicate.index}`;
    }

    return null;
  };

  // Update the handlePassportChange function:
  const handlePassportChange = (type, index, value) => {
    const duplicateError = checkDuplicatePassport(type, index, value);
    const fieldKey = `${type.slice(0, -1)}-${index}-passportNumber`;
    const errorId = `passport-error-${type}-${index}`;

    // Remove any existing error message first
    const existingError = document.querySelector(`#${errorId}`);
    if (existingError) {
      existingError.remove();
    }

    if (duplicateError) {
      // Add error class
      invalidFields[fieldKey] = true;

      // Show error message
      const errorDiv = document.createElement("div");
      errorDiv.id = errorId;
      errorDiv.className = "passport-error-message";
      errorDiv.textContent = duplicateError;

      // Add new error message
      const inputEl = document.querySelector(`[data-field="${fieldKey}"]`);
      if (inputEl) {
        inputEl.parentNode.appendChild(errorDiv);
      }

      return false;
    }

    // Clear error
    delete invalidFields[fieldKey];
    return true;
  };
  return (
    <>
      <div className="hotelBookingDetailsSectionContainerRight2">
        <div className="flightBookingDetailsHeading">
          <h5>Passengers Details</h5>
        </div>
        <div className="flightBookingDetailsBorder"></div>
        {/* Render Adult Fields */}
        {[...Array(travelers.value?.adults)].map((_, index) => (
          <div key={`adult-${index + 1}`}>
            <div className="flightBookingPassengersLabel">
              Adult {index + 1}
            </div>
            <div
              className="flightBookingPassengersInputs"
              ref={index === 0 ? passengersInputsRef : null}
              data-field={`adult-${index}-section`}
            >
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
                  <label htmlFor={`title-${index}`}>
                    Title <span>*</span>
                  </label>
                  <Select
                    value={
                      titleOptions.find(
                        (option) =>
                          option.value === formData.adults[index]?.title
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "adults",
                        index,
                        "title",
                        selectedOption
                      )
                    }
                    options={titleOptions}
                    data-field={`adult-${index}-title`}
                    className={
                      invalidFields[`adults-${index}-title`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Select Title"
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`firstName-${index}`}>
                    First Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    data-field={`adult-${index}-firstName`}
                    placeholder="Enter your first name"
                    maxLength={28}
                    className={
                      invalidFields[`adults-${index}-firstName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    value={formData.adults[index]?.firstName}
                    onChange={(e) =>
                      handleInputChange(
                        "adults",
                        index,
                        "firstName",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`firstName-${index}`}>
                    Last Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    data-field={`adult-${index}-lastName`}
                    placeholder="Enter your last name"
                    maxLength={28}
                    className={
                      invalidFields[`adults-${index}-lastName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    value={formData.adults[index]?.lastName}
                    onChange={(e) =>
                      handleInputChange(
                        "adults",
                        index,
                        "lastName",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <div
                className={
                  invalidFields[`adults-${index}-dateOfBirth`]
                    ? "flightBookingPassengersInputsRow invalidPassenger2"
                    : "flightBookingPassengersInputsRow"
                }
              >
                {/* // Update DatePicker implementation */}
                <div className="passengersDatepickerContainer passengersDatepickerContainer1">
                  <label htmlFor={`title-${index}`}>
                    Date of Birth <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(formData.adults[index]?.dateOfBirth)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange("adults", index, "dateOfBirth", date);
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`adults-${index}-dateOfBirth`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    maxDate={dayjs().subtract(12, "year")}
                    views={["year", "month", "day"]}
                  />
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.adults[index]?.passportCountry
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "adults",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`adults-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Choose Country"
                  />
                  {/* <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  /> */}
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Gender <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      genderOptions.find(
                        (option) =>
                          option.value === formData.adults[index]?.gender
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) => {
                      // console.log("Selected Gender:", selectedOption); // Log the selected option
                      handleInputChange(
                        "adults",
                        index,
                        "gender",
                        selectedOption
                      ); // Pass the entire selected option object
                    }}
                    options={genderOptions}
                    className={
                      invalidFields[`adults-${index}-gender`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Choose gender"
                  />
                </div>
              </div>
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersFieldsLabel1">
                  <label htmlFor={`firstName-${index}`}>
                    Passport Number <span>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Passport Number"
                    data-field={`adult-${index}-passportNumber`}
                    // className={
                    //   invalidFields[`adults-${index}-passportNumber`]
                    //     ? "invalidPassenger" // Updated to include "passporter" class
                    //     : "" // Default class
                    // }
                    className={`${
                      invalidFields[`adults-${index}-passportNumber`]
                        ? "invalidPassenger"
                        : ""
                    }`}
                    minLength={8}
                    maxLength={9}
                    // value={formData.adults[index]?.passportNumber}
                    // onChange={(e) =>
                    //   handleInputChange(
                    //     "adults",
                    //     index,
                    //     "passportNumber",
                    //     e.target.value
                    //   )
                    // }
                    value={formData.adults[index]?.passportNumber}
                    onChange={(e) => {
                      const isValid = handlePassportChange(
                        "adults",
                        index,
                        e.target.value
                      );
                      if (isValid) {
                        handleInputChange(
                          "adults",
                          index,
                          "passportNumber",
                          e.target.value
                        );
                      }
                    }}
                  />
                </div>
                <div
                  className={
                    invalidFields[`adults-${index}-passportExpiryDate`]
                      ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
                      : "passengersDatepickerContainer" // Default class
                  }
                >
                  <label htmlFor={`title-${index}`}>
                    Passport Expiry Date <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(
                      formData.adults[index]?.passportExpiryDate
                    )}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange(
                        "adults",
                        index,
                        "passportExpiryDate",
                        date
                      );
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`adults-${index}-passportExpiryDate`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    minDate={dayjs().add(6, "months")} // Set minimum date to 6 months from today
                    maxDate={dayjs().add(10, "years")} // Maximum 10 years from today
                    views={["year", "month", "day"]}
                  />
                </div>
                {/* <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.adults[index]?.passportCountry
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "adults",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`adults-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Choose Country"
                  />
                  <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  />
                </div> */}
              </div>
            </div>
          </div>
        ))}

        {/* Render Child Fields */}
        {[...Array(travelers.value?.children)].map((_, index) => (
          <div key={`child-${index + 1}`}>
            <div className="flightBookingPassengersLabel">
              Child {index + 1}
            </div>
            <div className="flightBookingPassengersInputs">
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
                  <label htmlFor={`title-${index}`}>
                    Title <span>*</span>
                  </label>
                  <Select
                    value={
                      titleOptions.find(
                        (option) =>
                          option.value === formData.children[index]?.title
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "children",
                        index,
                        "title",
                        selectedOption
                      )
                    }
                    options={titleOptionsCI}
                    className={
                      invalidFields[`children-${index}-title`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Select Title"
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`firstName-${index}`}>
                    First Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    maxLength={28}
                    className={
                      invalidFields[`children-${index}-firstName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    value={formData.children[index]?.firstName}
                    placeholder="Enter your first name"
                    onChange={(e) =>
                      handleInputChange(
                        "children",
                        index,
                        "firstName",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`lastName-${index}`}>
                    Last Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    className={
                      invalidFields[`children-${index}-lastName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    maxLength={28}
                    placeholder="Enter your last name"
                    value={formData.children[index]?.lastName}
                    onChange={(e) =>
                      handleInputChange(
                        "children",
                        index,
                        "lastName",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <div
                className={
                  invalidFields[`children-${index}-dateOfBirth`]
                    ? "flightBookingPassengersInputsRow invalidPassenger2"
                    : "flightBookingPassengersInputsRow"
                }
              >
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Date of Birth <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(formData.children[index]?.dateOfBirth)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange("children", index, "dateOfBirth", date);
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`children-${index}-dateOfBirth`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    maxDate={dayjs().subtract(2, "year")}
                    minDate={dayjs().subtract(12, "year")}
                    views={["year", "month", "day"]}
                  />
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.children[index]?.passportCountry
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "children",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`children-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Enter nationality"
                  />
                  {/* <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  /> */}
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Gender <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      genderOptions.find(
                        (option) =>
                          option.value === formData.children[index]?.gender
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "children",
                        index,
                        "gender",
                        selectedOption
                      )
                    }
                    options={genderOptions}
                    className={
                      invalidFields[`children-${index}-gender`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Choose gender"
                  />
                </div>
              </div>
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersFieldsLabel1">
                  <label htmlFor={`firstName-${index}`}>
                    Passport Number <span>*</span>
                  </label>
                  <input
                    // className={
                    //   invalidFields[`children-${index}-passportNumber`]
                    //     ? "invalidPassenger" // Updated to include "passporter" class
                    //     : "" // Default class
                    // }
                    data-field={`child-${index}-passportNumber`}
                    className={`${
                      invalidFields[`children-${index}-passportNumber`]
                        ? "invalidPassenger"
                        : ""
                    }`}
                    minLength={8}
                    maxLength={9}
                    type="text"
                    placeholder="Passport Number"
                    // onChange={(e) =>
                    //   handleInputChange(
                    //     "children",
                    //     index,
                    //     "passportNumber",
                    //     e.target.value
                    //   )
                    // }
                    // value={formData.children[index]?.passportNumber}
                    value={formData.children[index]?.passportNumber}
                    onChange={(e) => {
                      const isValid = handlePassportChange(
                        "children",
                        index,
                        e.target.value
                      );
                      if (isValid) {
                        handleInputChange(
                          "children",
                          index,
                          "passportNumber",
                          e.target.value
                        );
                      }
                    }}
                  />
                </div>
                <div
                  className={
                    invalidFields[`children-${index}-passportExpiryDate`]
                      ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
                      : "passengersDatepickerContainer" // Default class
                  }
                >
                  <label htmlFor={`title-${index}`}>
                    Passport Expiry Date <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(
                      formData.children[index]?.passportExpiryDate
                    )}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange(
                        "children",
                        index,
                        "passportExpiryDate",
                        date
                      );
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`children-${index}-passportExpiryDate`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    minDate={dayjs().add(6, "months")} // Set minimum date to 6 months from today
                    maxDate={dayjs().add(10, "years")} // Maximum 10 years from today
                    views={["year", "month", "day"]}
                  />
                </div>
                {/* <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.children[index]?.passportCountry
                      ) || null
                    } // Find the selected option
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "children",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`children-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Choose Country"
                  />
                  <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  />
                </div> */}
              </div>
            </div>
          </div>
        ))}
        {/* Render Infant Fields */}
        {[...Array(travelers.value?.infants)].map((_, index) => (
          <div key={`infant-${index + 1}`}>
            <div className="flightBookingPassengersLabel">
              Infant {index + 1}
            </div>
            <div className="flightBookingPassengersInputs">
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersDatepickerContainer passengersDatepickerContainerMr">
                  <label htmlFor={`title-${index}`}>
                    Title <span>*</span>
                  </label>
                  <Select
                    value={
                      titleOptions.find(
                        (option) =>
                          option.value === formData.infants[index]?.title
                      ) || null
                    }
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "infants",
                        index,
                        "title",
                        selectedOption
                      )
                    }
                    options={titleOptionsCI}
                    className={
                      invalidFields[`infants-${index}-title`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Select Title"
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`firstName-${index}`}>
                    First Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    className={
                      invalidFields[`infants-${index}-firstName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    maxLength={28}
                    placeholder="Enter your first name"
                    value={formData.infants[index]?.firstName}
                    onChange={(e) =>
                      handleInputChange(
                        "infants",
                        index,
                        "firstName",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="passengersFieldsLabel">
                  <label htmlFor={`lastName-${index}`}>
                    Last Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    className={
                      invalidFields[`infants-${index}-lastName`]
                        ? "invalidPassenger"
                        : ""
                    }
                    maxLength={28}
                    placeholder="Enter your last name"
                    value={formData.infants[index]?.lastName}
                    onChange={(e) =>
                      handleInputChange(
                        "infants",
                        index,
                        "lastName",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
              <div
                className={
                  invalidFields[`infants-${index}-dateOfBirth`]
                    ? "flightBookingPassengersInputsRow invalidPassenger2"
                    : "flightBookingPassengersInputsRow"
                }
              >
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Date of Birth <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(formData.infants[index]?.dateOfBirth)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange("infants", index, "dateOfBirth", date);
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`infants-${index}-dateOfBirth`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    maxDate={dayjs()}
                    minDate={dayjs().subtract(2, "year")}
                    views={["year", "month", "day"]}
                  />
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.infants[index]?.passportCountry
                      ) || null
                    }
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "infants",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`infants-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Enter nationality"
                  />
                  {/* <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  /> */}
                </div>
                <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Gender <span>*</span>{" "}
                  </label>
                  <Select
                    value={
                      genderOptions.find(
                        (n) => n.value === formData.infants[index]?.gender
                      ) || null
                    }
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "infants",
                        index,
                        "gender",
                        selectedOption
                      )
                    }
                    options={genderOptions}
                    className={
                      invalidFields[`infants-${index}-gender`]
                        ? "passengersSelect passengersSelectMr invalidPassenger1"
                        : "passengersSelect passengersSelectMr"
                    }
                    placeholder="Choose gender"
                  />
                </div>
              </div>
              <div className="flightBookingPassengersInputsRow">
                <div className="passengersFieldsLabel1">
                  <label htmlFor={`firstName-${index}`}>
                    Passport Number <span>*</span>
                  </label>
                  <input
                    // className={
                    //   invalidFields[`infants-${index}-passportNumber`]
                    //     ? "invalidPassenger" // Updated to include "passporter" class
                    //     : "" // Default class
                    // }
                    data-field={`infant-${index}-passportNumber`}
                    className={`${
                      invalidFields[`infants-${index}-passportNumber`]
                        ? "invalidPassenger"
                        : ""
                    }`}
                    type="text"
                    minLength={8}
                    maxLength={9}
                    placeholder="Passport Number"
                    // onChange={(e) =>
                    //   handleInputChange(
                    //     "infants",
                    //     index,
                    //     "passportNumber",
                    //     e.target.value
                    //   )
                    // }
                    value={formData.infants[index]?.passportNumber}
                    onChange={(e) => {
                      const isValid = handlePassportChange(
                        "infants",
                        index,
                        e.target.value
                      );
                      if (isValid) {
                        handleInputChange(
                          "infants",
                          index,
                          "passportNumber",
                          e.target.value
                        );
                      }
                    }}
                  />
                </div>
                <div
                  className={
                    invalidFields[`infants-${index}-passportExpiryDate`]
                      ? "passengersDatepickerContainer passengersDatepickerContainer1 invalidPassenger2" // Updated to include "passporter" class
                      : "passengersDatepickerContainer" // Default class
                  }
                  value={formData.infants[index]?.passportNumber}
                >
                  <label htmlFor={`title-${index}`}>
                    Passport Expiry Date <span>*</span>
                  </label>
                  <DatePicker
                    value={parseDate(
                      formData.infants[index]?.passportExpiryDate
                    )}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Default border transparent
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Hover border transparent
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent", // Focused border transparent
                        },
                      },
                    }}
                    onChange={(newValue) => {
                      const date = newValue?.isValid()
                        ? newValue.toDate()
                        : null;
                      handleInputChange(
                        "infants",
                        index,
                        "passportExpiryDate",
                        date
                      );
                    }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      textField: {
                        size: "small",
                        placeholder: "DD/MM/YYYY",
                        className: `passengersDatePicker custom-datepicker ${
                          invalidFields[`infants-${index}-passportExpiryDate`]
                            ? "invalidPassengerr"
                            : ""
                        }`,
                      },
                    }}
                    minDate={dayjs().add(6, "months")} // Set minimum date to 6 months from today
                    maxDate={dayjs().add(10, "years")} // Maximum 10 years from today
                    views={["year", "month", "day"]}
                  />
                </div>
                {/* <div className="passengersDatepickerContainer">
                  <label htmlFor={`title-${index}`}>
                    Passport Country <span>*</span>
                  </label>
                  <Select
                    value={
                      nationalities.find(
                        (n) =>
                          n.value === formData.infants[index]?.passportCountry
                      ) || null
                    }
                    onChange={(selectedOption) =>
                      handleInputChange(
                        "infants",
                        index,
                        "passportCountry",
                        selectedOption
                      )
                    }
                    options={nationalities}
                    className={
                      invalidFields[`infants-${index}-passportCountry`]
                        ? "passengersSelect passengersSelectNationalitytip invalidPassenger1"
                        : "passengersSelect passengersSelectNationalitytip"
                    }
                    placeholder="Choose Country"
                  />
                  <img
                    src={HOTELS.PASSENGERSNATIONALITY}
                    className="passengersNationality"
                    alt="passengersNationality"
                  />
                </div> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BookingPassengerDetails;
