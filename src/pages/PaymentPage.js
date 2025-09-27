import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PaymentPage.module.css';

function PaymentPage() {
  const navigate = useNavigate(); // Hook for navigation (if you need it for redirection after payment)

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate('/UserPage/HomePage'); 
    alert('Payment successful');
  };

  return (
    <div className={styles.paymentForm}>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Credit Card Payment</legend>

          <label htmlFor="cardholder-name">Cardholder Name</label>
          <input
            type="text"
            id="cardholder-name"
            name="cardholder-name"
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="card-number">Card Number</label>
          <input
            type="text"
            id="card-number"
            name="card-number"
            placeholder="1234 5678 9101 1121"
            required
            maxLength="19"
            pattern="\d{4}\s?\d{4}\s?\d{4}\s?\d{4}"
          />

          <label htmlFor="expiry-date">Expiry Date</label>
          <input type="month" id="expiry-date" name="expiry-date" required />

          <label htmlFor="cvv">CVV</label>
          <input
            type="password"
            id="cvv"
            name="cvv"
            placeholder="123"
            required
            maxLength="4"
            pattern="\d{3,4}"
          />

          <label htmlFor="billing-address">Billing Address</label>
          <textarea
            id="billing-address"
            name="billing-address"
            placeholder="Enter your billing address"
            required
          ></textarea>

          <button type="submit">Pay Now</button>
        </fieldset>
      </form>
    </div>
  );
}

export default PaymentPage;
