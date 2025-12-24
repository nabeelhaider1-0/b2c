import { useNavigate } from "react-router-dom";
import Footer from "../../footer/Footer";
import Navbar from "../../navbar/Navbar";
import { FLIGHTS, GLOBAl } from "../../../config/constants";
import { useLayoutEffect } from "react";

const PaymentFailurePageHotel = () => {
  useLayoutEffect(() => {
    const aboutBgElements = document.getElementsByClassName("umrah-page");
    if (aboutBgElements.length > 0) {
      // Access the first element
      const aboutBgElement = aboutBgElements[0];
      aboutBgElement.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  // const location = useLocation();
  const navigate = useNavigate();

  // Access the booking_id from location state
  // const booking_id = location.state?.booking_id;
  // console.log("Booking ID on failure page:", booking_id);

  const handleRetryPayment = () => {
    // Navigate back to booking details page with the booking ID
    navigate(-1);
  };
  return (
    <>
      <main className="umrah-page">
        <section className="insurancePage">
          <header className="headernav">
            <Navbar />
          </header>
          <div className="insurancePageMain">
            <img
              src={FLIGHTS.flightListingTopLeft}
              className="isuranceBGTopLeft"
              alt="umrahBGTopLeft"
            />
            <img
              src={GLOBAl.isuranceBGBottomRight}
              className="isuranceBGBottomRight"
              alt="isuranceBGBottomRight"
            />
            <div className="insurancePageHead">
              <img src={GLOBAl.paymentFailure} alt="comingSoon" />
              <h4>Payment Failure</h4>
              <p>There is something wrong with your payment</p>
              <button type="button" onClick={handleRetryPayment}>
                Retry Payment
              </button>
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

export default PaymentFailurePageHotel;
