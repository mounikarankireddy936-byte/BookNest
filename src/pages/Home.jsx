import React from "react";
import Banner from "../components/Banner";
import BookCard from "../components/BookCard";
import { books } from "../data/books";
import "../styles/home.css";

const Home = ({ search }) => {

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Banner />

      <div className="home">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <h2 style={{ textAlign: "center", width: "100%" }}>
            No Books Found 📚
          </h2>
        )}
      </div>
    </>
  );
};

export default Home;