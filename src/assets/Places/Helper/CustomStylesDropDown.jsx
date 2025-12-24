export const customStyles = {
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
  dropdownIndicator: () => ({
    display: "none", // This will hide the dropdown arrow icon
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
  menu: (provided, state) => ({
    ...provided,
    zIndex: 3, // Set high z-index for dropdown
    display: state.selectProps.inputValue.length >= 3 ? "block" : "none",
  }),
};
