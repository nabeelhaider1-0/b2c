export const customStyles1 = {
  control: (provided, state) => ({
    ...provided,
    paddingLeft: "2.5vw",
    width: "19vw",
    borderRadius: "0.3vw",
    fontSize: "1.04vw",
    border: "0.1vw solid #DADADA",
    boxShadow: state.isFocused ? "none" : provided.boxShadow, // Remove the default blue outline
    borderColor: state.isFocused ? "#DADADA" : provided.borderColor, // Change border color when focused (optional)
    "&:hover": {
      borderColor: "#DADADA", // Maintain hover border color without blue outline
    },
  }),

  singleValue: (provided) => ({
    ...provided,
    display: "flex",
    alignItems: "center",
    color: "#000000",
    fontWeight: 400,
  }),
  placeholder: (provided) => ({
    ...provided,
    textAlign: "left", // Align placeholder text to the left
    paddingLeft: "0vw", // Match the padding to the control
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: 3, // Set high z-index for dropdown
    //   display: state.selectProps.inputValue.length >= 3 ? "block" : "none",
  }),
};
export const customStyles3 = {
  control: (provided, state) => ({
    ...provided,
    paddingLeft: "2.5vw",
    width: window.innerWidth < 768 ? "83vw" : "17vw", // Set width to 83vw for mobile view
    borderRadius: "0.3vw",
    fontSize: window.innerWidth < 768 ? "1.04vh" : "1.04vw",
    border: "0.1vw solid #DADADA",
    boxShadow: state.isFocused ? "none" : provided.boxShadow, // Remove the default blue outline
    borderColor: state.isFocused ? "#DADADA" : provided.borderColor, // Change border color when focused (optional)
    "&:hover": {
      borderColor: "#DADADA", // Maintain hover border color without blue outline
    },
  }),
  dropdownIndicator: () => ({
    display: "none", // This will hide the dropdown arrow icon
  }),
  // Show clear indicator only when there's a value
  clearIndicator: (provided, state) => ({
    ...provided,
    cursor: "pointer",
    paddingRight: "0.5vw",
    color: "#666",
    "&:hover": {
      color: "#000",
    },
    display: state.hasValue ? "flex" : "none",
  }),
  indicatorSeparator: () => ({
    display: "none", // This will hide the separator line
  }),

  singleValue: (provided) => ({
    ...provided,
    display: "flex",
    alignItems: "center",
    color: "#000000",
    fontWeight: 400,
  }),
  placeholder: (provided) => ({
    ...provided,
    textAlign: "left", // Align placeholder text to the left
    paddingLeft: "0vw", // Match the padding to the control
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: 3, // Set high z-index for dropdown
    //   display: state.selectProps.inputValue.length >= 3 ? "block" : "none",
  }),
};

export const customStyles4 = {
  control: (provided, state) => ({
    ...provided,
    paddingLeft: "0vw",
    paddingTop: "0vw",
    minHeight: "0vw",
    height: window.innerHeight < 768 ? "36px" : "",
    width: window.innerWidth < 768 ? "83vw" : "11.5vw", // Set width to 83vw for mobile view
    borderRadius: window.innerWidth < 768 ? "1vw" : "2vw",
    fontSize: window.innerWidth < 768 ? "1.04vh" : "1vw",
    border:
      window.innerWidth < 768 ? "0.1vh solid #DADADA" : "0.1vw solid #DADADA",
    boxShadow: state.isFocused ? "none" : provided.boxShadow, // Remove the default blue outline
    borderColor: state.isFocused ? "#DADADA" : provided.borderColor, // Change border color when focused (optional)
    "&:hover": {
      borderColor: "#DADADA", // Maintain hover border color without blue outline
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    display: "flex",
    alignItems: "center",
    color: "#000000",
    fontWeight: 400,
  }),
  placeholder: (provided) => ({
    ...provided,
    textAlign: "left", // Align placeholder text to the left
    paddingLeft: "0vw", // Match the padding to the control
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: 3, // Set high z-index for dropdown
    //   display: state.selectProps.inputValue.length >= 3 ? "block" : "none",
  }),
};
