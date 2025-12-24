/* eslint-disable react/prop-types */
/* eslint-disable react/no-unescaped-entities */
import { useState, useRef, useEffect } from "react";
import Navbar from "../navbar/Navbar";
import "../Hotels/HotelBooking/HotelBookingDetails.css";
import "react-datepicker/dist/react-datepicker.css";
import Footer from "../footer/Footer";
import PhoneInput from "react-phone-input-2";
import HotelBookingPopups from "../Hotels/HotelBooking/HotelBookingPopUps";
import { HOTELS } from "../../config/constants";
import RevolutCheckout from "@revolut/checkout";
import { useParams, useNavigate,Link } from "react-router-dom";



const PaymentPage = () => {
  const revolutPublicToken = import.meta.env.VITE_REVOLUT_PUBLIC_TOKEN;

  const { payment_id } = useParams();
  const [paymentLink, setPaymentLink] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isButtonMounted, setIsButtonMounted] = useState(false);
  const navigate = useNavigate();
  const revolutPayRef = useRef(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState("");

  const BACKOFFICE_API_BASE_URL = import.meta.env.VITE_BACKOFFICE_API_BASE_URL || 'https://back-office.escapra.com';

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        const response = await fetch(`${BACKOFFICE_API_BASE_URL}/api/direct-payments/${payment_id}`);
        const result = await response.json();
        if (response.ok && result.statusCode === 200) {
          setPaymentLink(result.data.found);
        } else {
          setError(result.message || 'Invalid payment link');
        }
      } catch (err) {
        setError('Failed to fetch payment details');
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentDetails();
  }, [payment_id]);

  const initializeRevolutPay = async () => {
    return new Promise((resolve, reject) => {
      if (!handleTermsValidation()) {
        setTermsError('You must accept the terms & conditions to proceed');
        return;
      }
  
      if (!paymentLink || !revolutPayRef.current) {
        const errorMessage = 'Payment is not pending or widget not available';
        setError(errorMessage);
       // reject(new Error(errorMessage));
        return;
      }
      
      const revolutPayElement = document.getElementById('revolut-pay');
      // 🔹 Remove previous instance to allow re-mounting
      if (revolutPayElement  && revolutPayElement.hasChildNodes()) {
        revolutPayElement.innerHTML = '';
      }
  
      if (!revolutPayElement) {
        const errorMessage = 'Revolut payment element not found';
      //  setError(errorMessage);
       // reject(new Error(errorMessage));
        return;
      }
  
      // Create order
      fetch(`${BACKOFFICE_API_BASE_URL}/api/direct-payments/orders/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${window.localStorage.getItem('token')}`, // Add token if required
        },
        body: JSON.stringify({ payment_id: paymentLink.id }),
      })
        .then(async (response) => {
          const orderResult = await response.json();
          if (!response.ok) {
            throw new Error(orderResult.message || 'Failed to create order');
          }
  
          console.log('Order data', orderResult.data);
          const order_token = orderResult.data.public_id;
          console.log('OrderToken', order_token);
  
          // Initialize RevolutCheckout
          RevolutCheckout.payments({
            publicToken: revolutPublicToken,
            locale: 'en',
            mode: 'sandbox',
          })
            .then(({ revolutPay }) => {
              const paymentOptions = {
                currency: orderResult.data.order_amount.currency,
                totalAmount: orderResult.data.order_amount.value,
                createOrder: () => ({
                  publicId: order_token,
                }),
              
              };
  
              revolutPay.mount(revolutPayElement, paymentOptions);
              setIsButtonMounted(true);
  
              // Ensure the button is visible
              setTimeout(() => {
                const payButton = document.querySelector('[data-testid="payments-revolut-pay-trigger-button"]');
                if (payButton) {
                  console.log('✅ Revolut Pay button mounted:', payButton);
                  payButton.style.display = 'block';
                  // Avoid programmatic click unless necessary
                  payButton.click();
                  revolutPayElement.innerHTML=""
                } else {
                  console.warn('⚠️ Revolut Pay button not found!');
                }
              }, 1000);
  
              // Handle payment events
              revolutPay.on('payment', async (event) => {
                console.log('Payment event:', event);
  
                try {
                  const updateStatus = async (status, redirect) => {
                    const statusResponse = await fetch(`${BACKOFFICE_API_BASE_URL}/api/direct-payments/status`, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${window.localStorage.getItem('token')}`, // Add token if required
                      },
                      body: JSON.stringify({
                        order_id: orderResult.data.id,
                        payment_id: paymentLink.id,
                        payment_status: status,
                      }),
                    });
  
                    if (!statusResponse.ok) {
                      throw new Error('Failed to update payment status');
                    }
                    navigate(redirect);
                  };
  
                  switch (event.type) {
                    case 'success':
                    case 'completed':
                      console.log('✅ Payment successful/completed');
                      await updateStatus('completed', '/pay/success');
                      break;
  
                    case 'cancel':
                      console.warn('⚠️ Payment canceled');
                      await updateStatus('cancelled', '/pay/cancel');
                      break;
  
                    case 'error':
                      console.error('❌ Payment error:', event.error);
                      setError('Payment error occurred');
                      await updateStatus('failed', '/pay/failure');
                      break;
  
                    case 'failure':
                      console.error('❌ Payment failed:', event.failure);
                      setError('Payment failed');
                      await updateStatus('failed', '/pay/failure');
                      break;
  
                    default:
                      console.warn('❓ Unknown event type:', event.type);
                      setError('Unknown payment event');
                      await updateStatus('failed', '/pay/failure');
                  }
                } catch (err) {
                  console.error('Failed to handle payment event:', err);
                  setError('Error processing payment event');
                  navigate('/pay/failure');
                }
              });
  
              resolve(); // Resolve the promise after mounting
            })
            .catch((error) => {
              console.error('❌ Error initializing Revolut payment:', error);
              setError('Failed to initialize Revolut payment');
              reject(error);
            });
        })
        .catch((error) => {
          console.error('❌ Error creating order:', error);
          setError(error.message || 'Failed to create order');
          reject(error);
        });
    });
  };
  const handleTermsValidation = () => {
    if (!termsAccepted) {
      setTermsError("You must accept the terms & conditions to proceed");
      return false;
    }
    setTermsError("");
    return true;
  };
  if (loading) {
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
                Fetching Payment Details
              </h2>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  if (error || !paymentLink) {
   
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
                404
              </h2>
              <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                Invalid Payment Link Or Link has been Expired or Removed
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
  }


  if (paymentLink.payment_status === 'completed') {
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
                Payment Already Completed
              </h2>
              <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                The payment for <b>{paymentLink.title}</b> has been completed.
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
  }

  return (
    <main className="hotelListing-page">
      <section className="hotelListingPage">
        <header className="headernav">
          <Navbar />
        </header>
        <div className="hotelListingNavBorder"></div>
      </section>
      <section>
        <div className="flightBookingDetailsMain">
          <div className="hotelBookingDetailsSectionRight" style={{ width: "100%" }}>
            <form>
              <div className="flightBookingPassengersDetailsCard">
                <h5 className="text-center">Direct Payment Details</h5>
                <div className="flightBookingDetailsBorder"></div>

                <div className="aboutOverviewLeftCol mt-2">
                  <h4 >{paymentLink.title || ''}</h4>
                  <p>
                  {paymentLink.description || ''}
                  </p>
                  <div className="hotelPriceBookingSummaryDetail">
                    <h6>Price</h6>
                    <h1>{paymentLink?.currency || ''}{paymentLink?.amount || ''}</h1>
                  </div>
                </div>
              </div>
              <div className="flightBookingPassengersDetailsCard flightBookingPassengersDetailsCard1">
                <div className="passengerCardDetailsForm">
                  <div className="revoltPaymentMain">
                    <p>We don’t hold your card details so it’s fully secure.</p>
                    <div className="revoltPaymentSSL">
                      <img src={HOTELS.SSLPIC} alt="sslPic" />
                      <p>SSL certificate is on the site</p>
                    </div>
                    <div className="poweredBy">
                      <div id="revolut-pay" ref={revolutPayRef}></div>
                      <p>Powered by <span>Revolut</span></p>
                    </div>
                  </div>
                </div>
                <div className="flightBookingDetailsBorder"></div>
                <div className="FlightDetailsAgreements">
                  <div className="flightBookingPassengersCheckBoxes">
                    <div className="flightBookingPassengersCheckBoxesRow">
                      <div className="flightBookingPassengersCheckCol">
                        <input
                          className="flightBookingPassCheckboxes"
                          type="checkbox"
                          id="saveLaterCheckbox"
                        />
                        <label className="flightBookingPassCheckboxesLabel" htmlFor="saveLaterCheckbox">
                          Save my details for later
                        </label>
                      </div>
                    </div>
                    <div className="flightBookingPassengersCheckBoxesRow">
                      <div className="flightBookingPassengersCheckCol">
                        <input
                          className="flightBookingPassCheckboxes"
                          type="checkbox"
                          id="agreementCheckbox"
                          onChange={(e) => {
                            setTermsAccepted(e.target.checked);
                            setTermsError("");
                          }}
                          required
                        />
                        <label className="flightBookingPassCheckboxesLabel" htmlFor="agreementCheckbox">
                          I agree with the <Link
                                                        type="button"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#exampleModal1"
                                                      >
                                                        Terms & Conditions
                                                      </Link>
                        </label>
                       
                      </div>
                     
                    </div>
                    {termsError && <div className="error-message text-danger">{termsError}</div>}
                  </div>
                </div>
              </div>
              <div className="lastContinueHotel">
                <div className="FlightDetailsEndingDiv">
                  <button type="button" onClick={initializeRevolutPay} disabled={isButtonMounted}>
                   Pay Now
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <div className="footerPart">
        <Footer />
      </div>
      <HotelBookingPopups />
      <style>{`
       #revolut-pay {
         display:none
        }
      `}</style>
    </main>
  );
};

export default PaymentPage;