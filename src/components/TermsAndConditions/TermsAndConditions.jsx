/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-irregular-whitespace */
import { useLayoutEffect } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import "./TermsAndConditions.css";
import { GLOBAl } from "../../config/constants";

const TermsAndConditions = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("TC-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <>
      <main className="TC-page">
        <section className="TCPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="TCPart">
            <svg
              width="114"
              height="253"
              className="termBGBook"
              viewBox="0 0 114 253"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.64"
                d="M-7.54574 184.994L-14.4325 197.357L-22.1138 190.594L-18.3841 180.804M-5.61703 182.804L5.77565 174.408L-1.90595 167.644L-11.0575 172.536M46.733 164.974C49.6009 164.395 52.5508 164.348 55.4356 164.837M67.9406 171.052C70.1336 172.989 71.9518 175.312 73.3046 177.907M75.2915 192.045C74.8456 194.936 73.8717 197.721 72.4183 200.261M63.1545 209.933C60.603 211.365 57.8099 212.315 54.9147 212.737M28.0344 211.122C25.1958 210.414 22.5117 209.189 20.116 207.509M9.81906 200.401C7.30818 198.899 5.09498 196.948 3.28995 194.646M29.6665 178.848C30.8947 176.192 32.6007 173.785 34.6995 171.747M30.4804 200.412C29.0642 197.852 28.131 195.053 27.7272 192.155M44.5576 218.459C42.3297 216.562 40.4695 214.272 39.0698 211.703M65.2749 225.464C62.3506 225.37 59.4687 224.738 56.773 223.6M85.5617 222.395C83.0066 223.821 80.2113 224.764 77.315 225.179"
                stroke="var(--primary-color)"
                strokeWidth="5.18682"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g opacity="0.64">
                <g clipPath="url(#clip0_18106_88765)">
                  <path
                    d="M99.8818 135.704H6.54325C2.0864 135.704 -1.52637 132.092 -1.52637 127.635"
                    stroke="var(--primary-color)"
                    strokeWidth="4.03481"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M83.7392 111.495H-9.59933C-14.0562 111.495 -17.6689 115.108 -17.6689 119.565H75.6696C75.6696 115.108 79.2824 111.495 83.7392 111.495ZM83.7392 111.495C88.1961 111.495 91.8088 115.108 91.8088 119.565V127.635C91.8088 132.091 95.4216 135.704 99.8785 135.704C104.335 135.704 107.948 132.091 107.948 127.635V10.0872C107.948 5.63034 104.335 2.01758 99.8785 2.01758M99.8785 2.01758C95.4216 2.01758 91.8088 5.63034 91.8088 10.0872H-1.52971C-1.52971 5.63034 2.08305 2.01758 6.5399 2.01758H99.8785ZM14.6095 10.0872V103.426"
                    stroke="var(--primary-color)"
                    strokeWidth="4.03481"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M71.6416 80.9648L75.6764 84.9996L91.8156 68.8604"
                    stroke="var(--primary-color)"
                    strokeWidth="4.03481"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M80.397 68.8608H63.5654V93.0696H87.7743V84.3076M71.635 40.6171L75.6699 44.6519L91.8091 28.5127"
                    stroke="var(--primary-color)"
                    strokeWidth="4.03481"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M80.3935 28.5127H63.5619V52.7215H87.7707V43.9596M34.7803 28.5127H55.4923M34.7803 36.5823H55.4923M34.7803 44.6519H55.4923M34.7803 52.7215H55.4923M34.7803 68.8608H55.4923M34.7803 76.9304H55.4923M34.7803 85H55.4923M34.7803 93.0696H55.4923"
                    stroke="var(--primary-color)"
                    strokeWidth="4.03481"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <rect
                  x="-23.5862"
                  y="0.134494"
                  width="137.452"
                  height="137.452"
                  stroke="var(--primary-color)"
                  strokeWidth="0.268987"
                />
              </g>
              <defs>
                <clipPath id="clip0_18106_88765">
                  <rect
                    x="-23.7207"
                    width="137.721"
                    height="137.721"
                    fill="white"
                  />
                </clipPath>
              </defs>
            </svg>
            <svg
              width="146"
              height="224"
              className="privacyBGFlight"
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
            <div className="TCPageMain">
              <div className="TCPageMainBG">
                <h1>Terms & Conditions</h1>
                <div className="TCPageMainBGScroller">
                  <h3>1. Introduction</h3>
                  <p>
                    Welcome to Escapra Trips (“Escapra”, “we”, “our”, or “us”).
                    These Terms and Conditions govern your access to and use of
                    our website www.escapra.com and all services offered through
                    it (collectively, the “Platform”). By using Escapra, you
                    agree to be bound by these Terms. If you do not accept these
                    terms, please do not use our services.
                  </p>
                  <h3>2. Services Offered</h3>
                  <p>
                    Escapra is an online travel platform that enables users to:
                    Search, compare, and book travel services including hotels,
                    flights, tours, transfers, and packages Access exclusive
                    offers, promotions, and discounts Manage and track bookings
                    via your personal Escapra account All services are subject
                    to availability, third-party supplier terms, and applicable
                    laws.
                  </p>
                  <h3>3. User Eligibility</h3>
                  <p>
                    To use Escapra, you must: Be at least 18 years old (or meet
                    the age of majority in your jurisdiction) Provide accurate
                    and current personal and payment information Use the
                    platform for lawful and personal purposes only Escapra
                    reserves the right to suspend or terminate any account found
                    in violation of these terms.
                  </p>
                  <h3>4. Bookings and Payments</h3>
                  <p>
                    All bookings are subject to confirmation by the relevant
                    travel service providers. Prices displayed include taxes
                    unless stated otherwise. Additional fees (e.g., city taxes
                    or baggage fees) may apply. Payments must be made using the
                    accepted payment methods available on our platform. Escapra
                    uses secure, PCI DSS-compliant payment gateways to process
                    transactions.
                  </p>
                  <h3>5. Cancellations, Refunds, and Changes</h3>
                  <p>
                    Cancellation and refund policies vary depending on the
                    service provider. These terms are displayed during the
                    booking process. Some bookings are non-refundable or carry
                    cancellation charges. Any request to modify or cancel a
                    booking must be submitted via your Escapra account or by
                    contacting our support team. Escapra is not responsible for
                    any refund denial by third-party suppliers. For full
                    details, refer to our Refund and Exchange Policy.
                  </p>
                  <h3>6. User Responsibilities</h3>
                  <p>
                    You agree to: Provide accurate personal and payment
                    information Comply with all applicable visa, passport, and
                    travel requirements Not misuse the platform for fraudulent,
                    abusive, or illegal activities Not attempt to
                    reverse-engineer, copy, or disrupt our website and systems
                    Escapra reserves the right to take legal action against
                    misuse or abuse of the platform.
                  </p>
                  <h3>7. Supplier Responsibility</h3>
                  <p>
                    Escapra acts as an intermediary between users and
                    third-party service providers. We are not responsible for:
                    Quality or delivery of services provided by hotels,
                    airlines, or other vendors Service disruptions, delays, or
                    cancellations caused by the supplier Acts of God, strikes,
                    government actions, or other force majeure events All
                    bookings are subject to the individual supplier’s terms and
                    policies.
                  </p>
                  <h3>8. Limitation of Liability</h3>
                  <p>
                    To the extent permitted by law, Escapra shall not be liable
                    for: Indirect, incidental, or consequential damages Losses
                    resulting from failed bookings, delays, or incorrect
                    information Any damages exceeding the total value of the
                    booking made on Escapra You use our services at your own
                    risk.
                  </p>
                  <h3>9. Intellectual Property</h3>
                  <p>
                    All content on Escapra.com—including text, images, logos,
                    and software—is the property of Escapra Trips or its
                    licensors and protected under copyright and trademark laws.
                    You may not use, reproduce, or modify any content without
                    written permission.
                  </p>
                  <h3>10. Privacy</h3>
                  <p>
                    Your privacy is important to us. Please review our Privacy
                    Policy to understand how we collect, use, and protect your
                    personal information.
                  </p>
                  <h3>11. Governing Law and Jurisdiction</h3>
                  <p>
                    These Terms are governed by the laws of the Islamic Republic
                    of Pakistan. Any disputes shall be subject to the exclusive
                    jurisdiction of the courts of Pakistan.
                  </p>
                  <h3>12. Modifications</h3>
                  <p>
                    Escapra may revise these Terms and Conditions at any time.
                    Updates will be posted on our website, and continued use of
                    our services constitutes acceptance of the revised terms.
                  </p>
                </div>
              </div>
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

export default TermsAndConditions;
