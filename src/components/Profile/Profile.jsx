/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useState } from "react";
import "./Profile.css";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import authAnim from "../../assets/animation/auth.json";
import Lottie from "lottie-react";
import { GLOBAl } from "../../config/constants";
import { jwtDecode } from "jwt-decode";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword";
import ManageCard from "./ManageCard";
import DeleteAccount from "./DeleteAccount";
import Logout from "./Logout";
const apiBaseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState("editProfile");
  const [fade, setFade] = useState(true);

  // Callback to update user state
  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  // Scroll to top on page load
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("profile-page");
    if (aboutBgElements.length > 0) {
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  // Validate token and fetch user profile
  useEffect(() => {
    const validateTokenAndFetchUser = async () => {
      const token = Cookies.get("authToken");
      if (!token) {
        setErrorMessage("No authentication token found. Please log in.");
        setIsLoading(false);
        navigate("/login");
        return;
      }

      try {
        const decoded = jwtDecode(token);
        console.log("decoded token", decoded);
        const currentTime = Date.now() / 1000;
        if (decoded.exp < currentTime) {
          setErrorMessage(
            "Authentication token has expired. Please log in again."
          );
          Cookies.remove("authToken");
          localStorage.removeItem("user");
          setIsLoading(false);
          navigate("/login");
          return;
        }

        const response = await axios.get(`${apiBaseUrl}/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.data.success) {
          const userData = response.data.data.user;
          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
        } else {
          throw new Error(
            response.data.message || "Failed to fetch user profile"
          );
        }
      } catch (error) {
        console.error("Token validation or profile fetch failed:", error);
        setErrorMessage(
          error.response?.data?.message ||
            "Invalid token or server error. Please log in again."
        );
        Cookies.remove("authToken");
        localStorage.removeItem("user");
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    validateTokenAndFetchUser();
  }, [navigate]);

  const handleChangeTab = (tab) => {
    setFade(false);
    setTimeout(() => {
      setActiveTab(tab);
      setFade(true);
    }, 400);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="loginloadingOverlay">
          <Lottie animationData={authAnim} loop autoplay />
        </div>
      );
    }

    if (errorMessage) {
      return <p className="error-message">{errorMessage}</p>;
    }

    switch (activeTab) {
      case "editProfile":
        return <ProfileInfo user={user} onUpdateUser={handleUpdateUser} />;
      case "changePassword":
        return <ChangePassword />;
      case "manageCard":
        return <ManageCard />;
      case "deleteAccount":
        return <DeleteAccount user={user} setActiveTab={setActiveTab} />;
      case "logout":
        return <Logout setActiveTab={setActiveTab} />;
      default:
        return <ProfileInfo user={user} />;
    }
  };

  return (
    <>
      <main className="profile-page">
        <section className="profilePage">
          <header className="headernav">
            <Navbar />
          </header>
        </section>
        <section className="profileWrapper">
          <svg
            width="494"
            height="1008"
            viewBox="0 0 494 1008"
            className="profileBGTopLeft"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              opacity="0.64"
              d="M-137.142 733.276L-135.572 682.713L-168.603 689.261L-174.689 726.12M-135.428 743.541L-117.622 790.263L-150.654 796.81L-168.092 764.952M-18.4915 894.686C-11.4124 901.749 -3.20166 907.332 5.73089 911.157M51.3893 915.184C60.8292 913.297 69.8704 909.535 78.062 904.085M107.57 864.452C111.211 854.775 113.187 844.45 113.4 833.993M103.736 787.286C98.9888 778.196 92.7482 770.135 85.3257 763.504M7.05762 718.876C-2.11893 715.812 -11.7342 714.613 -21.3086 715.339M-62.2718 718.116C-71.8694 718.085 -81.3903 719.979 -90.3594 723.702M-42.9722 820.725C-44.015 831.123 -43.2943 841.641 -40.8461 851.754M-4.19359 756.187C-12.5057 761.416 -19.8646 768.266 -25.9029 776.396M65.9037 726.882C56.4337 728.581 47.3311 732.164 39.05 737.451M135.977 743.634C127.599 738.531 118.431 735.152 108.931 733.663M187.791 790.446C183.023 781.369 176.764 773.324 169.327 766.713"
              stroke="var(--primary-color)"
              strokeWidth="18.5422"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g opacity="1">
              <path
                d="M209.047 156.738C255.583 182.675 289.91 226.037 304.476 277.283C319.042 328.529 312.653 383.463 286.715 429.999C274.13 452.58 247.995 476.864 214.715 500.858C181.623 524.717 142.215 547.768 103.949 568.067C27.5976 608.569 -43.6262 637.807 -49.7506 640.34C-51.4188 641.018 -53.2182 641.313 -55.0157 641.203C-56.8134 641.093 -58.5637 640.58 -60.1368 639.704C-61.7097 638.827 -63.0655 637.608 -64.1046 636.137L-64.1054 636.137C-65.0792 634.758 -65.751 633.191 -66.0789 631.538L-66.1396 631.205C-67.2068 624.666 -79.8017 548.711 -85.5128 462.469C-88.3752 419.247 -89.4959 373.607 -86.6093 332.914C-83.7062 291.988 -76.7996 256.988 -64.2138 234.406C-38.2766 187.87 5.08474 153.544 56.331 138.978C107.577 124.412 162.511 130.801 209.047 156.738ZM185.049 264.563C174.934 251.785 161.257 242.294 145.747 237.29C130.238 232.286 113.593 231.993 97.9174 236.449C82.2417 240.904 68.239 249.908 57.6804 262.321C47.1217 274.735 40.4817 290.001 38.5992 306.189C36.7167 322.376 39.6767 338.758 47.1047 353.264C54.5328 367.769 66.0952 379.746 80.3301 387.68C99.4186 398.319 121.952 400.94 142.973 394.965C163.993 388.99 181.78 374.91 192.419 355.822C200.353 341.587 203.887 325.319 202.575 309.075C201.264 292.831 195.165 277.34 185.049 264.563Z"
                stroke="var(--primary-color)"
                strokeWidth="13.7151"
              />
              <circle
                cx="117.065"
                cy="321.705"
                r="99.8199"
                transform="rotate(29.1334 117.065 321.705)"
                fill="white"
              />
              <path
                d="M210.84 312.576C217.828 311.287 225.173 311.656 232.066 313.653L252.843 319.76L252.855 319.763L252.867 319.767C255.613 320.555 258.052 322.165 259.857 324.38C261.657 326.591 262.739 329.299 262.959 332.141L262.96 332.141C263.384 338.026 260.231 343.498 254.798 346.115C247.879 349.357 238.144 352.182 224.665 354.986C211.208 357.785 194.266 360.518 173.064 363.662C169.17 364.208 165.005 364.767 160.622 365.353L158.754 365.603L157.723 367.181C147.715 382.501 127.561 400.488 111.502 413.343L111.494 413.35L111.486 413.356C99.6182 422.952 84.1705 426.705 69.2668 423.712C68.4804 423.554 67.8126 423.027 67.4606 422.226C67.1558 421.402 67.2821 420.613 67.6892 420.046L67.717 420.006L67.7438 419.967L96.3855 378.011L101.189 370.974L92.6913 371.587C49.984 374.666 6.14883 376.657 -17.3822 377.601C-19.3392 377.665 -21.3828 377.487 -23.2619 377.109L-23.2657 377.108C-27.0817 376.346 -30.6632 374.692 -33.7169 372.28C-36.7704 369.868 -39.2095 366.767 -40.8346 363.232L-40.8381 363.224L-59.3971 323.067C-59.7635 322.274 -59.6956 321.491 -59.3774 320.935L-59.3366 320.866L-59.2994 320.794C-58.9715 320.166 -58.3251 319.712 -57.5629 319.617L-57.5495 319.615L-38.855 317.231L-38.8048 317.224L-38.7544 317.216C-38.4291 317.166 -38.0962 317.192 -37.7823 317.291C-37.4686 317.39 -37.1815 317.559 -36.9434 317.786L-36.9276 317.801L-36.9115 317.815L-2.57922 349.864L-1.06864 351.275L0.965011 350.904L57.2674 340.659L68.1051 338.687L58.6288 333.07L16.1239 307.882C15.3793 307.415 14.924 306.62 14.8905 305.776C14.8599 305.006 15.2446 304.242 15.911 303.799L15.9432 303.777L15.9745 303.756C25.2412 297.338 36.7221 295.58 47.478 298.997L47.4929 299.002C67.0596 305.138 101.746 316.81 121.958 327.866L123.237 328.566L124.671 328.304L210.832 312.577L210.84 312.576Z"
                stroke="var(--primary-color)"
                strokeWidth="8.22907"
              />
            </g>
          </svg>

          <svg
            width="111"
            height="158"
            viewBox="0 0 111 158"
            className="profileBGBottomRight"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g opacity="0.64">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M78.9961 54.3125C73.7581 54.3125 68.7346 56.3933 65.0307 60.0971C61.3269 63.801 59.2461 68.8245 59.2461 74.0625C59.2461 79.3005 61.3269 84.324 65.0307 88.0279C68.7346 91.7317 73.7581 93.8125 78.9961 93.8125C84.2341 93.8125 89.2576 91.7317 92.9614 88.0279C96.6653 84.324 98.7461 79.3005 98.7461 74.0625C98.7461 68.8245 96.6653 63.801 92.9614 60.0971C89.2576 56.3933 84.2341 54.3125 78.9961 54.3125ZM49.3711 74.0625C49.3711 66.2055 52.4923 58.6702 58.0481 53.1145C63.6038 47.5587 71.1391 44.4375 78.9961 44.4375C86.8531 44.4375 94.3884 47.5587 99.9441 53.1145C105.5 58.6702 108.621 66.2055 108.621 74.0625C108.621 81.9195 105.5 89.4548 99.9441 95.0105C94.3884 100.566 86.8531 103.688 78.9961 103.688C71.1391 103.688 63.6038 100.566 58.0481 95.0105C52.4923 89.4548 49.3711 81.9195 49.3711 74.0625Z"
                fill="var(--primary-color)"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M78.9977 103.688C71.7037 103.688 64.5522 105.707 58.3358 109.523C52.1194 113.338 47.0808 118.8 43.7785 125.304C43.4847 125.882 43.08 126.397 42.5873 126.819C42.0946 127.241 41.5236 127.562 40.9069 127.763C40.2903 127.964 39.64 128.042 38.9932 127.992C38.3465 127.942 37.7159 127.765 37.1375 127.471C36.5592 127.178 36.0443 126.773 35.6224 126.28C35.2004 125.788 34.8797 125.217 34.6784 124.6C34.4771 123.983 34.3993 123.333 34.4493 122.686C34.4993 122.039 34.6763 121.409 34.97 120.83C39.0973 112.699 45.3958 105.87 53.1671 101.1C60.9384 96.3291 69.879 93.8039 78.9977 93.8039C88.1163 93.8039 97.0569 96.3291 104.828 101.1C112.6 105.87 118.898 112.699 123.025 120.83C123.619 121.999 123.723 123.354 123.317 124.6C122.91 125.845 122.026 126.878 120.858 127.471C119.69 128.065 118.334 128.17 117.088 127.763C115.843 127.357 114.81 126.472 114.217 125.304C110.915 118.799 105.877 113.336 99.6604 109.52C93.444 105.704 86.2921 103.688 78.9977 103.688ZM103.685 34.5625C103.685 33.253 104.205 31.9971 105.131 31.0712C106.057 30.1452 107.313 29.625 108.623 29.625H138.248C139.557 29.625 140.813 30.1452 141.739 31.0712C142.665 31.9971 143.185 33.253 143.185 34.5625C143.185 35.872 142.665 37.1279 141.739 38.0538C140.813 38.9798 139.557 39.5 138.248 39.5H108.623C107.313 39.5 106.057 38.9798 105.131 38.0538C104.205 37.1279 103.685 35.872 103.685 34.5625Z"
                fill="var(--primary-color)"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M87.5294 25.3639C84.7118 24.9078 81.8617 24.6815 79.0073 24.6875H78.9974C68.2554 24.6875 57.7547 27.8729 48.823 33.8408C39.8914 39.8087 32.93 48.2912 28.8192 58.2155C24.7085 68.1398 23.6329 79.0602 25.7285 89.5958C27.8242 100.131 32.997 109.809 40.5927 117.405C48.1884 125 57.866 130.173 68.4016 132.269C78.9372 134.365 89.8576 133.289 99.7819 129.178C109.706 125.067 118.189 118.106 124.157 109.174C130.125 100.243 133.31 89.742 133.31 79V78.9901C133.316 76.1358 133.09 73.2857 132.634 70.468C132.519 69.8234 132.534 69.1624 132.677 68.5236C132.82 67.8847 133.089 67.2807 133.468 66.7468C133.847 66.2128 134.328 65.7595 134.884 65.4133C135.439 65.0671 136.058 64.8348 136.705 64.73C137.351 64.6253 138.012 64.6501 138.648 64.803C139.285 64.956 139.885 65.234 140.413 65.621C140.941 66.0079 141.387 66.496 141.725 67.0569C142.062 67.6177 142.285 68.2402 142.38 68.888C144.448 81.852 142.492 95.1385 136.774 106.956C131.056 118.773 121.853 128.553 110.404 134.977C98.955 141.401 85.8117 144.161 72.7461 142.883C59.6805 141.605 47.3209 136.351 37.3337 127.831C27.3466 119.31 20.2123 107.932 16.8927 95.2308C13.573 82.5295 14.2278 69.1157 18.7686 56.7981C23.3095 44.4805 31.518 33.8514 42.2875 26.344C53.057 18.8365 65.8695 14.8118 78.9974 14.8125M143.185 79.0099L138.247 79H143.185V79.0099Z"
                fill="var(--primary-color)"
              />
            </g>
          </svg>

          <div className="profile-menu">
            <div className="profileSidebar">
              <ul>
                <li
                  className={activeTab === "editProfile" ? "active" : ""}
                  onClick={() => handleChangeTab("editProfile")}
                >
                  <i className="bx bx-user-circle"></i>
                  Profile
                </li>
                <li
                  className={activeTab === "changePassword" ? "active" : ""}
                  onClick={() => handleChangeTab("changePassword")}
                >
                  <i className="bx bx-lock-alt"></i>
                  Change Password
                </li>
                {/* <li
                  className={activeTab === "manageCard" ? "active" : ""}
                  onClick={() => handleChangeTab("manageCard")}
                >
                  <i className="bx bx-wallet"></i>
                  Manage Cards
                </li> */}
                <li
                  className={activeTab === "deleteAccount" ? "active" : ""}
                  onClick={() => handleChangeTab("deleteAccount")}
                >
                  <i className="bx bx-trash"></i>
                  Delete Account
                </li>
                <li
                  className={activeTab === "logout" ? "active" : ""}
                  onClick={() => handleChangeTab("logout")}
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                >
                  <i className="bx bx-log-out"></i>
                  Logout
                </li>
              </ul>
            </div>
            <div
              className={`profileContent ${
                fade ? "profileTabFadeIn" : "profileTabFadeOut"
              }`}
            >
              {renderContent()}
            </div>
          </div>
          <div className="footerPart">
            <Footer />
          </div>
        </section>
      </main>
    </>
  );
};

export default Profile;
