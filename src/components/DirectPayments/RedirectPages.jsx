import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from "../navbar/Navbar";
import "../Hotels/HotelBooking/HotelBookingDetails.css";
import "react-datepicker/dist/react-datepicker.css";
import Footer from "../footer/Footer";
const SuccessPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => navigate('/'), 4000);
  }, [navigate]);
  return (
      <main className="hotelListing-page">
      <header className="headernav"><Navbar /></header>
      <div className="hotelListingNavBorder"></div>
      <section>
        <div className="flightBookingDetailsMain">
          <div
            className="hotelBookingDetailsSectionRight"
            style={{
              width: "100%",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '60vh',  // Ensure vertical centering
              padding: '2rem',
              textAlign: 'center',
              margin: '0 auto',
              maxWidth: '600px'
            }}
          >
            <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>
            Payment Successful
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Thank you for your payment. Redirecting to home...
            </p>
            <button
              onClick={() => navigate('/')}
              className="downloadAppNav"
            >
              Return to Home
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

const FailurePage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => navigate('/'), 4000);
  }, [navigate]);
  return (
  
      <main className="hotelListing-page">
      <header className="headernav"><Navbar /></header>
      <div className="hotelListingNavBorder"></div>
      <section>
        <div className="flightBookingDetailsMain">
          <div
            className="hotelBookingDetailsSectionRight"
            style={{
              width: "100%",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '60vh',  // Ensure vertical centering
              padding: '2rem',
              textAlign: 'center',
              margin: '0 auto',
              maxWidth: '600px'
            }}
          >
            <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>
            Payment Failed
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Sorry, your payment could not be processed. Redirecting to home...
            </p>
            <button
              onClick={() => navigate('/')}
              className="downloadAppNav"
            >
              Return to Home
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

const CancelPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => navigate('/'), 4000);
  }, [navigate]);
  return (

    <main className="hotelListing-page">
      <header className="headernav"><Navbar /></header>
      <div className="hotelListingNavBorder"></div>
      <section>
        <div className="flightBookingDetailsMain">
          <div
            className="hotelBookingDetailsSectionRight"
            style={{
              width: "100%",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '60vh',  // Ensure vertical centering
              padding: '2rem',
              textAlign: 'center',
              margin: '0 auto',
              maxWidth: '600px'
            }}
          >
            <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>
            Payment Cancelled
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            You cancelled the payment. Redirecting to home...
            </p>
            <button
              onClick={() => navigate('/')}
              className="downloadAppNav"
            >
              Return to Home
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export { SuccessPage, FailurePage, CancelPage };