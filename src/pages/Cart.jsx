import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";
import AddressContext from "../context/AddressContext";
import "../styles/cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const { address } = useContext(AddressContext);

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const total = cart.reduce((sum, book) => {
    const price = Number(book.price.replace("₹", ""));
    return sum + price * book.quantity;
  }, 0);

  return (
    <div className="cart-container">

      {/* Left Side */}
      <div className="cart-items">

        <h1>🛒 My Shopping Cart</h1>

        {cart.length === 0 ? (
          <h2 className="empty-cart">Your Cart is Empty 🛒</h2>
        ) : (
          cart.map((book) => (
            <div className="cart-card" key={book.id}>

              <img src={book.image} alt={book.title} />

              <div className="book-details">

                <h2>{book.title}</h2>

                <p>{book.author}</p>

                <h3>{book.price}</h3>

                <div className="actions">

                  <button onClick={() => decreaseQuantity(book.id)}>
                    -
                  </button>

                  <span>{book.quantity}</span>

                  <button onClick={() => increaseQuantity(book.id)}>
                    +
                  </button>

                  <button
                    className="remove"
                    onClick={() => removeFromCart(book.id)}
                  >
                    🗑 Remove
                  </button>

                </div>

              </div>

            </div>
          ))
        )}

      </div>

      {/* Right Side */}
      <div className="summary">

        <div className="address-box">

          <h2>📍 Delivery Address</h2>

          {address ? (
            <>
              <p>
                <strong>{address.fullName}</strong>
                <br />
                {address.mobile}
                <br />
                {address.house}, {address.street}
                <br />
                {address.city}, {address.state}
                <br />
                {address.pincode}
              </p>

              <button
                className="change-address"
                onClick={() => navigate("/address")}
              >
                Change Address
              </button>
            </>
          ) : (
            <>
              <p>No Address Added</p>

              <button
                className="change-address"
                onClick={() => navigate("/address")}
              >
                + Add Address
              </button>
            </>
          )}

        </div>

        <hr />

        <h2>🧾 Order Summary</h2>

        <div className="row">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>

        <div className="row">
          <span>Delivery</span>
          <span>FREE</span>
        </div>

        <div className="row">
          <span>GST</span>
          <span>₹20</span>
        </div>

        <hr />

        <div className="row total">
          <span>Total</span>
          <span>₹{total + 20}</span>
        </div>

        <button
          className="checkout"
          onClick={() => navigate("/payment")}
        >
          Proceed to Payment
        </button>

      </div>

    </div>
  );
};

export default Cart;