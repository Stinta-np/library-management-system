import React, { useState } from "react";
import API from "../services/api";

function EditBook({ book }) {
  const [title, setTitle] = useState(book.title);

  const updateBook = async () => {
    try {
      await API.put(`api/books/${book.id}/`, {
        title,
      });

      alert("Book Updated ✏️");
    } catch (err) {
      alert("Update Failed ❌");
    }
  };

  return (
    <div>
      <input
        className="form-control"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="btn btn-primary mt-2" onClick={updateBook}>
        Update
      </button>
    </div>
  );
}

export default EditBook;