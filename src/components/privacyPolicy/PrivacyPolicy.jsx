/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-irregular-whitespace */
import { useLayoutEffect } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("privacy-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  return (
    <>
      <main className="privacy-page">
        <section className="privacyPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="privacyPagePart">
            <svg
              width="141"
              height="298"
              className="privacyBGLock"
              viewBox="0 0 141 298"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.64"
                d="M10.2729 172.011L-7.18118 172.886L-5.12179 160.416L7.57152 157.919M13.8288 172.599L30.0749 179.039L32.134 166.569L21.0239 160.184M66.7478 215.765C69.2304 218.39 71.209 221.449 72.5848 224.79M74.2551 241.953C73.6611 245.517 72.417 248.941 70.5848 252.055M57.077 263.385C53.7567 264.809 50.2027 265.611 46.5924 265.75M30.4014 262.375C27.2328 260.639 24.4104 258.335 22.0749 255.579M6.18192 226.369C5.06754 222.932 4.59454 219.32 4.78653 215.712M5.49505 200.278C5.42569 196.665 6.02137 193.071 7.25237 189.674M41.0529 206.966C44.6376 206.515 48.2748 206.727 51.7828 207.592M18.9998 221.925C20.7549 218.766 23.0758 215.958 25.8468 213.64M9.3072 248.474C9.83614 244.9 11.0178 241.453 12.7932 238.307M15.5219 274.755C13.7083 271.63 12.4849 268.199 11.9127 264.631M32.0073 293.995C28.8429 292.252 26.0261 289.941 23.6974 287.179"
                stroke="var(--primary-color)"
                strokeWidth="6.40503"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g opacity="0.64" clipPath="url(#clip0_18106_88840)">
                <path
                  d="M115.863 70.4646C96.6008 62.0426 74.099 44.4616 70.3305 28.4692C69.7687 26.4805 67.7008 25.3251 65.7117 25.8871C65.477 25.953 65.2495 26.0421 65.0325 26.1531C50.7331 34.244 22.5472 29.664 3.28606 21.2425C1.45664 20.4426 -0.673884 21.2766 -1.47354 23.1055L-20.2937 66.1496C-36.2129 102.559 -14.1926 138.333 9.49979 157.904C10.0181 158.336 10.6482 158.612 11.3176 158.699C41.773 162.802 82.9874 154.677 98.9067 118.268L117.727 75.2236C118.527 73.3947 117.692 71.264 115.863 70.4643L115.863 70.4646ZM92.2838 115.372C78.1514 147.694 41.1625 155.124 13.3068 151.673C-8.14165 133.567 -27.8044 101.367 -13.672 69.0448L3.72575 29.2539C23.148 36.9751 48.4778 40.7008 64.6131 34.3291C70.8931 50.5015 90.8264 66.5662 109.683 75.5806L92.2845 115.372L92.2838 115.372Z"
                  fill="var(--primary-color)"
                />
                <path
                  d="M31.8525 73.173L28.9572 79.795L25.6458 78.3472C23.8169 77.5475 21.6862 78.3818 20.8865 80.2109L9.30507 106.699C8.50542 108.528 9.3397 110.659 11.1686 111.458L44.2797 125.935C46.1088 126.735 48.2397 125.901 49.0394 124.072L60.6208 97.584C61.4206 95.7549 60.586 93.6241 58.7569 92.8243L55.4455 91.3765L58.3408 84.7546C61.5391 77.4397 58.2023 68.9179 50.8874 65.7196C43.5726 62.5214 35.0508 65.8582 31.8525 73.173ZM43.8636 117.866L17.3753 106.284L26.0617 86.4172L52.5498 97.9986L43.8636 117.866ZM51.7189 81.8592L48.8235 88.4812L35.5794 82.6904L38.4747 76.0685C40.0737 72.4114 44.3342 70.7425 47.992 72.3418C51.649 73.9408 53.3178 78.2022 51.7189 81.8592Z"
                  fill="var(--primary-color)"
                />
              </g>
              <defs>
                <clipPath id="clip0_18106_88840">
                  <rect
                    width="144.472"
                    height="144.472"
                    fill="white"
                    transform="translate(8.63086) rotate(23.6164)"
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
            <div className="privacyPageMain">
              <div className="privacyPageMainBG">
                <h1>Privacy Policy for Escapra Trips Super App Oy</h1>
                <div className="privacyPageMainBGScroller">
                  <p className="privacyTopPara">
                    <span>Escapra Trips Super App Oy</span> ("we," "our," or
                    "us") values your privacy and is committed to protecting
                    your personal information. This Privacy Policy explains how
                    we collect, use, disclose, and safeguard your information
                    when you visit our website www.escapra.com or use our
                    services. By using our services, you agree to the practices
                    described in this Privacy Policy. If you do not agree,
                    please refrain from using our services.
                  </p>
                  <p className="privacyTopPara1">
                    By using our services, you agree to the practices described
                    in this Privacy Policy. If you do not agree, please refrain
                    from using our services
                  </p>

                  <div className="privacyKeyPoints">
                    <h2>1. Information We Collect</h2>
                    <p>
                      We collect various types of information to provide you
                      with personalized and efficient travel services. This
                      includes:
                    </p>
                    <h3>1.1 Personal Information</h3>
                    <div className="p">
                      We collect personal information directly from you when you
                      interact with our website or use our services. Examples
                      include:
                      <ul>
                        <li>
                          <span>Account Information:</span> Name, email address,
                          phone number, and physical address.
                        </li>
                        <li>
                          <span>Booking Details:</span> Information required to
                          make travel bookings, such as passport details,
                          frequent flyer numbers, and travel preferences.
                        </li>
                        <li>
                          <span>Payment Information:</span> Credit or debit card
                          numbers, billing address, and payment method details.
                          We do not store your payment card details; these are
                          securely processed by third-party payment processors.
                        </li>
                        <li>
                          <span>Communication Details:</span> Information you
                          provide when you contact us, such as feedback,
                          inquiries, or complaints.
                        </li>
                      </ul>
                    </div>
                    <h3>1.2 Non-Personal Information</h3>
                    <div className="p">
                      We automatically collect certain information about your
                      interactions with our website and services. This includes:
                      <ul>
                        <li>
                          <span>Device Information:</span> IP address, browser
                          type, operating system, and device identifiers.
                        </li>
                        <li>
                          <span>Website Usage:</span> Data about the pages you
                          visit, time spent on the site, and links clicked.
                        </li>
                        <li>
                          <span>Analytics Data:</span> Information collected
                          through tools like Google Analytics, helping us
                          understand user behavior and improve our services.
                        </li>
                      </ul>
                    </div>
                    <h3>1.3 Special Categories of Data</h3>
                    <div className="p">
                      Some travel-related information may include sensitive or
                      special categories of data, such as:
                      <ul>
                        <li>
                          <span>Health Information:</span> If you request
                          special accommodation, such as wheelchair assistance
                          or medical equipment.
                        </li>
                        <li>
                          <span>Dietary Preferences:</span> For airline or hotel
                          bookings that cater to specific needs (e.g.,
                          vegetarian, halal, or kosher meals).
                        </li>
                      </ul>
                      We collect this data only when necessary to fulfill your
                      travel needs and with your explicit consent.
                    </div>
                    <h3>1.4 Data from Third Parties</h3>
                    <div className="p">
                      In some cases, we may receive information from third-party
                      sources, such as:
                      <ul>
                        <li>
                          <span>Travel Partners:</span> Airlines, hotels, or
                          travel agencies that provide services you book through
                          our platform.
                        </li>
                        <li>
                          <span>Social Media Platforms:</span> When you use
                          social media credentials to log in or interact with
                          us.
                        </li>
                        <li>
                          <span>Public Databases and Affiliates:</span> To
                          verify your identity and prevent fraudulent activity.
                        </li>
                      </ul>
                    </div>
                    <h3>1.5 Aggregated and Anonymized Data</h3>
                    <p>
                      We may aggregate and anonymize data to study trends,
                      improve our services, and develop new offerings. This data
                      cannot be used to identify you.
                    </p>
                    <h2>2. How We Use Your Information</h2>
                    <p>
                      We use the information we collect to deliver, enhance, and
                      personalize our services to meet your travel needs and
                      expectations. Below is a detailed explanation of how we
                      utilize your data:
                    </p>
                    <h3>2.1 To Provide and Manage Services</h3>
                    <div className="p">
                      We use your personal and payment information to book
                      flights, hotels, car rentals, and other travel-related
                      services.
                      <ul>
                        <li>
                          <span>Booking and Reservations:</span> We use your
                          personal and payment information to book flights,
                          hotels, car rentals, and other travel-related
                          services.
                        </li>
                        <li>
                          <span>Travel Assistance:</span> Ensure smooth
                          processing of special requests, such as meal
                          preferences, accessibility needs, and visa
                          requirements.
                        </li>
                        <li>
                          <span>Account Management:</span> To set up, maintain,
                          and secure your user account on www.escapra.com.
                        </li>
                      </ul>
                    </div>
                    <h3>2.2 For Communication</h3>
                    <div className="p">
                      We use your information for various communication
                      purposes:
                      <ul>
                        <li>
                          <span>Transaction Updates:</span> To send booking
                          confirmations, itinerary details, and updates about
                          changes to your reservations.
                        </li>
                        <li>
                          <span>Customer Support:</span> To respond to your
                          inquiries, complaints, or feedback.
                        </li>
                        <li>
                          <span>Notifications:</span> To alert you about
                          important travel updates, such as delays or
                          cancellations.
                        </li>
                      </ul>
                    </div>
                    <h3>2.3 To Enhance User Experience</h3>
                    <div className="p">
                      We use your information to enhance your experience with
                      our services:
                      <ul>
                        <li>
                          <span>Personalization:</span> Tailor content,
                          recommendations, and promotions based on your
                          preferences and past bookings.
                        </li>
                        <li>
                          <span>Website Improvements:</span> Use analytics and
                          user feedback to enhance our website and services for
                          a better browsing experience.
                        </li>
                        <li>
                          <span>User Preferences:</span> Save your preferences
                          (e.g., preferred airlines, payment methods) for faster
                          and more convenient future bookings.
                        </li>
                      </ul>
                    </div>
                    <h3>2.4 For Marketing and Promotions</h3>
                    <div className="p">
                      We may use your information for marketing and promotional
                      purposes:
                      <ul>
                        <li>
                          <span>Targeted Offers:</span> Send you special deals,
                          discounts, and promotions that align with your travel
                          interests (only with your consent).
                        </li>
                        <li>
                          <span>Retargeting Ads:</span> Use cookies and similar
                          technologies to display personalized ads on other
                          websites or platforms.
                        </li>
                        <li>
                          <span>Surveys and Feedback:</span> Contact you to
                          participate in surveys or share feedback about your
                          experience with Escapra.
                        </li>
                      </ul>
                      You can manage your marketing preferences or opt out at
                      any time by contacting us or clicking the “Unsubscribe”
                      link in our emails.
                    </div>
                    <h3>2.5 For Legal and Regulatory Compliance</h3>
                    <div className="p">
                      We may use your information for legal and regulatory
                      compliance purposes:
                      <ul>
                        <li>
                          <span>Fraud Prevention:</span> Detect and prevent
                          fraudulent activities, unauthorized access, or illegal
                          actions.
                        </li>
                        <li>
                          <span>Legal Obligations:</span> Comply with applicable
                          laws, regulations, and legal processes, such as tax
                          reporting or security requirements.
                        </li>
                        <li>
                          <span>Dispute Resolution:</span> Use information to
                          resolve disputes or enforce our terms of service and
                          agreements.
                        </li>
                      </ul>
                    </div>
                    <h3>2.6 For Analytics and Business Development</h3>
                    <div className="p">
                      We may use your information for analytics and business
                      development purposes:
                      <ul>
                        <li>
                          <span>Insights:</span> Analyze user behavior and
                          preferences to make data-driven decisions about new
                          services or partnerships.
                        </li>
                        <li>
                          <span>Market Research:</span> Evaluate trends and
                          patterns to improve our offerings and competitiveness
                          in the travel industry.
                        </li>
                        <li>
                          <span>Service Reliability:</span> Monitor system
                          performance, detect bugs, and improve reliability.
                        </li>
                      </ul>
                    </div>
                    <h3>2.7 Other Uses with Consent</h3>
                    <div className="p">
                      When required, we may request your explicit consent to use
                      your data for purposes not listed here, such as:
                      <ul>
                        <li>Sharing data with new third-party partners.</li>
                        <li>Participating in research studies or surveys.</li>
                      </ul>
                      You have the right to decline consent or withdraw it at
                      any time without affecting the primary services we
                      provide.
                    </div>
                    <h2>3. Sharing Your Information</h2>
                    <p>
                      To deliver our services and ensure a seamless travel
                      experience, we may share your information with trusted
                      third parties. Below is a detailed explanation of when and
                      why your data may be shared:
                    </p>
                    <h3>3.1 Travel Partners</h3>
                    <div className="p">
                      We share your information with travel service providers to
                      fulfill your bookings and reservations. This includes:
                      <ul>
                        <li>
                          <span>Airlines:</span> Sharing passenger details,
                          ticketing information, and preferences for flight
                          bookings.
                        </li>
                        <li>
                          <span>Hotels and Accommodation Providers:</span>{" "}
                          Providing booking details, check-in preferences, and
                          special requests.
                        </li>
                        <li>
                          <span>Car Rentals and Transportation Services:</span>{" "}
                          Sharing driver’s license details, pickup/drop-off
                          locations, and payment information.
                        </li>
                        <li>
                          <span>Tour Operators:</span> Providing travel
                          preferences and itinerary details for tours and
                          excursions.
                        </li>
                      </ul>
                      These partners require your information to deliver the
                      requested services and are contractually obligated to use
                      it responsibly.
                    </div>
                    <h3>3.2 Service Providers</h3>
                    <div className="p">
                      We collaborate with third-party vendors to perform
                      services on our behalf. These include:
                      <ul>
                        <li>
                          <span>Payment Processors:</span> To handle payments
                          securely, including credit/debit card transactions.
                        </li>
                        <li>
                          <span>IT and Cloud Hosting Providers:</span> To host
                          and manage our website, applications, and databases.
                        </li>
                        <li>
                          <span>Marketing and Advertising Platforms:</span> To
                          manage campaigns, send newsletters, and deliver
                          targeted ads.
                        </li>
                        <li>
                          <span>Customer Support Platforms:</span> To manage
                          inquiries, complaints, and feedback.
                        </li>
                      </ul>
                      Each service provider is vetted for compliance with data
                      protection laws and confidentiality agreements.
                    </div>
                    <h3>3.3 Legal Obligations and Security</h3>
                    <div className="p">
                      We may disclose your data to legal authorities or other
                      parties in the following scenarios:
                      <ul>
                        <li>
                          <span>Compliance with Laws:</span> When required by
                          law, regulation, or court orders, such as to comply
                          with tax reporting or immigration rules.
                        </li>
                        <li>
                          <span>Fraud Detection and Prevention:</span> To
                          investigate and prevent fraudulent transactions,
                          security breaches, or illegal activities.
                        </li>
                        <li>
                          <span>Protection of Rights:</span> To protect our
                          legal rights, property, and the safety of our users
                          and the public.
                        </li>
                      </ul>
                    </div>
                    <h3>3.4 Business Transactions</h3>
                    <p>
                      In the event of a corporate transaction, such as a merger,
                      acquisition, or sale of assets, your data may be
                      transferred as part of the business. In such cases, we
                      will notify you and ensure that your information remains
                      protected under this Privacy Policy.
                    </p>
                    <h3>3.5 Aggregated and Anonymized Data</h3>
                    <p>
                      We may share aggregated or anonymized data with partners
                      and third parties for research, analytics, and business
                      development. This data cannot be used to identify you
                      personally.
                    </p>
                    <h3>3.6 Third-Party Consent</h3>
                    <p>
                      We will never share your personal information with third
                      parties for their direct marketing purposes without your
                      explicit consent.
                    </p>
                    <h3>3.7 Cross-Border Data Transfers</h3>
                    <div className="p">
                      As a global online travel agency, your data may be
                      transferred to and stored in countries outside your
                      residence. When transferring data internationally:
                      <ul>
                        <li>
                          <span>Compliance:</span> We ensure compliance with
                          GDPR and other applicable laws.
                        </li>
                        <li>
                          <span>Safeguards:</span> We use safeguards such as
                          Standard Contractual Clauses or rely on legal adequacy
                          decisions where applicable.
                        </li>
                      </ul>
                    </div>
                    <h2>4. Cookies and Tracking Technologies</h2>
                    <p>
                      To enhance your experience on our website www.escapra.com,
                      we use cookies and other tracking technologies. These
                      tools help us understand how you interact with our
                      services, improve functionality, and provide personalized
                      content. Below is a detailed explanation of how we use
                      cookies and your choices regarding them:
                    </p>
                    <h3>4.2 Types of Cookies We Use</h3>
                    <div className="p">
                      <ol>
                        <li>
                          <span>Essential Cookies</span>
                          <ul>
                            <li>
                              <strong>Purpose:</strong> These cookies are
                              necessary for the core functionality of our
                              website.
                            </li>
                            <li>
                              <strong>Examples:</strong> Enabling secure logins,
                              processing bookings, and managing your account
                              settings.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Performance and Analytics Cookies</span>
                          <ul>
                            <li>
                              <strong>Purpose:</strong> To understand how
                              visitors use our website and improve its
                              performance.
                            </li>
                            <li>
                              <strong>Examples:</strong> Tracking page views,
                              time spent on the site, and identifying areas for
                              optimization.
                            </li>
                            <li>
                              <strong>Tools:</strong> We may use third-party
                              analytics platforms like Google Analytics.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Functionality Cookies</span>
                          <ul>
                            <li>
                              <strong>Purpose:</strong> To remember your
                              preferences and provide personalized services.
                            </li>
                            <li>
                              <strong>Examples:</strong> Storing your preferred
                              language, travel preferences, and recent searches.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Advertising and Targeting Cookies</span>
                          <ul>
                            <li>
                              <strong>Purpose:</strong> To deliver relevant
                              advertisements and promotions based on your
                              browsing behavior.
                            </li>
                            <li>
                              <strong>Examples:</strong> Showing travel deals
                              related to your recent searches or bookings.
                            </li>
                            <li>
                              <strong>Tools:</strong> Third-party advertising
                              platforms like Google Ads or Facebook Ads may
                              place these cookies.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Social Media Cookies</span>
                          <ul>
                            <li>
                              <strong>Purpose:</strong> To enable you to share
                              content from our site on social media platforms or
                              interact with embedded social media features.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>4.3 How We Use Cookies and Tracking Technologies</h3>
                    <div className="p">
                      We use cookies and similar technologies to:
                      <ul>
                        <li>
                          Provide a smooth and personalized user experience.
                        </li>
                        <li>
                          Remember your preferences and login details for
                          convenience.
                        </li>
                        <li>
                          Analyze website traffic to identify trends and improve
                          functionality.
                        </li>
                        <li>
                          Display relevant advertisements across platforms and
                          measure the effectiveness of ad campaigns.
                        </li>
                        <li>
                          Prevent fraudulent activities and enhance website
                          security.
                        </li>
                      </ul>
                    </div>
                    <h3>4.4 Third-Party Cookies</h3>
                    <div className="p">
                      Some cookies are placed by third-party providers,
                      including:
                      <ul>
                        <li>
                          <span>Analytics Providers:</span> Tools like Google
                          Analytics help us analyze user behavior and website
                          performance.
                        </li>
                        <li>
                          <span>Advertising Networks:</span> Platforms like
                          Google Ads and Facebook Ads display personalized ads.
                        </li>
                        <li>
                          <span>Social Media Platforms:</span> Buttons or
                          plugins from platforms like Facebook, Instagram, or
                          Twitter may place cookies to track your interaction
                          with their services.
                        </li>
                      </ul>
                      These third parties have their own privacy policies, which
                      we encourage you to review.
                    </div>
                    <h3>4.5 Your Cookie Choices</h3>
                    <div className="p">
                      You have the right to control how cookies are used on your
                      device. Here’s how you can manage them:
                      <ol>
                        <li>
                          <span>Browser Settings:</span> Most web browsers allow
                          you to control or disable cookies through their
                          settings. Refer to your browser’s help section for
                          instructions.
                        </li>
                        <li>
                          <span>Opt-Out Tools:</span>
                          <ul>
                            <li>
                              <strong>Google Analytics:</strong> Google
                              Analytics Opt-Out Browser Add-on.
                            </li>
                            <li>
                              <strong>Targeted Advertising:</strong> Use tools
                              like YourAdChoices or Network Advertising
                              Initiative.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Cookie Banner:</span> On your first visit to our
                          website, you will see a cookie banner allowing you to
                          accept, decline, or customize cookie preferences.
                        </li>
                      </ol>
                      Please note that disabling certain cookies may affect the
                      functionality of our website or limit some services.
                    </div>
                    <h3>4.6 Other Tracking Technologies</h3>
                    <div className="p">
                      In addition to cookies, we use the following technologies:
                      <ul>
                        <li>
                          <span>Web Beacons:</span> Tiny graphics in emails or
                          webpages that monitor engagement, such as whether you
                          open emails.
                        </li>
                        <li>
                          <span>Pixel Tags:</span> Code snippets that track user
                          behavior and ad performance.
                        </li>
                        <li>
                          <span>Device Fingerprinting:</span> Identifying
                          devices through unique configurations for fraud
                          prevention and analytics.
                        </li>
                      </ul>
                    </div>
                    <h3>4.7 Updates to This Section</h3>
                    <p>
                      We may update our use of cookies and tracking technologies
                      to adapt to changes in technology or regulations. Updates
                      will be reflected in this Privacy Policy.
                    </p>
                    <h2>5. International Data Transfers</h2>
                    <p>
                      As a global travel service provider, Escapra Trips Super
                      App Oy operates in multiple countries, which means your
                      data may be transferred, processed, and stored in
                      locations outside your country of residence. Below, we
                      explain how we handle such transfers to ensure your
                      information remains secure and compliant with privacy
                      regulations.
                    </p>
                    <h3>5.1 Why Your Data May Be Transferred</h3>
                    <div className="p">
                      We may need to transfer your data internationally for the
                      following reasons:
                      <ul>
                        <li>
                          To process and confirm bookings: with global travel
                          providers, such as airlines, hotels, or car rental
                          companies.
                        </li>
                        <li>
                          To store and manage data on servers located in other
                          countries, ensuring reliability and scalability.
                        </li>
                        <li>
                          To provide customer support from regional teams or
                          service providers located in various locations
                          worldwide.
                        </li>
                        <li>
                          To comply with legal obligations in jurisdictions
                          where we operate or facilitate your travel.
                        </li>
                      </ul>
                    </div>
                    <h3>5.2 Safeguards for International Data Transfers</h3>
                    <div className="p">
                      When transferring your data to countries outside your
                      residence, we implement strict safeguards to ensure its
                      protection, especially when the destination country has
                      different or less stringent privacy laws.
                      <ol>
                        <li>
                          <span>
                            Transfers to Countries with Adequacy Decisions:
                          </span>
                          <ul>
                            <li>
                              We transfer data to countries approved by the
                              European Commission as providing an adequate level
                              of data protection under GDPR, such as the United
                              Kingdom, Canada, or Switzerland.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Standard Contractual Clauses (SCCs):</span>
                          <ul>
                            <li>
                              For transfers to countries without adequacy
                              decisions (e.g., the United States or India), we
                              rely on legally binding contracts using the
                              European Commission's Standard Contractual
                              Clauses. These contracts obligate recipients to
                              protect your data in line with EU privacy
                              standards.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Binding Corporate Rules (BCRs):</span>
                          <ul>
                            <li>
                              When working with multinational companies, we
                              ensure they have Binding Corporate Rules in place
                              to protect your data during international
                              transfers.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Additional Safeguards:</span>
                          <ul>
                            <li>
                              <strong>Encryption:</strong> We encrypt data
                              during transit and storage to prevent unauthorized
                              access.
                            </li>
                            <li>
                              <strong>Access Controls:</strong> We restrict
                              access to your data to authorized personnel and
                              service providers only.
                            </li>
                            <li>
                              <strong>Privacy Assessments:</strong> We conduct
                              risk assessments for all international data
                              transfers to ensure compliance with applicable
                              laws.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      5.3 Cross-Border Data Transfers for Specific Services
                    </h3>
                    <div className="p">
                      Some of the third-party service providers and travel
                      partners we work with may process your data in other
                      countries, including:
                      <ul>
                        <li>
                          <span>Payment Processors:</span> International payment
                          gateways for secure processing of your transactions.
                        </li>
                        <li>
                          <span>Travel Providers:</span> Airlines, hotels, and
                          tour operators located in or operating from countries
                          worldwide.
                        </li>
                        <li>
                          <span>Cloud Hosting Providers:</span> Global cloud
                          services for storing and managing your information.
                        </li>
                      </ul>
                      We require all third-party partners to adhere to strict
                      data protection obligations, regardless of where they
                      operate.
                    </div>
                    <h3>5.4 Your Rights in Cross-Border Transfers</h3>
                    <div className="p">
                      If your personal data is transferred internationally, you
                      retain the following rights:
                      <ul>
                        <li>
                          <span>Right to Information:</span> You can request
                          details about the countries where your data has been
                          transferred and the safeguards in place.
                        </li>
                        <li>
                          <span>Right to Object:</span> You may object to
                          international transfers in certain circumstances,
                          depending on your local data protection laws.
                        </li>
                        <li>
                          <span>Right to Data Protection:</span> We are
                          committed to ensuring that your rights are upheld,
                          regardless of where your data is processed.
                        </li>
                      </ul>
                    </div>
                    <h3>5.5 Compliance with Privacy Regulations</h3>
                    <div className="p">
                      We comply with all applicable international data
                      protection laws, including:
                      <ul>
                        <li>
                          <span>
                            General Data Protection Regulation (GDPR):
                          </span>{" "}
                          For users in the European Economic Area (EEA).
                        </li>
                        <li>
                          <span>California Consumer Privacy Act (CCPA):</span>{" "}
                          For users in California, United States.
                        </li>
                        <li>
                          <span>Other Jurisdictions:</span> Adhering to local
                          data transfer requirements in countries where we
                          operate.
                        </li>
                      </ul>
                    </div>
                    <h3>5.6 Updates to Cross-Border Data Practices</h3>
                    <p>
                      As we expand our services or respond to new regulatory
                      requirements, we may update our international data
                      transfer practices. Any updates will be reflected in this
                      Privacy Policy, and you will be notified of significant
                      changes.
                    </p>
                    <h2>6. Your Privacy Rights</h2>
                    <p>
                      We value your control over your personal information and
                      are committed to upholding your privacy rights under
                      applicable laws. Below is a detailed explanation of the
                      rights you have regarding your personal data and how you
                      can exercise them.
                    </p>
                    <h3>6.1 Right to Access</h3>
                    <div className="p">
                      You have the right to request access to the personal
                      information we hold about you. This includes:
                      <ul>
                        <li>The categories of data we collect.</li>
                        <li>The purposes for which we use your data.</li>
                        <li>The third parties with whom we share your data.</li>
                        <li>Copies of your personal data in our possession.</li>
                      </ul>
                    </div>
                    <h3>6.2 Right to Rectification</h3>
                    <div className="p">
                      You can request that we correct inaccurate or incomplete
                      information in our records. For example:
                      <ul>
                        <li>Updating your contact details.</li>
                        <li>
                          Correcting spelling errors in your name or other
                          information.
                        </li>
                      </ul>
                      You can edit certain details directly through your account
                      on www.escapra.com or by contacting us.
                    </div>
                    <h3>6.3 Right to Erasure (Right to Be Forgotten)</h3>
                    <div className="p">
                      You can request that we delete your personal data in
                      certain situations, such as:
                      <ul>
                        <li>
                          If the information is no longer necessary for the
                          purposes for which it was collected.
                        </li>
                        <li>
                          If you withdraw your consent and no other legal basis
                          for processing exists.
                        </li>
                        <li>
                          If you object to processing, and we have no overriding
                          legitimate grounds.
                        </li>
                        <li>If your data has been unlawfully processed.</li>
                      </ul>
                      Please note that we may retain certain information if
                      required by law, for legitimate business interests (e.g.,
                      fraud prevention), or to comply with contractual
                      obligations.
                    </div>
                    <h3>6.4 Right to Restrict Processing</h3>
                    <div className="p">
                      You can request that we limit how your data is processed
                      in the following situations:
                      <ul>
                        <li>
                          While verifying the accuracy of your data after you
                          contest its correctness.
                        </li>
                        <li>
                          If the processing is unlawful, and you prefer
                          restriction over erasure.
                        </li>
                        <li>
                          If you need the data to establish or defend a legal
                          claim, even if we no longer need it.
                        </li>
                        <li>
                          While we assess your objection to processing based on
                          legitimate interests.
                        </li>
                      </ul>
                    </div>
                    <h3>6.5 Right to Data Portability</h3>
                    <div className="p">
                      You can request a copy of your data in a structured,
                      commonly used, and machine-readable format, allowing you
                      to transfer it to another service provider.
                      <ul>
                        <li>
                          This applies to data you provided to us and that we
                          process based on your consent or a contract.
                        </li>
                      </ul>
                    </div>
                    <h3>6.6 Right to Object</h3>
                    <div className="p">
                      You have the right to object to certain types of data
                      processing, such as:
                      <ul>
                        <li>
                          <span>Direct Marketing:</span> You can opt out of
                          receiving promotional emails, advertisements, or
                          targeted offers at any time.
                        </li>
                        <li>
                          <span>Legitimate Interests:</span> If we process your
                          data based on our legitimate interests, you can object
                          if you believe your privacy outweighs our interest.
                        </li>
                      </ul>
                      We will honor your request unless we have compelling
                      legitimate grounds or are required to process your data by
                      law.
                    </div>
                    <h3>6.7 Right to Withdraw Consent</h3>
                    <div className="p">
                      If you have given consent for specific data processing
                      activities, you can withdraw it at any time. This
                      includes:
                      <ul>
                        <li>Marketing communications.</li>
                        <li>
                          Collection of sensitive information for travel
                          arrangements.
                        </li>
                      </ul>
                      Withdrawal of consent does not affect the legality of
                      processing based on consent before its withdrawal.
                    </div>
                    <h3>6.8 Right to Lodge a Complaint</h3>
                    <div className="p">
                      If you believe we have violated your privacy rights or
                      data protection laws, you can lodge a complaint with:
                      <ul>
                        <li>
                          <span>Our Privacy Officer:</span> [Insert contact
                          information].
                        </li>
                        <li>
                          <span>Supervisory Authorities:</span> For users in the
                          European Economic Area (EEA), this includes contacting
                          your national data protection authority.
                        </li>
                      </ul>
                      We encourage you to contact us first to resolve any
                      concerns.
                    </div>
                    <h3>6.9 Managing Your Privacy Rights</h3>
                    <div className="p">
                      You can exercise your rights by:
                      <ul>
                        <li>
                          Logging into your account on www.escapra.com to
                          access, update, or delete certain information.
                        </li>
                        <li>
                          Contacting our Privacy Team directly via [Insert
                          contact details].
                        </li>
                        <li>
                          Using the “unsubscribe” or preference settings links
                          in marketing emails for communication preferences.
                        </li>
                      </ul>
                      We will respond to your requests within the timeframe
                      required by applicable laws (e.g., 30 days under GDPR) and
                      may request additional information to verify your
                      identity.
                    </div>
                    <h3>6.10 Exceptions to Privacy Rights</h3>
                    <div className="p">
                      Certain privacy rights may not apply in specific
                      situations, such as:
                      <ul>
                        <li>
                          If the information is necessary for legal compliance
                          (e.g., tax or regulatory obligations).
                        </li>
                        <li>
                          For ongoing contractual obligations, such as active
                          travel bookings.
                        </li>
                        <li>
                          When overriding public interest requires processing
                          (e.g., security or fraud prevention).
                        </li>
                      </ul>
                    </div>
                    <h2>7. Data Security</h2>
                    <p>
                      At <strong>Escapra Trips Super App Oy,</strong>{" "}
                      safeguarding your personal information is our top
                      priority. We employ robust security measures to protect
                      your data from unauthorized access, misuse, disclosure,
                      alteration, or destruction. Below is an explanation of our
                      security practices and how we ensure the confidentiality,
                      integrity, and availability of your data.
                    </p>
                    <h3>7.1 Security Measures We Implement</h3>
                    <div className="p">
                      <ol>
                        <li>
                          <span>Encryption:</span>
                          <ul>
                            <li>
                              <strong>Data in Transit:</strong> We use Secure
                              Sockets Layer (SSL) and Transport Layer Security
                              (TLS) protocols to encrypt your data when
                              transmitted between your device and our servers.
                            </li>
                            <li>
                              <strong>Data at Rest:</strong> Sensitive data,
                              such as payment information, is encrypted while
                              stored on our systems.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Access Controls:</span>
                          <ul>
                            <li>
                              <strong>Role-Based Access:</strong> Only
                              authorized employees and service providers with a
                              legitimate need can access your data.
                            </li>
                            <li>
                              <strong>
                                Multi-Factor Authentication (MFA):
                              </strong>{" "}
                              We use MFA to verify user and employee access to
                              sensitive systems.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Regular Monitoring:</span>
                          <ul>
                            <li>
                              We monitor our systems continuously for suspicious
                              activities, unauthorized access, or
                              vulnerabilities.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Firewalls and Intrusion Detection:</span>
                          <ul>
                            <li>
                              We use advanced firewalls and intrusion detection
                              systems to prevent unauthorized access to our
                              networks.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Data Anonymization:</span>
                          <ul>
                            <li>
                              When possible, we anonymize or pseudonymize your
                              data to minimize risks in the unlikely event of a
                              breach.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Data Backup and Recovery:</span>
                          <ul>
                            <li>
                              Regular backups ensure that your data is not lost
                              and can be recovered promptly in the event of a
                              system failure or cyberattack.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Vendor Security Assessments:</span>
                          <ul>
                            <li>
                              We evaluate the security practices of third-party
                              vendors before sharing your data, ensuring they
                              adhere to industry standards and legal
                              requirements.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>7.2 Employee Training</h3>
                    <div className="p">
                      We train our employees regularly on data security best
                      practices, including:
                      <ul>
                        <li>Recognizing phishing attacks.</li>
                        <li>Securely handling sensitive data.</li>
                        <li>
                          Compliance with global privacy regulations like GDPR
                          and CCPA.
                        </li>
                      </ul>
                    </div>
                    <h3>7.3 Protecting Your Account</h3>
                    <div className="p">
                      While we take every measure to protect your data, you also
                      play a vital role in securing your account:
                      <ul>
                        <li>
                          <strong>Create a Strong Password:</strong> Use a
                          unique, complex password and avoid reusing passwords
                          from other accounts.
                        </li>
                        <li>
                          <strong>
                            Enable Two-Factor Authentication (2FA):
                          </strong>{" "}
                          Where available, activate 2FA for an additional layer
                          of security.
                        </li>
                        <li>
                          <strong>Be Cautious with Phishing Attempts:</strong>{" "}
                          Avoid clicking on suspicious links or sharing personal
                          information via email or phone.
                        </li>
                      </ul>
                      If you suspect unauthorized access to your account,
                      contact us immediately at{" "}
                      <strong>[Insert Contact Information].</strong>
                    </div>
                    <h3>7.4 Data Breach Notification</h3>
                    <div className="p">
                      Despite our best efforts, no system is completely immune
                      to breaches. In the unlikely event of a data breach:
                      <ol>
                        <li>
                          <span>Assessment:</span> We will assess the scope and
                          impact of the breach.
                        </li>
                        <li>
                          <span>Containment:</span> Steps will be taken
                          immediately to contain and mitigate further risks.
                        </li>
                        <li>
                          <span>Notification:</span>
                          <ul>
                            <li>
                              We will notify affected users promptly, as
                              required by applicable laws (e.g., within 72 hours
                              under GDPR).
                            </li>
                            <li>
                              We will inform relevant authorities and provide
                              details about the breach and mitigation measures.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>7.5 Security of Payments</h3>
                    <p>
                      For online payments, we use third-party payment processors
                      that comply with the{" "}
                      <strong>
                        Payment Card Industry Data Security Standards (PCI DSS).
                      </strong>{" "}
                      This ensures that your credit card details are processed
                      securely and not stored on our servers.
                    </p>
                    <h3>7.6 Third-Party Security</h3>
                    <div className="p">
                      We work with reputable third-party service providers to
                      deliver certain functionalities, such as hosting,
                      analytics, and marketing. Before engaging with these
                      providers, we ensure:
                      <ul>
                        <li>
                          Their security practices meet or exceed industry
                          standards.
                        </li>
                        <li>
                          They sign binding agreements to protect your data and
                          maintain its confidentiality.
                        </li>
                      </ul>
                    </div>
                    <h3>7.7 Compliance with Industry Standards</h3>
                    <div className="p">
                      We adhere to industry best practices and international
                      security frameworks, including:
                      <ul>
                        <li>
                          <strong>ISO 27001:</strong> Information security
                          management.
                        </li>
                        <li>
                          <strong>GDPR and CCPA:</strong> Compliance with data
                          protection and privacy laws.
                        </li>
                        <li>
                          <strong>NIST Cybersecurity Framework:</strong>{" "}
                          Standards for identifying, protecting, and responding
                          to security risks.
                        </li>
                      </ul>
                    </div>
                    <h3>7.8 Continuous Improvement</h3>
                    <div className="p">
                      To stay ahead of emerging threats, we:
                      <ul>
                        <li>
                          Conduct regular vulnerability assessments and
                          penetration testing.
                        </li>
                        <li>
                          Update our security protocols to address new risks and
                          comply with evolving regulations.
                        </li>
                        <li>
                          Collaborate with cybersecurity experts and use the
                          latest tools to strengthen our systems.
                        </li>
                      </ul>
                    </div>
                    <h3>7.9 User Awareness and Education</h3>
                    <div className="p">
                      We aim to educate our users about safe online practices,
                      such as:
                      <ul>
                        <li>
                          Avoiding public Wi-Fi when entering sensitive
                          information.
                        </li>
                        <li>
                          Recognizing and reporting phishing attempts or
                          suspicious activity.
                        </li>
                      </ul>
                      For more tips, visit our{" "}
                      <strong>Security Help Center.</strong>
                    </div>
                    <h2>8. Retention of Personal Data</h2>
                    <p>
                      At <strong>Escapra Trips Super App Oy,</strong> we are
                      committed to retaining your personal data only for as long
                      as necessary to fulfill the purposes outlined in this
                      Privacy Policy, as well as for any legal, regulatory, or
                      business requirements. We aim to balance our operational
                      needs with your privacy rights by adhering to best
                      practices regarding data retention and deletion. Below is
                      a detailed explanation of how long we retain your data and
                      the criteria we use to determine retention periods.
                    </p>
                    <h3>8.1 Retention Periods for Personal Data</h3>
                    <div className="p">
                      We retain your personal data for different periods
                      depending on the type of information and its purpose. The
                      following outlines our data retention practices:
                      <ol>
                        <li>
                          <span>Account and Profile Information:</span>
                          <ul>
                            <li>
                              We retain your account details, including your
                              profile information (e.g., name, email, contact
                              details), for as long as your account is active or
                              as needed to provide our services.
                            </li>
                            <li>
                              If you decide to delete your account, we will
                              retain this data for a reasonable period to ensure
                              compliance with legal obligations or contractual
                              terms.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Booking and Transaction Data:</span>
                          <ul>
                            <li>
                              We retain booking-related information (e.g.,
                              travel itineraries, payment details, booking
                              confirmations) for a period of{" "}
                              <strong>7 years.</strong> This is to comply with
                              tax, accounting, and financial regulations that
                              require us to retain transaction records.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Customer Support Records:</span>
                          <ul>
                            <li>
                              Data related to your interactions with our
                              customer support team (e.g., support tickets,
                              emails, chat logs) will be kept for as long as
                              necessary to resolve issues, provide ongoing
                              support, and for any potential dispute resolution.
                              We generally retain this data for up to{" "}
                              <strong>3 years </strong>
                              after the last interaction.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Marketing Data:</span>
                          <ul>
                            <li>
                              If you have subscribed to marketing
                              communications, we will retain your contact
                              information for as long as you continue to receive
                              such communications. You can opt-out at any time
                              by clicking the "unsubscribe" link in any
                              marketing email or contacting us directly. If you
                              unsubscribe, we will remove you from our marketing
                              lists but may retain limited data for{" "}
                              <strong>2 years </strong>to ensure we respect your
                              preferences.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Data Related to Legal Obligations:</span>
                          <ul>
                            <li>
                              In some cases, we are required to retain personal
                              data longer than usual to comply with legal
                              obligations, such as anti-money laundering (AML)
                              regulations, tax laws, or disputes. In such cases,
                              your data will be stored for the necessary period
                              in accordance with the law (usually{" "}
                              <strong>7-10 years</strong>).
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>8.2 Criteria for Determining Retention Periods</h3>
                    <div className="p">
                      We use the following criteria to determine how long we
                      retain your personal data:
                      <ol>
                        <li>
                          <span>Legal Requirements:</span>
                          <ul>
                            <li>
                              We comply with all applicable legal, regulatory,
                              and contractual obligations that dictate how long
                              certain types of data must be retained. For
                              instance, financial and tax records may need to be
                              stored for several years as required by law.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Business Needs:</span>
                          <ul>
                            <li>
                              Data is retained for as long as it is necessary to
                              support the services we provide. For example, your
                              travel details may be kept until your trip is
                              completed, and any necessary post-trip support is
                              provided.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Data Minimization Principle:</span>
                          <ul>
                            <li>
                              We aim to retain only the minimum amount of
                              personal data required for operational purposes.
                              Once data is no longer needed, it will be deleted
                              or anonymized.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Dispute Resolution or Enforcement:</span>
                          <ul>
                            <li>
                              If there is a dispute or legal action involving
                              you, we may retain your personal data for as long
                              as needed to resolve the issue.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>8.3 Data Deletion and Anonymization</h3>
                    <div className="p">
                      Once your personal data is no longer necessary for the
                      purposes for which it was collected, we will take the
                      following actions:
                      <ol>
                        <li>
                          <span>Deletion:</span>
                          <ul>
                            <li>
                              We will securely delete your data, ensuring that
                              it cannot be reconstructed or retrieved. For
                              example, if you delete your account, we will
                              permanently erase your personal data from our
                              systems.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Anonymization:</span>
                          <ul>
                            <li>
                              In some cases, instead of deleting data, we may
                              anonymize it so that it can no longer be linked to
                              you. This allows us to retain useful data for
                              analytical purposes (e.g., travel trends) while
                              ensuring your privacy.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      8.4 How to Request Deletion or Modification of Your Data
                    </h3>
                    <div className="p">
                      If you would like to request the deletion of your data or
                      modify your data retention preferences, you can:
                      <ul>
                        <li>
                          <span>Contact our Data Protection Team:</span> You can
                          submit a request through our Data Protection Request
                          Form or reach us directly at [Insert Contact
                          Information].
                        </li>
                        <li>
                          <span>Account Settings:</span> You can manage or
                          delete some of your personal information directly
                          through your account settings on www.escapra.com.
                        </li>
                      </ul>
                    </div>
                    <h3>8.5 Retention of Anonymized Data</h3>
                    <p>
                      In some cases, we may retain anonymized data for research,
                      analysis, or business intelligence purposes. This data
                      will not be linked to you or any identifiable individual,
                      ensuring your privacy is maintained.
                    </p>
                    <h3>8.6 Periodic Review of Retention Practices</h3>
                    <p>
                      We periodically review our data retention policies to
                      ensure they are aligned with best practices, legal
                      requirements, and user needs. We will update this Privacy
                      Policy accordingly to reflect any changes in our retention
                      practices or any new legal obligations.
                    </p>
                    <p>
                      Here’s an expanded version of{" "}
                      <strong>Point 9: Children's Privacy:</strong>{" "}
                    </p>
                    <h2>9. Children's Privacy</h2>
                    <p>
                      At <strong>Escapra Trips Super App Oy,</strong> we are
                      committed to protecting the privacy and safety of children
                      using our services. We understand that children may use
                      the internet for various purposes, including booking
                      travel experiences, and we take extra precautions when it
                      comes to handling their personal information. Below, we
                      explain how we handle data related to children, in
                      compliance with applicable data protection laws such as
                      the{" "}
                      <strong>
                        Children's Online Privacy Protection Act (COPPA)
                      </strong>{" "}
                      in the United States and the{" "}
                      <strong>General Data Protection Regulation (GDPR)</strong>{" "}
                      in the European Union.
                    </p>
                    <h3>9.1 Age Restrictions</h3>
                    <p>
                      Our services are not intended for children under the age
                      of <strong>16.</strong> We do not knowingly collect, use,
                      or share personal data from individuals under the age of
                      16 unless consent has been provided by a parent or
                      guardian. If you are a parent or guardian and you believe
                      that we have collected personal information from your
                      child without your consent, please contact us immediately
                      so that we can take the necessary steps to remove such
                      data and prevent further collection.
                    </p>
                    <h3>9.2 Parental Consent for Children Under 16</h3>
                    <div className="p">
                      If we do need to collect personal information from
                      children under the age of 16, we will:
                      <ol>
                        <li>
                          <span>Obtain Verifiable Parental Consent:</span>{" "}
                          Before collecting any personal data from a child, we
                          will seek consent from a parent or legal guardian.
                          This may involve sending a consent request to the
                          parent or guardian’s email address, which must be
                          verified before proceeding with the collection of
                          data.
                        </li>
                        <li>
                          <span>Provide Information to Parents:</span> We will
                          provide parents with clear information about what data
                          we intend to collect, how it will be used, and whether
                          it will be shared with third parties.
                        </li>
                        <li>
                          <span>Allow Parents to Review or Delete Data:</span>{" "}
                          Parents have the right to review, modify, or request
                          the deletion of their child’s personal data.
                        </li>
                      </ol>
                    </div>
                    <h3>9.3 Types of Data Collected from Children</h3>
                    <div className="p">
                      If we collect information from children (with parental
                      consent), the data collected may include:
                      <ul>
                        <li>
                          <strong>Name and contact information:</strong> To
                          create a booking or manage a user account.
                        </li>
                        <li>
                          <strong>Travel preferences:</strong> Such as
                          destinations, accommodations, and activities.
                        </li>
                        <li>
                          <strong>Payment details:</strong> Only if a parent or
                          guardian is directly involved in the payment process.
                        </li>
                      </ul>
                      We will only collect the minimum amount of personal data
                      necessary for the provision of our services and will not
                      use this information for marketing purposes aimed at
                      children.
                    </div>
                    <h3>9.4 Use of Children’s Data</h3>
                    <div className="p">
                      We will only use personal data collected from children for
                      the following purposes:
                      <ul>
                        <li>
                          To provide and manage the travel services requested by
                          the child and their parent/guardian.
                        </li>
                        <li>
                          To communicate with the parent or guardian about
                          bookings, changes, or cancellations.
                        </li>
                        <li>
                          To comply with legal and regulatory requirements
                          (e.g., travel safety, fraud prevention).
                        </li>
                        <li>
                          For customer service and support related to the
                          child’s travel activities.
                        </li>
                      </ul>
                      We will not use personal information from children for
                      marketing or promotional purposes without the express
                      consent of a parent or guardian.
                    </div>
                    <h3>9.5 Data Sharing and Disclosure</h3>
                    <div className="p">
                      We do not share personal data collected from children with
                      third parties for any purpose other than to provide the
                      requested services, unless we have obtained explicit
                      consent from a parent or guardian. In some cases, we may
                      need to share data with:
                      <ul>
                        <li>
                          <strong>Travel providers:</strong> To fulfill travel
                          bookings (e.g., airlines, hotels).
                        </li>
                        <li>
                          <strong>Payment processors:</strong> For handling
                          transactions.
                        </li>
                      </ul>
                      Any third-party providers we work with are required to
                      follow strict data protection practices and are not
                      permitted to use the child’s data for their own marketing
                      or unrelated purposes.
                    </div>
                    <h3>9.6 Deletion of Children’s Data</h3>
                    <p>
                      Parents have the right to request that we delete their
                      child’s personal data at any time. If you wish to have
                      your child’s information removed from our system, please
                      contact us at{" "}
                      <strong>[Insert Contact Information].</strong> Once we
                      receive a valid request from the parent or guardian, we
                      will take appropriate action to delete the child’s data
                      from our records in accordance with applicable laws.
                    </p>
                    <h3>9.7 Communication with Children</h3>
                    <p>
                      If we collect personal data from children, we will
                      communicate with them in a manner that is appropriate for
                      their age and understanding, ensuring transparency in how
                      their data is used and their privacy is protected. We
                      encourage parents to be actively involved in their
                      children's online activities and monitor their use of our
                      website and services.
                    </p>
                    <h3>9.8 Third-Party Links and Advertising</h3>
                    <p>
                      Our website and services may contain links to third-party
                      websites or services that are not directed to children.
                      These third-party sites may collect data subject to their
                      own privacy policies, which may differ from ours. We
                      encourage parents to review these privacy policies and
                      ensure they are aware of how third-party services handle
                      personal data.
                    </p>
                    <h3>9.9 Updates to This Policy</h3>
                    <p>
                      We may revise our children's privacy practices from time
                      to time to reflect changes in our services, legal
                      requirements, or privacy practices. Any updates will be
                      posted on this page, and significant changes will be
                      communicated to parents and guardians.
                    </p>
                    <h2>10. International Data Transfers</h2>
                    <p>
                      As a global business,{" "}
                      <strong>Escapra Trips Super App Oy</strong> operates
                      worldwide, and your personal data may be transferred,
                      stored, and processed in countries other than the country
                      in which you are located. These transfers are necessary to
                      deliver our services to you and ensure that we can provide
                      a seamless and consistent experience across borders. This
                      section explains how we handle the international transfer
                      of your personal data and the safeguards in place to
                      ensure your privacy is protected.
                    </p>
                    <h3>10.1 Global Operations and Data Transfers</h3>
                    <p>
                      We may transfer your personal data to our servers,
                      affiliates, partners, or service providers located outside
                      of your country, including in countries that may have
                      different data protection laws from those of your home
                      country. For example, if you are based in the European
                      Union (EU), your personal data may be transferred to
                      countries outside the EU, such as the United States, for
                      processing or storage.
                    </p>
                    <p>
                      These transfers are an integral part of how we provide our
                      global services, including travel bookings, customer
                      support, and marketing communications.
                    </p>
                    <h3>10.2 Legal Frameworks for Data Transfers</h3>
                    <div className="p">
                      We ensure that any international data transfers comply
                      with applicable data protection laws and regulations. The
                      following legal mechanisms are used to safeguard your data
                      when it is transferred internationally:
                      <ol>
                        <li>
                          <span>Standard Contractual Clauses (SCCs):</span>
                          <ul>
                            <li>
                              To ensure a high level of protection for your
                              personal data, we use{" "}
                              <strong>
                                Standard Contractual Clauses (SCCs)
                              </strong>
                              , which are approved by the European Commission as
                              a valid legal framework for data transfers between
                              the EU and third countries. SCCs provide a set of
                              safeguards that bind all parties to respect
                              privacy rights and protect the confidentiality and
                              security of the data.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Adequacy Decisions:</span>
                          <ul>
                            <li>
                              For certain countries, such as those that have
                              received an adequacy decision from the European
                              Commission, personal data can be transferred
                              freely without the need for additional safeguards.
                              These countries are recognized as having a level
                              of data protection that is comparable to that of
                              the EU.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>
                            Data Protection Impact Assessments (DPIAs):
                          </span>
                          <ul>
                            <li>
                              We may also perform Data Protection Impact
                              Assessments (DPIAs) for certain high-risk
                              international transfers to evaluate and mitigate
                              any risks to your privacy rights.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Binding Corporate Rules (BCRs):</span>
                          <ul>
                            <li>
                              If applicable, we may use{" "}
                              <strong>Binding Corporate Rules (BCRs)</strong>{" "}
                              for transfers of personal data within our
                              corporate group. These rules ensure that all our
                              subsidiaries and affiliates adhere to the same
                              stringent data protection standards.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      10.3 Third-Party Service Providers and Data Transfers
                    </h3>
                    <div className="p">
                      In addition to our internal operations, we rely on
                      third-party service providers located in different parts
                      of the world to process your personal data. These
                      providers may include:
                      <ul>
                        <li>
                          <strong>Cloud storage providers:</strong> For data
                          storage and backup.
                        </li>
                        <li>
                          <strong>Payment processors:</strong> To handle
                          financial transactions securely.
                        </li>
                        <li>
                          <strong>Marketing and analytics providers:</strong> To
                          manage our advertising campaigns and website traffic.
                        </li>
                        <li>
                          <strong>Customer support teams:</strong> For assisting
                          you with inquiries and issues.
                        </li>
                      </ul>
                      We ensure that all third-party service providers adhere to
                      data protection regulations and enter into appropriate
                      contractual agreements with us to protect your data when
                      it is transferred across borders.
                    </div>
                    <h3>10.4 Safeguards for International Data Transfers</h3>
                    <div className="p">
                      To further protect your data during international
                      transfers, we implement several safeguards, including:
                      <ol>
                        <li>
                          <span>Encryption:</span>
                          <ul>
                            <li>
                              All personal data transferred internationally is
                              encrypted to ensure its security and
                              confidentiality during transmission.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Access Controls:</span>
                          <ul>
                            <li>
                              We implement strict access controls to ensure that
                              only authorized personnel can access and process
                              your personal data, regardless of its location.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Monitoring and Auditing:</span>
                          <ul>
                            <li>
                              We monitor all international data transfers for
                              compliance with applicable laws and contractual
                              obligations. We regularly audit our third-party
                              service providers to ensure they meet our data
                              protection standards.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      10.5 Your Rights Regarding International Data Transfers
                    </h3>
                    <div className="p">
                      While we take all necessary precautions to protect your
                      personal data during international transfers, you have
                      rights regarding these transfers:
                      <ol>
                        <li>
                          <span>Right to Information:</span>
                          <ul>
                            <li>
                              You can request details about where your data is
                              being transferred and the measures we take to
                              safeguard it.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Right to Object:</span>
                          <ul>
                            <li>
                              If you are located in the European Union (EU) or
                              the European Economic Area (EEA), you may have the
                              right to object to certain international data
                              transfers. You can exercise this right by
                              contacting us directly at{" "}
                              <strong>[Insert Contact Information].</strong>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Right to Withdraw Consent:</span>
                          <ul>
                            <li>
                              If we are relying on your consent for an
                              international data transfer, you have the right to
                              withdraw that consent at any time. This will not
                              affect the lawfulness of any processing based on
                              consent before its withdrawal.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      10.6 Transfers to Countries with Lower Data Protection
                      Standards
                    </h3>
                    <div className="p">
                      In cases where your data is transferred to countries
                      without an adequacy decision or appropriate safeguards, we
                      ensure that:
                      <ol>
                        <li>
                          <span>Additional Protections:</span>
                          <ul>
                            <li>
                              We implement additional measures, such as
                              encryption, anonymization, or enhanced access
                              controls, to mitigate risks.
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span>Your Consent:</span>
                          <ul>
                            <li>
                              In some cases, we may ask for your explicit
                              consent before transferring your data to countries
                              with lower levels of data protection.
                            </li>
                          </ul>
                        </li>
                      </ol>
                    </div>
                    <h3>
                      10.7 Updates to Our International Data Transfer Practices
                    </h3>
                    <p>
                      We may revise our international data transfer practices
                      from time to time to reflect changes in the law,
                      technological developments, or our business operations. If
                      significant changes occur, we will update this section of
                      our Privacy Policy and notify you if necessary.
                    </p>
                    <h2>11. Contact Us</h2>
                    <p>
                      We value your privacy and are committed to ensuring that
                      your personal data is protected. If you have any
                      questions, concerns, or requests regarding this Privacy
                      Policy, or if you wish to exercise your rights under
                      applicable data protection laws, please do not hesitate to
                      contact us. We are here to assist you.
                    </p>
                    <h3>11.1 How to Reach Us</h3>
                    <div className="p">
                      You can contact us through the following channels:
                      <ul>
                        <li>
                          <strong>Email:</strong>
                        </li>
                        <li>
                          <strong>Phone:</strong>
                        </li>
                        <li>
                          <strong>Postal Address:</strong>
                        </li>
                      </ul>
                      Please include relevant details in your communication to
                      help us address your inquiry more efficiently, such as
                      your account information or specific privacy concerns.
                    </div>
                    <h3>11.2 Your Rights and Requests</h3>
                    <div className="p">
                      Under applicable data protection laws, you may have the
                      following rights related to your personal data:
                      <ul>
                        <li>
                          <strong>Right to Access:</strong> You can request
                          access to the personal data we hold about you.
                        </li>
                        <li>
                          <strong>Right to Rectification:</strong> If your
                          personal data is inaccurate or incomplete, you can
                          request corrections.
                        </li>
                        <li>
                          <strong>Right to Deletion:</strong> You can request
                          that we delete your personal data under certain
                          conditions.
                        </li>
                        <li>
                          <strong>Right to Restrict Processing:</strong> You can
                          request that we limit the processing of your personal
                          data in certain situations.
                        </li>
                        <li>
                          <strong>Right to Data Portability:</strong> You can
                          request a copy of your personal data in a structured,
                          commonly used format for transfer to another
                          organization.
                        </li>
                        <li>
                          <strong>Right to Object:</strong> You can object to
                          the processing of your personal data in certain
                          circumstances, including for marketing purposes.
                        </li>
                        <li>
                          <strong>Right to Withdraw Consent:</strong> If we rely
                          on your consent for data processing, you have the
                          right to withdraw it at any time.
                        </li>
                      </ul>
                      If you wish to exercise any of these rights, please
                      contact us at <strong>[Insert Email Address].</strong> We
                      will process your request in accordance with applicable
                      laws and inform you of any actions we take.
                    </div>
                    <h3>11.3 Complaints and Concerns</h3>
                    <p>
                      If you believe that your rights have been violated or have
                      concerns about how we handle your personal data, you have
                      the right to lodge a complaint with the relevant data
                      protection authority in your country. For users within the
                      European Union (EU), this is typically the{" "}
                      <strong>Data Protection Authority (DPA)</strong> in the
                      member state where you reside.
                    </p>
                    <h3>11.4 Response Time</h3>
                    <p>
                      We are committed to responding to your inquiries in a
                      timely manner. We aim to acknowledge receipt of your
                      inquiry within{" "}
                      <strong>[Insert Timeframe, e.g., 72 hours]</strong> and
                      will make every effort to resolve the issue or provide a
                      response within{" "}
                      <strong>[Insert Timeframe, e.g., 30 days].</strong>
                    </p>
                    <h3>11.5 Changes to Our Contact Information</h3>
                    <p>
                      If our contact details change, we will update this Privacy
                      Policy accordingly and post the updated contact
                      information on our website. Please check this page
                      regularly for any changes.
                    </p>
                  </div>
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

export default PrivacyPolicy;
