import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RevolutCheckout from '@revolut/checkout';


const PaymentPage =() => {
  let tempResult='{"id": "937bde68-a574-4696-ade7-5851a1dcccea","booking_id": null,"payment_id": "4cdfd66b-5da2-4e8d-b1b6-fd9c869caa1a","customer_email": "user@example.com","customer_phone": "+1234567890","title": "Payment","description": "Service payment","currency": "AED","amount": "100.50","payment_status": "pending","timestamps": {"createdAt": "2025-04-21T08:26:20.904Z","updatedAt": "2025-04-21T08:26:20.904Z","deletedAt": null}}';
   tempResult =JSON.parse(tempResult);
  const BACKOFFICE_API_BASE_URL= import.meta.env.BACKOFFICE_API_BASE_URL || 'http://localhost:8085'
  const { payment_id } = useParams();
  const [paymentLink, setPaymentLink] = useState(tempResult);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const revolutPayRef = useRef(null);

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        // const response = await fetch(`${BACKOFFICE_API_BASE_URL}/api/direct-payments/${payment_id}`);
        // const result = await response.json();
        let tempResult='{"id": "937bde68-a574-4696-ade7-5851a1dcccea","booking_id": null,"payment_id": "4cdfd66b-5da2-4e8d-b1b6-fd9c869caa1a","customer_email": "user@example.com","customer_phone": "+1234567890","title": "Payment","description": "Service payment","currency": "AED","amount": "100.50","payment_status": "pending","timestamps": {"createdAt": "2025-04-21T08:26:20.904Z","updatedAt": "2025-04-21T08:26:20.904Z","deletedAt": null}}';
        const result =JSON.parse(tempResult);
        //console.log(`result`,result)
        //if (result.statusCode === 200) {
          setPaymentLink(result);
        // } else {
        //   setError(result.message || 'Invalid payment link');
        // }
        console.log(`payment_lik`,paymentLink)
      } catch (err) {
        setError('Failed to fetch payment details');
      } finally {
        setLoading(false);
      }
    };
    fetchPaymentDetails();
  }, [payment_id]);

  useEffect(() => {
    if (paymentLink && paymentLink.payment_status === 'pending' && revolutPayRef.current) {
      const initializeRevolutPay = async () => {
        try {
          const { revolutPay } = await RevolutCheckout.payments({
            locale: 'en',
            mode: 'sandbox',
            publicToken: import.meta.env.VITE_REVOLUT_PUBLIC_TOKEN,
          });

          // const response = await fetch(`${BACKOFFICE_API_BASE_URL}/api/direct-payments/orders/create`, {
          //   method: 'POST',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify({ payment_id: paymentLink.payment_id }),
          // });
          // const orderResult = await response.json();
          // if (!response.ok) {
          //   throw new Error(orderResult.message);
          // }

          // const { order_token } = orderResult.data;

          revolutPay.mount(revolutPayRef.current, {
            currency: paymentLink.currency,
            totalAmount: Math.round(paymentLink.amount * 100), // Convert to cents
            redirectUrls: {
              success: 'https://escapra.com/pay/success',
              failure: 'https://escapra.com/pay/failure',
              cancel: 'https://escapra.com/pay/cancel',
            },
            createOrder: async () => ({ publicId: "176d4b11-8e44-42d7-a1da-e4519e71a0aa" }),
            cancelUrl: 'https://escapra.com',
            customer: {
              email: paymentLink.customer_email,
            },
          });
        } catch (err) {
          setError('Failed to initialize payment');
        }
      };
      initializeRevolutPay();
    }
  }, [paymentLink]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!paymentLink) {
    return <div>Payment link not found</div>;
  }

  if (paymentLink.payment_status === 'completed') {
    return (
      <div className="container">
        <h2>Payment Already Completed</h2>
        <p>The payment for {paymentLink.title} has been completed.</p>
        <button onClick={() => navigate('/')}>Return to Home</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>{paymentLink.title}</h2>
      <p>{paymentLink.description}</p>
      <p>Amount: {paymentLink.amount} {paymentLink.currency}</p>
      <div ref={revolutPayRef}></div>
    </div>
  );
};

export default PaymentPage;