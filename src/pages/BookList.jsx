import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteBook, viewBooks } from "../features/BookSlice"
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

const BookList = () => {
  const dispatch = useDispatch();
  const { bookList } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(viewBooks());
  }, [dispatch]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete this book?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) dispatch(deleteBook(id));
    });
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Book Library</h2>
        <Link to="/add" className="btn btn-primary">
          + Add Book
        </Link>
      </div>
      <div className="row">
        {bookList.length > 0 ? (
          bookList.map((book) => (
            <div className="col-md-4 mb-4" key={book.id}>
              <div className="card h-100 shadow-sm">
                {book.cover && <img src={book.cover} className="card-img-top" alt={book.title} />}
                <div className="card-body">
                  <h5 className="card-title">{book.title}</h5>
                  <p className="card-text">Author: {book.author}</p>
                  <p className="card-text">Genre: {book.genre}</p>
                  {book.rating && <p className="card-text">Rating: {"⭐".repeat(book.rating)}</p>}
                  <div className="d-flex justify-content-between mt-3">
                    <Link to={`/edit/${book.id}`} className="btn btn-sm btn-warning">
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(book.id)} className="btn btn-sm btn-danger">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No books added yet</p>
        )}
      </div>
    </div>
  );
};

export default BookList;
