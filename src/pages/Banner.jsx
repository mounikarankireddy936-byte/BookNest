import React from "react";
import "../styles/banner.css";

const Banner = () => {
  return (
    <div className="banner">
      <div className="overlay">

        <h1>Discover Your Next Favorite Book</h1>

        <p>
          Explore thousands of books across different categories.
          Find your next great read with BookNest.
        </p>

        <button>📚 Shop Now</button>

      </div>
    </div>
  );
};

export default Banner;