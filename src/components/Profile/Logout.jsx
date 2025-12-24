/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Logout = ({ setActiveTab }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("authToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog inquiryModalDialog">
          <div className="modal-content profileLogoutModalContent">
            <div className="modal-header profileLogoutModalHeader">
              <i
                className="fas fa-times"
                data-bs-dismiss="modal"
                aria-label="Close"
                role="button"
              ></i>
            </div>
            <div className="modal-body profileLogoutModalBody">
              <h2 className="profileLogoutModaltitle">Logout</h2>
              <div className="profileLogoutModalBorder"></div>
              <div className="logoutConfirmationDiv">
                <p>Are you sure you want to logout?</p>
                <div className="yesNoDiv">
                  <button
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    role="button"
                    className="noButton"
                    onClick={() => setActiveTab("editProfile")}
                  >
                    No
                  </button>
                  <button
                    className="yesButton"
                    onClick={handleLogout}
                    data-bs-dismiss="modal"
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Logout;