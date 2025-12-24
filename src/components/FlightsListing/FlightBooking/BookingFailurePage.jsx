import { FLIGHTS, GLOBAl } from "../../../config/constants";
import Footer from "../../footer/Footer";
import Navbar from "../../navbar/Navbar";

const BookingFailurePage = () => {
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
              <img src={GLOBAl.BookingFailure} alt="comingSoon" />
              <h4>Booking Failure</h4>
              <p>Sorry! We couldn’t create your booking due to some reason.</p>
              <button type="button">Book Again</button>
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

export default BookingFailurePage;
