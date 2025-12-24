import { useState } from "react";
import axios from "axios";
import Navbar from "../navbar/Navbar";
import "./ContactUs.css";
import { Link } from "react-router-dom";
import Footer from "../footer/Footer";
import PhoneInput from "react-phone-input-2";
import { GLOBAl } from "../../config/constants";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    privacy: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const ContactUsApiURL = import.meta.env.VITE_API_CONTACTUS_URL;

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    for (const [key, value] of Object.entries(formData)) {
      if (key !== "privacy" && !value) {
        newErrors[key] = true;
      }
    }
    // Validate phone number: Must have at least 9 digits
    const phoneRegex = /^\d{11,}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Phone number must have at least 9 digits.";
    }

    if (!formData.privacy) {
      newErrors.privacy = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Build payload with API-expected keys
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    try {
      setIsSubmitting(true);
      await axios.post(`${ContactUsApiURL}/email/contact-us`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      setSuccessMessage("Email sent successfully.");
      setTimeout(() => setSuccessMessage(""), 4000);
      toast.success("Email sent successfully!", {
        position: "top-left",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      // Clear form data
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        privacy: false,
      });
    } catch (error) {
      console.error("Failed to send contact form:", error);
      setErrorMessage(
        "There was an error sending your message. Please try again later."
      );
      setTimeout(() => setErrorMessage(""), 4000);
      toast.error(
        "There was an error sending your message. Please try again later.",
        {
          position: "top-left",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <main className="contact-page">
        <section className="contactpage1">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="contactPart">
            <svg
              width="156"
              height="224"
              className="contactBGUser"
              viewBox="0 0 156 224"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.64" clipPath="url(#clip0_18106_88939)">
                <path
                  d="M46.841 167.462C45.4156 166.479 43.4606 166.837 42.4771 168.263C41.4937 169.688 41.8523 171.643 43.2776 172.627C44.703 173.61 46.658 173.251 47.6415 171.826C48.6249 170.401 48.2663 168.446 46.841 167.462Z"
                  fill="var(--primary-color)"
                />
                <path
                  d="M58.9609 163.499L49.51 150.94L51.1843 139.088C57.9412 137.787 64.3855 134.343 69.162 129.408L71.9839 126.494L76.6832 129.736C80.9547 132.684 86.8275 131.606 89.7747 127.335L100.999 111.067C115.735 89.7101 110.349 60.346 88.9914 45.6099C67.5796 30.8361 38.3045 36.2106 23.5341 57.6176L12.3097 73.8853C9.98709 77.2514 10.1656 81.6114 12.4355 84.7509L10.3474 87.7772C7.40016 92.0487 8.47749 97.9215 12.7489 100.869L15.0166 102.433C14.4554 105.634 14.3556 108.899 14.7202 112.129C14.797 112.801 14.8948 113.472 15.0133 114.138L4.53276 119.907L-10.5629 115.529C-28.1165 110.441 -48.8395 118.317 -59.8375 134.257C-60.8215 135.683 -60.4631 137.637 -59.037 138.621L54.5784 217.013C56.0043 217.997 57.9582 217.639 58.9422 216.213C69.9402 200.273 69.9484 178.104 58.9609 163.499ZM84.6104 123.772C83.628 125.195 81.6704 125.555 80.2465 124.572L76.3056 121.853C80.4701 117.222 84.6406 112.113 88.4933 106.905C88.6021 106.759 88.7071 106.615 88.8137 106.471L94.0531 110.086L84.6104 123.772ZM18.2745 81.8124C16.8507 80.83 16.4916 78.8724 17.474 77.4486L26.9168 63.7631L32.1581 67.3795C31.9807 67.6547 31.8031 67.9315 31.6252 68.2109L31.6071 68.2392L31.6055 68.2416C28.2102 73.5492 25.0057 79.117 22.2164 84.5318L18.2747 81.8121L18.2745 81.8124ZM16.3122 95.7044C14.8884 94.722 14.5293 92.7644 15.5117 91.3406L17.2934 88.7584L19.4102 90.219L17.6865 93.8927C17.3592 94.5932 17.0566 95.3049 16.7791 96.0265L16.3122 95.7044ZM35.6488 62.1651L30.5782 58.6664C43.8269 42.2629 67.7085 38.548 85.4281 50.7742C103.069 62.9461 108.137 86.6334 97.5181 104.854L92.448 101.356C102.102 86.9668 98.4658 67.393 84.1761 57.5333L79.554 54.3442C65.2646 44.4847 45.674 48.0326 35.6488 62.1651ZM75.9905 59.5083L80.6125 62.6975C92.183 70.6809 95.0178 86.6063 87.0366 98.1592C86.4759 98.9718 85.9813 99.6749 85.5234 100.309L85.5057 100.334L82.5943 97.6444C74.6845 90.3375 69.258 80.4789 67.3145 69.8844C67.1643 69.0661 66.6953 68.3409 66.0105 67.8683C59.0759 63.0835 50.2576 61.6627 42.1864 63.9728C50.5226 54.2047 65.1461 52.0259 75.9905 59.5083ZM22.1324 99.7202C23.8068 94.5282 31.0578 80.8551 36.3253 72.5215L42.998 70.2855C49.1253 68.2334 55.9149 69.0163 61.4066 72.3577C63.7932 83.7678 69.7709 94.3399 78.3367 102.253L81.7633 105.419C77.7883 110.636 73.535 115.69 69.3569 120.154L69.3526 120.158C68.012 121.595 67.115 122.496 64.6543 125.044C57.6273 132.303 46.3893 135.497 36.9161 131.943C33.0106 130.473 29.525 128.068 26.7649 124.939C22.5902 120.197 20.373 113.514 20.8399 106.451L26.1039 110.083C25.0961 113.824 26.4766 117.964 29.843 120.286L35.0073 123.85C39.2872 126.803 45.1455 125.728 48.0988 121.448C51.046 117.177 49.9686 111.304 45.6972 108.357L40.5329 104.793C37.0916 102.419 32.7302 102.691 29.6628 104.916L22.1324 99.7202ZM22.8527 129.953C24.3642 131.547 26.0373 132.981 27.845 134.23C29.2577 135.205 30.7523 136.061 32.3075 136.796L24.4154 138.473L22.8527 129.953ZM18.2753 139.778L4.10912 142.788C4.83292 136.911 5.99231 131.097 7.57771 125.393L14.8976 121.364L18.2753 139.778ZM44.6351 140.591L43.3001 150.04C38.5289 153.549 33.5035 156.698 28.2655 159.461L25.5479 144.647L44.6351 140.591ZM32.6057 110.758C33.5894 109.333 35.5437 108.974 36.9696 109.958L42.1339 113.521C43.5577 114.503 43.9168 116.461 42.9344 117.885C41.9506 119.311 39.9962 119.669 38.5706 118.685L33.4063 115.122C31.9825 114.14 31.6233 112.182 32.6057 110.758ZM-52.7882 135.309C-42.9388 123.223 -26.4032 117.47 -12.31 121.555L1.05871 125.432C-0.750899 132.321 -1.97206 139.351 -2.59161 146.446L-2.59515 146.482L-2.59524 146.483C-3.04727 151.693 -3.17392 156.926 -2.97447 162.153L-3.31647 169.444L-52.7882 135.309ZM2.92218 170.351L3.29944 162.312C3.30367 162.222 3.30406 162.132 3.30062 162.042C3.13519 157.807 3.19502 153.565 3.47989 149.336L19.408 145.951L22.4162 162.35C18.5494 164.126 14.5905 165.694 10.5563 167.048C10.3135 167.129 10.6763 166.987 2.92218 170.351ZM5.9845 175.861L12.6792 172.954C17.6741 171.273 22.5584 169.279 27.3032 166.985C27.3318 166.972 27.36 166.957 27.3885 166.943L27.3989 166.938C33.7506 163.859 39.8316 160.25 45.5774 156.15L53.9472 167.271C62.7684 178.997 63.2591 196.498 55.4563 209.996L5.9845 175.861Z"
                  fill="var(--primary-color)"
                />
                <path
                  d="M54.9054 194.191C55.5631 189.546 55.1527 184.733 53.7186 180.273C53.1883 178.623 51.4213 177.716 49.7719 178.247C48.1222 178.777 47.2152 180.544 47.7453 182.194C48.8907 185.756 49.2181 189.6 48.6927 193.311C48.4495 195.03 49.6465 196.615 51.359 196.857C53.0743 197.1 54.6621 195.906 54.9054 194.191Z"
                  fill="var(--primary-color)"
                />
              </g>
              <defs>
                <clipPath id="clip0_18106_88939">
                  <rect
                    width="160.624"
                    height="160.624"
                    fill="white"
                    transform="translate(22.8887) rotate(34.6051)"
                  />
                </clipPath>
              </defs>
            </svg>
            <svg
              width="146"
              className="contactBGFlight"
              height="224"
              viewBox="0 0 146 224"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.64" clipPath="url(#clip0_18106_88774)">
                <path
                  d="M37.8643 44.3839L4.37898 85.9337L14.0985 102.767L53.8685 71.8078M29.005 4.375C27.0152 8.16973 26.0175 12.4061 26.1046 16.6899C26.1917 20.9738 27.3609 25.1661 29.5033 28.8767L56.7963 76.1495C65.2147 90.7306 77.0203 103.07 91.2148 112.125C90.4702 95.3047 85.6866 78.9108 77.2682 64.3296L49.9752 17.0568C47.8327 13.3462 44.7866 10.2378 41.1201 8.02051C37.4537 5.80324 33.2861 4.54919 29.005 4.375Z"
                  stroke="var(--primary-color)"
                  strokeWidth="8.75"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M29.0076 4.375C33.2889 4.54912 37.4566 5.80318 41.123 8.02054C44.7894 10.2379 47.8355 13.3465 49.9779 17.0572L77.2709 64.33C85.6892 78.9112 90.4729 95.3051 91.2175 112.126C77.0229 103.071 65.2173 90.731 56.7989 76.1499L29.5059 28.8772C27.3635 25.1665 26.1944 20.9742 26.1073 16.6904C26.0201 12.4065 27.0179 8.17017 29.0076 4.37544M59.2918 32.0421L111.952 23.828L121.672 40.6617L74.9867 59.619"
                  stroke="var(--primary-color)"
                  strokeWidth="8.75"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M86.5516 108.971L68.8783 125.022L60.2456 110.069L71.485 96.4301M90.8155 106.509L113.553 99.2292L104.92 84.2764L87.6537 87.163M184.109 106.228C189.006 106.848 193.747 108.364 198.095 110.699M214.734 127.376C217.195 131.654 218.849 136.348 219.613 141.224M215.168 164.895C212.897 169.277 209.839 173.204 206.147 176.48M186.124 186.948C181.273 187.862 176.296 187.875 171.441 186.988M129.343 169.917C125.187 167.254 121.557 163.849 118.633 159.873M106.004 142.96C102.8 139.206 100.314 134.894 98.6699 130.24M149.349 119.205C152.744 115.622 156.769 112.694 161.223 110.567M139.026 154.115C138.142 149.259 138.159 144.282 139.076 139.432M151.801 190.551C149.262 186.319 147.523 181.655 146.67 176.794M181.141 212.918C176.518 211.19 172.252 208.627 168.556 205.355M215.225 218.948C210.372 219.849 205.395 219.85 200.542 218.952"
                  stroke="var(--primary-color)"
                  strokeWidth="8.75"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_18106_88774">
                  <rect
                    width="224"
                    height="224"
                    fill="white"
                    transform="matrix(-1 0 0 1 224 0)"
                  />
                </clipPath>
              </defs>
            </svg>
            <div className="contactPartRow row">
              <div className="contactPartColLeft col-md-6">
                <div className="contactFormContainer">
                  <h2>Get in touch</h2>
                  <p>Our friendly team would love to hear from you.</p>
                  <div className="contactFormContacts">
                    <div className="contactFormContactsEmailPhone">
                      {/* <img src={GLOBAl.orangeMail} alt="orangeMail" /> */}
                      <svg
                        width="25"
                        height="18"
                        viewBox="0 0 25 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M22.3906 0.5625H2.60938C1.44392 0.5625 0.5 1.51228 0.5 2.67188V15.3281C0.5 16.4946 1.45086 17.4375 2.60938 17.4375H22.3906C23.5463 17.4375 24.5 16.4986 24.5 15.3281V2.67188C24.5 1.51434 23.5598 0.5625 22.3906 0.5625ZM22.0952 1.96875L13.9916 10.0297C13.5931 10.4281 13.0634 10.6475 12.5 10.6475C11.9366 10.6475 11.4069 10.4281 11.0071 10.0284L2.90478 1.96875H22.0952ZM1.90625 15.0419V2.95898L7.98303 9.00375L1.90625 15.0419ZM2.90567 16.0312L8.98006 9.99548L10.0141 11.0241C10.6781 11.6881 11.561 12.0538 12.5 12.0538C13.439 12.0538 14.3219 11.6881 14.9846 11.0254L16.0199 9.99548L22.0943 16.0312H2.90567ZM23.0938 15.0419L17.017 9.00375L23.0938 2.95898V15.0419Z"
                          fill="var(--primary-color)"
                        />
                      </svg>

                      <h6>support@escapra.com</h6>
                    </div>
                    <div className="contactFormContactsEmailPhone">
                      {/* <img src={GLOBAl.orangePhone} alt="orangePhone" /> */}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M5.1084 -0.164062C5.76805 -0.164014 6.38582 0.109115 6.9043 0.616211L7.39746 1.0918C7.56121 1.25494 7.72287 1.4212 7.88086 1.58398C8.04368 1.75159 8.20074 1.91363 8.36719 2.08008L9.79297 3.50488L9.98535 3.71191C10.4082 4.20571 10.6357 4.76656 10.6357 5.34375C10.6357 6.00379 10.3333 6.64125 9.79297 7.18164C9.6445 7.33011 9.49691 7.47783 9.35449 7.625V7.62598C8.97458 8.01483 8.57745 8.41243 8.15723 8.79785C8.46771 9.48616 8.90475 10.1735 9.5498 10.9902H9.55078C10.8953 12.6388 12.2985 13.9181 13.8408 14.8975C13.9907 14.9928 14.161 15.08 14.3525 15.1758C14.4704 15.2347 14.5961 15.2992 14.7227 15.3682L16.3486 13.7432C16.876 13.2158 17.5047 12.9249 18.168 12.9248C18.8308 12.9248 19.4551 13.2151 19.9688 13.748L22.8438 16.623C23.3839 17.1633 23.6628 17.7982 23.6641 18.4463C23.6652 19.0939 23.3891 19.7357 22.8555 20.292C22.6331 20.524 22.4014 20.7508 22.1758 20.9668C21.8438 21.2891 21.5359 21.5839 21.2656 21.9102L21.2637 21.9082C21.2537 21.9219 21.2459 21.9337 21.2402 21.9395C20.4282 22.8212 19.4277 23.2519 18.1924 23.252C18.0781 23.252 17.9686 23.2469 17.8594 23.2422L17.8564 23.2412C16.0491 23.1243 14.4323 22.4433 13.2373 21.877L13.2363 21.876C10.0865 20.3492 7.32696 18.1917 5.03516 15.4521H5.03418C3.26707 13.3289 2.03729 11.3277 1.19434 9.19629L1.03125 8.76855C0.48045 7.28521 0.263105 6.04522 0.356445 4.87109L0.401367 4.51953C0.537862 3.71395 0.906871 3.00719 1.5 2.41406L3.28906 0.625L3.29199 0.623047C3.82917 0.110975 4.45188 -0.164062 5.1084 -0.164062ZM5.1084 1.33594C4.86481 1.33594 4.59708 1.45079 4.3418 1.69727L2.56445 3.47461C2.13278 3.90632 1.90555 4.40166 1.85156 5C1.78719 5.813 1.9157 6.70459 2.27539 7.78613L2.44434 8.26172C3.23076 10.3841 4.42127 12.3682 6.19629 14.5049L6.60449 14.9814C8.67338 17.331 11.1256 19.1969 13.8945 20.5371C14.9866 21.0569 16.4228 21.6575 17.959 21.7559H17.958C18.0397 21.7607 18.1215 21.7656 18.1973 21.7656C18.9987 21.7656 19.6085 21.5062 20.125 20.9512C20.4468 20.5664 20.8023 20.2263 21.1348 19.9033L21.1357 19.9023C21.3601 19.6876 21.5679 19.4843 21.7656 19.2725L21.7666 19.2705C22.0403 18.9856 22.1602 18.7164 22.1621 18.4688C22.164 18.2224 22.0495 17.9636 21.7832 17.6973L18.8994 14.8174L18.8945 14.8125C18.7197 14.6243 18.4635 14.4395 18.168 14.4395C17.9285 14.4396 17.6667 14.5598 17.4092 14.8174L15.6201 16.6064C15.5358 16.6908 15.245 16.9794 14.791 16.9795C14.6093 16.9795 14.4311 16.9334 14.2529 16.8418V16.8428C14.2389 16.8357 14.2267 16.8288 14.2188 16.8242C14.2104 16.8195 14.2059 16.8168 14.2012 16.8145L14.1934 16.8105L14.1855 16.8057C14.0358 16.7104 13.8661 16.623 13.6748 16.5273L13.6729 16.5264C13.4726 16.4239 13.2413 16.3138 13.0264 16.1738V16.1729C11.3455 15.105 9.82115 13.7196 8.37695 11.9385L8.37598 11.9375C7.57016 10.9242 7.04936 10.0692 6.67383 9.16699L6.66895 9.15625L6.66992 9.15527C6.66928 9.15337 6.66833 9.1513 6.66602 9.14551C6.6637 9.13971 6.65935 9.12942 6.65527 9.11719C6.60444 8.96462 6.55653 8.77109 6.58301 8.55566C6.61003 8.33594 6.71271 8.10958 6.93457 7.8877L6.95801 7.86328L6.96484 7.85645L7.07422 7.97949L6.96582 7.85645C7.42003 7.45426 7.83218 7.03296 8.27832 6.58203V6.58105C8.3519 6.50747 8.42579 6.43282 8.5 6.35742C8.57406 6.28217 8.64895 6.20652 8.72363 6.13184C9.00283 5.85263 9.12489 5.59048 9.125 5.35352C9.125 5.11655 9.00277 4.85442 8.72363 4.5752L7.2959 3.14746C7.21272 3.0619 7.12999 2.97689 7.04688 2.89258C6.9639 2.8084 6.88057 2.72477 6.79883 2.64062V2.63965C6.47249 2.3085 6.17406 2.00199 5.85742 1.70898L5.85156 1.70312V1.70215C5.60132 1.44788 5.34466 1.33599 5.1084 1.33594Z"
                          fill="var(--primary-color)"
                          stroke="var(--primary-color)"
                          strokeWidth="0.328571"
                        />
                      </svg>

                      <h6>+973 13302122</h6>
                    </div>
                  </div>
                  <form className="contactForm" onSubmit={handleSubmit}>
                    <div className="name-fields">
                      <div className="name-fieldsInner">
                        <label htmlFor="firstName">
                          First name <span>*</span>
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`contactformfields ${
                            errors.firstName ? "contactError" : ""
                          }`}
                          placeholder="First name"
                        />
                      </div>
                      <div className="name-fieldsInner">
                        <label htmlFor="lastName">
                          Last name <span>*</span>
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={`contactformfields ${
                            errors.lastName ? "contactError" : ""
                          }`}
                          placeholder="Last name"
                        />
                      </div>
                    </div>

                    <div className="contact-fields">
                      <div className="name-fieldsInner">
                        <label htmlFor="email">
                          Email <span>*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`contactformfields ${
                            errors.email ? "contactError" : ""
                          }`}
                          placeholder="you@company.com"
                        />
                      </div>
                      <div className="name-fieldsInner">
                        <label htmlFor="phone">
                          Phone number <span>*</span>
                        </label>
                        <PhoneInput
                          className={`ReactTelNumberr ${
                            errors.phone ? "contactError" : ""
                          }`}
                          country={"us"}
                          value={formData.phone}
                          onChange={(value) =>
                            handleChange({ target: { id: "phone", value } })
                          } // Update the state correctly
                          type="tel"
                          id="phone"
                          inputProps={{
                            name: "phone",
                          }}
                        />
                      </div>
                    </div>
                    <div className="name-fieldsInner">
                      <label htmlFor="message" className="conatactMessage">
                        Message <span>*</span>
                      </label>
                      <textarea
                        id="message"
                        className={`contactformfields ${
                          errors.message ? "contactError" : ""
                        }`}
                        placeholder="Write your message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                      ></textarea>
                    </div>
                    <div className="contactPrivacyPolicy">
                      <input
                        type="checkbox"
                        id="privacy"
                        checked={formData.privacy}
                        onChange={handleChange}
                        className={`conatactCheckbox ${
                          errors.privacy ? "contactError" : ""
                        }`}
                      />
                      <label
                        htmlFor="privacy"
                        className={`${
                          errors.privacy ? "contactErrorLabel" : ""
                        }`}
                      >
                        You agree to our friendly{" "}
                        <Link
                          to="/privacyPolicy"
                          target="_blank"
                          className={`${
                            errors.privacy ? "contactErrorLabel" : ""
                          }`}
                        >
                          Privacy Policy
                        </Link>
                        .
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="contactSubmitButton"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="loading-texter contactSendingEmail">
                          <span className="loading-spinnerr"></span>
                          Sending...
                        </span>
                      ) : (
                        "Send message"
                      )}
                    </button>
                    {/* {successMessage && (
                      <p className="contactSuccessMessage">{successMessage}</p>
                    )}
                    {errorMessage && (
                      <p className="contactErrorMessage">{errorMessage}</p>
                    )} */}
                  </form>
                </div>
              </div>
              <div className="contactPartColRight col-md-6">
                <img src={GLOBAl.contactImg} alt="contactImg" />
              </div>
            </div>
          </div>
          <div className="footerPart">
            <Footer />
          </div>
        </section>
        <ToastContainer />
      </main>
    </>
  );
};

export default ContactUs;
