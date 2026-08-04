import React from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/home.css";

const Biography = ({ search }) => {

  const biographyBooks = books.filter(
    (book) =>
      book.category === "Biography" &&
      (
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="home">
      {biographyBooks.length > 0 ? (
        biographyBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))
      ) : (
        <h2>No Books Found 📚</h2>
      )}
    </div>
  );
};

export default Biography;