import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ordersuccess.css";

const OrderSuccess = () => {

  const navigate = useNavigate();

  return (
    <div className="success-container">

      <div className="success-card">

        <div className="tick">
          ✅
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with BookNest.
        </p>

        <h3>Order ID : BK2026001</h3>

        <button
          onClick={() => navigate("/home")}
        >
          Continue Shopping
        </button>

      </div>

    </div>
  );
};

export default OrderSuccess;