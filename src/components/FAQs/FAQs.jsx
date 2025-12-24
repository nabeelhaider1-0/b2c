import { useLayoutEffect, useState } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import "./FAQs.css";
import { GLOBAl } from "../../config/constants";

const FAQs = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("faq-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };
  const faqData = [
    {
      question: "What is included in the Umrah travel package?",
      answer:
        "Our Umrah travel package typically includes flights, hotel accommodation, ground transportation, and guided tours. Please check the specific package details for exact inclusions.",
    },
    {
      question:
        "Are the hotels included in the travel packages halal-certified?",
      answer:
        "Yes, all hotels included in our travel packages are halal-certified.",
    },
    {
      question: "What should I do if I need to change my booking?",
      answer:
        "Please contact our customer service to assist you with any changes to your booking.",
    },
    {
      question: "Can I customize my travel package?",
      answer:
        "Yes, you can customize your travel package according to your preferences.",
    },
  ];
  return (
    <>
      <main className="faq-page">
        <section className="faqPage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="faqPageMain">
            <svg
              width="127"
              height="164"
              className="faqTopLeft"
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
              width="137"
              height="172"
              className="faqBottomRight"
              viewBox="0 0 137 172"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M94.5496 62.1912C94.5496 74.8678 85.9238 80.11 80.2051 83.5412C77.6316 85.1139 75.0105 86.6865 75.0105 87.8779V91.2615C75.0105 93.3584 73.2949 95.074 71.198 95.074C69.1012 95.074 67.3855 93.3584 67.3855 91.2615V87.8779C67.3855 82.3498 72.1035 79.5381 76.2973 77.0123C81.7777 73.6764 86.9723 70.5787 86.9723 62.1912C86.9723 53.5178 79.9191 46.417 71.198 46.417C62.5246 46.417 55.4238 53.4701 55.4238 62.1912C55.4238 64.2881 53.7082 66.0037 51.6113 66.0037C49.5145 66.0037 47.7988 64.2881 47.7988 62.1912C47.7988 49.2764 58.2832 38.792 71.198 38.792C84.0176 38.792 94.5496 49.2764 94.5496 62.1912ZM75.2012 104.605C75.2012 106.845 73.3902 108.656 71.1504 108.656C68.9105 108.656 67.0996 106.845 67.0996 104.605C67.0996 102.365 68.9105 100.554 71.1504 100.554C73.3902 100.554 75.2012 102.413 75.2012 104.605ZM183.953 176.185C183.953 178.282 182.237 179.997 180.14 179.997H111.515C109.418 179.997 107.703 178.282 107.703 176.185C107.703 174.088 109.418 172.372 111.515 172.372H180.14C182.237 172.372 183.953 174.04 183.953 176.185ZM183.953 145.828C183.953 147.925 182.237 149.64 180.14 149.64H111.515C109.418 149.64 107.703 147.925 107.703 145.828C107.703 143.731 109.418 142.015 111.515 142.015H180.14C182.237 142.015 183.953 143.731 183.953 145.828Z"
                fill="var(--primary-color)"
              />
              <path
                d="M213.166 179.521C218.361 169.132 221.125 157.504 221.125 145.828C221.125 125.908 213.405 107.084 199.394 92.9297C186.241 79.6336 168.989 71.818 150.451 70.6742C148.068 31.3102 115.28 0 75.2969 0C33.7883 0 0 33.7883 0 75.2969C0 86.9727 2.76406 98.6008 7.95859 108.99L0.0953129 146.019C-0.190625 147.305 0.238281 148.592 1.14375 149.498C1.85859 150.213 2.85937 150.594 3.86016 150.594C4.09844 150.594 4.38437 150.546 4.67031 150.498L41.6992 142.635C50.7062 147.162 60.6664 149.784 70.7695 150.451C71.8656 168.989 79.7289 186.241 93.025 199.394C107.227 213.405 126.003 221.125 145.923 221.125C157.599 221.125 169.227 218.361 179.616 213.166L216.645 221.03C216.884 221.077 217.17 221.125 217.455 221.125C218.456 221.125 219.409 220.744 220.172 220.029C221.077 219.123 221.459 217.789 221.22 216.55L213.166 179.521ZM43.9391 135.248C43.3672 134.962 42.7953 134.82 42.1758 134.82C41.9375 134.82 41.6516 134.867 41.3656 134.915L8.76875 141.825L15.6789 109.228C15.8695 108.37 15.7266 107.465 15.3453 106.655C10.2937 97.0758 7.625 86.2102 7.625 75.2969C7.625 37.982 37.982 7.625 75.2969 7.625C112.612 7.625 142.969 37.982 142.969 75.2969C142.969 112.612 112.612 142.969 75.2969 142.969C64.3836 142.969 53.518 140.3 43.9391 135.248ZM179.902 205.446C178.997 205.208 178.044 205.351 177.234 205.78C167.607 210.831 156.741 213.5 145.828 213.5C110.277 213.5 80.7773 185.573 78.2992 150.546C102.175 149.593 123.191 137.488 136.345 119.331H180.141C182.238 119.331 183.953 117.616 183.953 115.519C183.953 113.422 182.238 111.706 180.141 111.706H141.205C146.734 101.746 150.07 90.4039 150.546 78.3469C185.621 80.7773 213.5 110.277 213.5 145.828C213.5 156.741 210.831 167.607 205.78 177.186C205.351 178.044 205.255 178.997 205.446 179.855L212.356 212.356L179.902 205.446Z"
                fill="var(--primary-color)"
              />
            </svg>
            <div className="faqPageHead">
              <div className="FAQs">
                <h1>FAQs</h1>
                <div className="borderfaqHead"></div>
                <div className="faq-container">
                  {faqData.map((faq, index) => (
                    <div className="faq-card" key={index}>
                      <div
                        className="faq-card-header"
                        onClick={() => toggleFAQ(index)}
                      >
                        <h5>{faq.question}</h5>
                        <i
                          className={`fa ${
                            activeIndex === index ? "fa-minus" : "fa-plus"
                          }`}
                        />
                      </div>
                      <div
                        className={`collapse-content ${
                          activeIndex === index ? "show" : ""
                        }`}
                      >
                        <div className="faq-card-body">{faq.answer}</div>
                      </div>
                      <div className="borderLiner"></div>
                    </div>
                  ))}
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

export default FAQs;
