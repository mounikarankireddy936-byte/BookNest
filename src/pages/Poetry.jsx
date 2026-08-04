import React from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/home.css";

const Poetry = ({ search }) => {

  const poetryBooks = books.filter(
    (book) =>
      book.category === "Poetry" &&
      (
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="home">
      {poetryBooks.length > 0 ? (
        poetryBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))
      ) : (
        <h2>No Books Found 📚</h2>
      )}
    </div>
  );
};

export default Poetry;