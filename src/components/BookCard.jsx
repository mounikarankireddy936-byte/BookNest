import React, { useContext } from "react";
import CartContext from "../context/CartContext";

const BookCard = ({ book }) => {

  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(book);
    alert("Book Added to Cart!");
  };

  return (
    <div className="card">

      <span className="offer">{book.discount}</span>

      <img src={book.image} alt={book.title} />

      <div className="card-content">

        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <p className="rating">{book.rating}</p>

        <div className="price">
          <span className="new-price">{book.price}</span>
          <span className="old-price">{book.oldPrice}</span>
        </div>

        <button onClick={handleAddToCart}>
          🛒 Add to Cart
        </button>

      </div>

    </div>
  );
};

export default BookCard;