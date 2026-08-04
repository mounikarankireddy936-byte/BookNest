import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/payment.css";

const Payment = () => {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    alert(`Payment Successful using ${paymentMethod}`);

    navigate("/success");
  };

  return (
    <div className="payment-container">

      <div className="payment-card">

        <h1>💳 Payment</h1>

        <h3>Select Payment Method</h3>

        <div className="payment-option">
          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI
          </label>
        </div>

        <div className="payment-option">
          <label>
            <input
              type="radio"
              name="payment"
              value="Credit Card"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Credit / Debit Card
          </label>
        </div>

        <div className="payment-option">
          <label>
            <input
              type="radio"
              name="payment"
              value="Net Banking"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Net Banking
          </label>
        </div>

        <div className="payment-option">
          <label>
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
        </div>

        <button
          className="pay-btn"
          onClick={handlePayment}
        >
          Place Order
        </button>

      </div>

    </div>
  );
};

export default Payment;