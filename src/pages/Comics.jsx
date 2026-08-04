import React from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/home.css";

const Comics = ({ search }) => {

  const comicsBooks = books.filter(
    (book) =>
      book.category === "Comics" &&
      (
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="home">
      {comicsBooks.length > 0 ? (
        comicsBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))
      ) : (
        <h2>No Books Found 📚</h2>
      )}
    </div>
  );
};

export default Comics;