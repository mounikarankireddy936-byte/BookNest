import React from "react";
import "../styles/banner.css";

const Banner = () => {
  return (
    <div className="banner">

      <div className="overlay">

        <h1>
          Discover Your <br />
          Next Favorite Book
        </h1>

        <p>
          Explore thousands of books from bestselling authors,
          timeless classics, and new releases.
        </p>

        <button>📚 Shop Now</button>

      </div>

    </div>
  );
};

export default Banner;