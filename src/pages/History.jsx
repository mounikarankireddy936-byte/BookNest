import React from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/home.css";

const History = ({ search }) => {

  const historyBooks = books.filter(
    (book) =>
      book.category === "History" &&
      (
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <div className="home">
      {historyBooks.length > 0 ? (
        historyBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))
      ) : (
        <h2>No Books Found 📚</h2>
      )}
    </div>
  );
};

export default History;