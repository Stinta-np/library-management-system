import React, { useState } from "react";
import API from "../services/api";

function AddBook() {
  const [title, setTitle] = useState("");
  const [isbn, setIsbn] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("api/books/", {
        title,
        isbn,
        author,
      });

      alert("Book Added ✅");

      setTitle("");
      setIsbn("");
      setAuthor("");
    } catch (err) {
      alert("Error adding book ❌");
    }
  };

  return (
    <div className="container mt-5">
      <h2>➕ Add Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control my-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="ISBN"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="Author ID or Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button className="btn btn-primary">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;