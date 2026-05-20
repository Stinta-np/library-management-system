import React, { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [authors, setAuthors] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editIsbn, setEditIsbn] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;

  // 📦 FETCH BOOKS
  const fetchBooks = async () => {
    try {
      const res = await API.get("books/");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // 🔍 FILTER LOGIC (FIXED)
 const filteredBooks = books.filter((book) => {
  const titleMatch = book.title?.toLowerCase().includes(search.toLowerCase());

  const authorMatch = String(book.author)
    .toLowerCase()
    .includes(authorFilter.toLowerCase());

  return titleMatch && authorMatch;
});
 const fetchAuthors = async () => {
  try {
    const res = await API.get("authors/");
    setAuthors(res.data);
  } catch (err) {
    console.log(err);
  }
};
  useEffect(() => {
  fetchBooks();
  fetchAuthors();  
}, []);

  // 📄 PAGINATION LOGIC
  const indexOfLast = currentPage * booksPerPage;
  const indexOfFirst = indexOfLast - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);

  // ✏️ OPEN EDIT
  const openEdit = (book) => {
    setEditBook(book);
    setEditTitle(book.title);
    setEditIsbn(book.isbn);
  };

  // ✏️ UPDATE BOOK
  const updateBook = async () => {
    try {
      await API.put(`books/${editBook.id}/`, {
        title: editTitle,
        isbn: editIsbn,
      });

      toast.success("Book Updated ✏️");

      setEditBook(null);
      fetchBooks();
    } catch (err) {
      toast.error("Update Failed ❌");
    }
  };

  // 📚 BORROW
  const borrowBook = async (id) => {
    try {
      await API.post(`borrow/${id}/`);
      toast.success("Book Borrowed ✅");
      fetchBooks();
    } catch (err) {
      toast.error("Borrow Failed ❌");
    }
  };

  // 🗑️ DELETE
  const deleteBook = async (id) => {
    try {
      await API.delete(`books/${id}/`);
      toast.error("Book Deleted 🗑️");
      fetchBooks();
    } catch (err) {
      toast.error("Delete Failed ❌");
    }
  };

  return (
    <div className="container mt-5">
      <h2>📚 Book Listing</h2>

      {/* SEARCH + FILTER */}
      <div className="row mt-3">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search by title..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <select
  className="form-control"
  onChange={(e) => setAuthorFilter(e.target.value)}
>
  <option value="">All Authors</option>

  {authors.map((author) => (
    <option key={author.id} value={author.id}>
      {author.name}
    </option>
  ))}
</select>
        </div>
      </div>

      {/* EDIT FORM */}
      {editBook && (
        <div className="card p-3 mb-4 shadow">
          <h4>✏️ Edit Book</h4>

          <input
            className="form-control my-2"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Title"
          />

          <input
            className="form-control my-2"
            value={editIsbn}
            onChange={(e) => setEditIsbn(e.target.value)}
            placeholder="ISBN"
          />

          <button className="btn btn-success" onClick={updateBook}>
            Save
          </button>

          <button
            className="btn btn-secondary ms-2"
            onClick={() => setEditBook(null)}
          >
            Cancel
          </button>
        </div>
      )}

      {/* BOOK LIST */}
      <div className="row mt-4">
        {currentBooks.length > 0 ? (
          currentBooks.map((book) => (
            <div className="col-md-4 mb-3" key={book.id}>
              <div className="card p-3 shadow-sm border-0">
  <h5 style={{ color: "#1e8449" }}>{book.title}</h5>

  <p>
    <b>Author:</b> {book.author_name || book.author}
  </p>

  <p>
    <b>ISBN:</b> {book.isbn}
  </p>

  <p>
    <b>Status:</b>{" "}
    <span style={{ color: book.available ? "green" : "red" }}>
      {book.available ? "Available" : "Borrowed"}
    </span>
  </p>

  <div className="mt-2">
    <button className="btn btn-success btn-sm me-2">
      Borrow
    </button>

    <button className="btn btn-warning btn-sm me-2">
      Edit
    </button>

    <button className="btn btn-danger btn-sm">
      Delete
    </button>
  </div>
</div>
            </div>
          ))
        ) : (
          <p className="mt-4">No books found 😢</p>
        )}
      </div>

      {/* PAGINATION */}
      <div className="mt-4 text-center">
        <button
          className="btn btn-secondary me-2"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span>Page {currentPage}</span>

        <button
          className="btn btn-secondary ms-2"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={indexOfLast >= filteredBooks.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Books;