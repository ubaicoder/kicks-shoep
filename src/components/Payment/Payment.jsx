// Payment.js
import React from 'react';
import { useCartContext } from "../../context/cart_context";
import { useAuth0 } from "@auth0/auth0-react";

import "./Payment.css"

const Payment = () => {
  const { cart, clearCart, total_amount, shipping_fee } = useCartContext();
  const { isAuthenticated, logout, loginWithRedirect, user, isLoading } = useAuth0();


  const handlePayment = () => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: (total_amount + shipping_fee) * 100,
      currency: 'INR',
      name: 'KICKS',
      description: 'Payment Section',
      image: 'https://your-logo-url.com/logo.png',
      handler: function (response) {
        // alert('Payment ID: ' + response.razorpay_payment_id);
        // alert('Order ID: ' + response.razorpay_order_id);
        // alert('Signature: ' + response.razorpay_signature);
        window.location.href = '/'
        clearCart();
      },
      prefill: {
        name: user?.name || '',
        email: user?.email || '',
      },
      theme: {
        color: '#3399cc',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="container mx-auto mt-3 pay">
      <h2 className="mb-4 fw-bold">Payment Summary</h2>
      <p>Subtotal: ₹{total_amount}</p>
      <p>Shipping Fee: ₹{shipping_fee}</p>
      <p><strong>Total: ₹{total_amount + shipping_fee}</strong></p>
      <button className="btn btn-success mt-3 text-center mb-3 fw-bold" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
