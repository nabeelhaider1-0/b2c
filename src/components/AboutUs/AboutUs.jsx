/* eslint-disable react/no-unescaped-entities */
import { useLayoutEffect } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import "./AboutUs.css";
import { GLOBAl } from "../../config/constants";

const AboutUs = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("aboutUs-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  return (
    <>
      <main className="aboutUs-page">
        <section className="aboutUsPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="aboutUsPageMain">
            <svg
              width="127"
              height="164"
              className="aboutBGFlight"
              viewBox="0 0 127 164"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M98.8766 32.4954L123.393 62.9158L116.277 75.2404L87.1592 52.5735M105.363 3.20312C106.82 5.98141 107.55 9.08301 107.486 12.2194C107.423 15.3558 106.567 18.4251 104.998 21.1419L85.0157 55.7523C78.8522 66.4277 70.2089 75.4621 59.8164 82.0916C60.3616 69.7767 63.8639 57.774 70.0273 47.0984L90.0097 12.488C91.5783 9.77136 93.8085 7.49551 96.4929 5.87216C99.1772 4.2488 102.228 3.33066 105.363 3.20312Z"
                stroke="var(--primary-color)"
                strokeWidth="6.40625"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M105.361 3.20312C102.227 3.3306 99.1752 4.24876 96.4909 5.87218C93.8065 7.4956 91.5764 9.77156 90.0078 12.4883L70.0254 47.0987C63.862 57.7743 60.3597 69.777 59.8145 82.0919C70.207 75.4624 78.8504 66.4281 85.0138 55.7526L104.996 21.1422C106.565 18.4255 107.421 15.3561 107.485 12.2197C107.548 9.08333 106.818 5.98173 105.361 3.20345M83.1887 23.4594L44.6336 17.4455L37.5176 29.7702L71.6978 43.6496"
                stroke="var(--primary-color)"
                strokeWidth="6.40625"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M63.2307 79.7819L76.17 91.5335L82.4904 80.5859L74.2616 70.6004M60.1089 77.9795L43.462 72.6498L49.7827 61.7021L62.4238 63.8156M-8.19546 77.7738C-11.7805 78.2279 -15.2513 79.3376 -18.4349 81.0474M-30.617 93.2571C-32.4192 96.3893 -33.6301 99.8262 -34.1895 103.396M-30.9351 120.727C-29.272 123.935 -27.033 126.81 -24.3299 129.208M-9.67049 136.873C-6.11923 137.541 -2.47532 137.551 1.07951 136.902M31.9016 124.404C34.944 122.454 37.6019 119.961 39.7428 117.05M48.9886 104.667C51.3345 101.918 53.1547 98.7615 54.3584 95.3542M17.2537 87.2753C14.7683 84.652 11.8216 82.5081 8.56073 80.9507M24.8118 112.834C25.4588 109.279 25.4464 105.635 24.7753 102.084M15.459 139.511C17.3179 136.412 18.5912 132.997 19.2153 129.438M-6.02245 155.886C-2.63749 154.621 0.485943 152.744 3.19197 150.349M-30.9764 160.301C-27.4235 160.961 -23.7796 160.962 -20.2264 160.304"
                stroke="var(--primary-color)"
                strokeWidth="6.40625"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              width="245"
              height="384"
              className="aboutFlightBottomRight"
              viewBox="0 0 245 384"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.64"
                d="M262.502 242.708L255.471 225.334L268.828 223.03L275.828 235.009M263.16 246.517L262.356 265.242L275.714 262.938L278.27 249.434M238.063 315.325C236.278 318.764 233.876 321.846 230.976 324.416M214.177 332.151C210.358 332.804 206.451 332.75 202.651 331.99M186.418 322.295C183.805 319.433 181.742 316.115 180.33 312.507M178.048 294.916C178.691 291.095 180.031 287.425 182.001 284.088M205.995 257.703C209.085 255.364 212.578 253.613 216.3 252.537M232.185 247.82C235.82 246.478 239.671 245.816 243.546 245.867M237.93 286.197C239.649 289.67 240.715 293.429 241.074 297.287M215.011 269.123C218.828 269.789 222.491 271.152 225.815 273.142M184.703 268.652C188.51 267.93 192.417 267.913 196.23 268.604M160.267 284.202C162.794 281.264 165.84 278.817 169.252 276.981M146.581 307.677C147.233 303.857 148.582 300.19 150.56 296.858"
                stroke="var(--primary-color)"
                strokeWidth="6.86932"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g opacity="0.64">
                <path
                  d="M70.8424 85.3933C57.9538 100.341 51.5319 119.797 52.9881 139.481C54.4442 159.164 63.6597 177.463 78.6076 190.351C85.861 196.606 98.0448 201.727 112.678 205.838C127.228 209.926 143.873 212.93 159.77 215.121C191.537 219.499 220.077 220.6 222.455 220.698C223.119 220.72 223.778 220.596 224.386 220.33C224.998 220.063 225.542 219.662 225.977 219.156C226.413 218.651 226.73 218.054 226.904 217.41C227.077 216.769 227.104 216.098 226.985 215.445C226.537 213.104 221.247 185.038 212.243 154.264C207.737 138.862 202.317 122.84 196.132 109.05C189.912 95.1812 183.055 83.8829 175.801 77.6287C160.853 64.7401 141.397 58.3183 121.714 59.7744C102.03 61.2305 83.7311 70.4454 70.8424 85.3933ZM92.9186 119.853C94.8112 114.12 98.3611 109.076 103.12 105.361C107.879 101.646 113.633 99.4248 119.654 98.9793C125.674 98.534 131.692 99.8834 136.946 102.858C142.199 105.833 146.453 110.299 149.169 115.691C151.885 121.084 152.94 127.16 152.202 133.152C151.464 139.144 148.966 144.783 145.024 149.355C139.737 155.487 132.232 159.267 124.158 159.864C116.084 160.462 108.104 157.827 101.972 152.54C97.3997 148.598 94.0985 143.387 92.487 137.569C90.8757 131.751 91.026 125.586 92.9186 119.853Z"
                  stroke="var(--primary-color)"
                  strokeWidth="5.08104"
                />
                <circle
                  cx="36.9803"
                  cy="36.9803"
                  r="36.9803"
                  transform="matrix(-0.653013 0.757347 0.757347 0.653013 119.989 78.9229)"
                  fill="white"
                />
                <path
                  d="M90.0575 139.841C87.4644 140.282 84.9577 141.344 82.8148 142.914L82.8154 142.915L76.3587 147.687L76.3517 147.693C75.4968 148.317 74.8525 149.188 74.5067 150.188C74.161 151.188 74.1302 152.27 74.4172 153.289L74.4167 153.288C75.0193 155.385 76.8092 156.884 79.0281 157.105C81.849 157.353 85.5975 157.097 90.6472 156.356C95.6866 155.617 101.931 154.411 109.71 152.805C111.132 152.499 112.651 152.164 114.248 151.811L114.93 151.659L115.489 152.077C120.921 156.133 130.223 159.826 137.447 162.254L137.454 162.256C142.804 164.084 148.657 163.423 153.461 160.485C153.715 160.329 153.88 160.059 153.9 159.733C153.9 159.41 153.755 159.152 153.542 159.007L153.528 158.998L153.513 158.988L138.208 148.037L135.641 146.2L138.676 145.332C152.025 141.51 165.569 137.289 174.31 134.507L177.737 133.411C178.425 133.184 179.114 132.863 179.719 132.492L179.721 132.491C180.952 131.741 181.987 130.708 182.742 129.48C183.498 128.253 183.951 126.863 184.067 125.426L184.067 125.424L185.412 109.09C185.439 108.767 185.315 108.504 185.133 108.351L185.111 108.332L185.088 108.311C184.894 108.135 184.612 108.059 184.335 108.123L184.329 108.124L177.522 109.674L177.504 109.679L177.485 109.682C177.366 109.706 177.253 109.757 177.157 109.831C177.06 109.906 176.982 110.002 176.928 110.111L176.924 110.118L176.921 110.126L169.056 125.646L168.71 126.328L167.955 126.459L147.062 130.062L143.041 130.755L145.623 127.595L157.205 113.419C157.404 113.162 157.461 112.828 157.366 112.531C157.278 112.259 157.047 112.042 156.759 111.973L156.745 111.97L156.731 111.966C152.69 110.913 148.472 111.763 145.165 114.321L145.16 114.324C139.134 118.95 128.552 127.427 122.928 133.846L122.572 134.252L122.039 134.344L90.0611 139.841L90.0575 139.841Z"
                  stroke="var(--primary-color)"
                  strokeWidth="3.04863"
                />
              </g>
            </svg>
            <div className="aboutPageHead">
              <div className="getToKnow">
                <h1>Get To Know About Us</h1>
                <div className="borderAboutHead"></div>
                <p>
                  Escapra a complete B2B travel Management Company specialized
                  in providing excellent travel related services and products
                  such as hotels, furnished service apartments, transfers,
                  professionally guided sightseeing tours and packages offered
                  to its customers around the world.
                </p>
                <p>
                  We are incomparable when it comes to customer service and
                  cost-containment. We believe that the innovation is vital to
                  our success; therefore, flexible service options and our
                  online booking engine will keep our business relations on the
                  leading edge.
                </p>
                <p>
                  Our winning situation means that we will secure the best
                  possible value for your business without compromising standard
                  of quality, service or convenience. Escapra committed to
                  placing the interests of our customers at priority. We
                  consider this key element as one of our primary objective to
                  establish relationship with every individual based on
                  transparency, mutual business understanding and deliver our
                  commitment with dedication.
                </p>
              </div>
              <div className="aboutOverview">
                <div className="row aboutOverviewRow">
                  <div className="aboutOverviewLeftCol col-md-7">
                    <h4>Overview</h4>
                    <p>
                      Escapra has taken a step ahead by developing its own
                      Online Booking Engine that caters to the fast growing
                      demand of online bookings market. Our team of
                      professionals range from excellent and proven track
                      records in the Tourism industry. We specialize in Free
                      Independent Travelers (FIT) & (MICE) Meetings, Incentives,
                      Conventions and Exhibitions and have been actively and
                      successfully handling both segments from Middle East and
                      Asia.
                    </p>
                    <p>
                      Our clients include from SUBC, Middle East and GCC. We are
                      also delighted to share that the success and strength in
                      FIT & MICE (Groups) has become the symbol of our company
                      and what we are now renowned for. In return it has made us
                      into one of the premier Company in the Region.
                    </p>
                    <p>
                      The reputation that we have developed has further
                      encouraged us into focusing and creating the awareness of
                      FIT importance amongst our travel partners. With this goal
                      in mind we have gone from strength to strength in
                      negotiating the most competitive rates with Hotels and
                      Suppliers in accordance to the demands of our specific
                      markets. In developing and maintaining a cost-effective
                      travel policy for your company, we will not only make sure
                      that you get to your destination, but our destination
                      management and caretaker team will work with you to ensure
                      that your journey is seamless.
                    </p>
                  </div>
                  <div className="aboutOverviewRightCol col-md-5">
                    <div className="aboutOverviewRightImg">
                      <img
                        src={GLOBAl.aboutOverviewImage}
                        alt="aboutOverviewImage"
                      />
                    </div>
                  </div>
                </div>

                <div className="aboutVision">
                  <h2>
                    Our Vision is to become a dedicated Wholesale Travel Company
                    in next coming two Years by Establishing the Network of our
                    offices in over 5 Countries within Middle East, Europe,
                    Far-east and Sub-Continent Region, in addition to our
                    existing operational and Sales office in Bahrain, Saudi
                    Arabia, Pakistan.
                  </h2>
                </div>
                <div className="aboutVisionCore">
                  <h2>Core Activities of Escapra</h2>

                  <ul className="aboutCore1">
                    <li>Hotel Accommodation</li>
                    <li>Events Management, Promotions</li>
                    <li>Transportation</li>
                    <li>Dynamic Packages</li>
                    <li>Contracting Division (Hotels & Resorts)</li>
                    <li>Contracting Division (Hotels & Resorts)</li>
                    <li>
                      Corporate Services to Travel Agent Partners
                      (MICE-Meetings, Incentive Conference, Exhibition)
                    </li>
                    <li>
                      Online Travel Technology (XML-Online Booking Engine with
                      XML in & XML out options)
                    </li>
                  </ul>
                </div>
                <div className="aboutTdoTeam">
                  <h2>Escapra Team</h2>
                  <p>
                    Our strength is our highly professional and self-driven
                    team. Escapra invests in extensive team-building programs
                    that ultimately fabricate a unified and dynamic workforce.
                    It is imperative that hired personnel are adhering to the
                    following core values of the company:
                  </p>
                  <ul className="aboutCore2">
                    <li>Consistency</li>
                    <li>Transparency</li>
                    <li>Efficiency</li>
                    <li>Teamwork</li>
                    <li>Initiative</li>
                    <li>Integrity</li>
                    <li>Respect</li>
                    <li>Loyalty</li>
                    <li>Professionalism</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="footerPart">
          <Footer />
        </div>
      </main>
    </>
  );
};

export default AboutUs;
