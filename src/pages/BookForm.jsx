import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createBook, updateBook, viewBooks } from "../features/bookSlice";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

const genres = ["Fiction", "Non-Fiction", "Mystery", "Sci-Fi", "Fantasy"];

const BookForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { bookList } = useSelector((state) => state.books);

  const book = bookList.find((b) => b.id === id);

  useEffect(() => {
    dispatch(viewBooks());
    reset(book);
  }, [dispatch, id, book, reset]);

  const handleAdd = (data) => {
    if (!data.title || !data.author || !data.genre) {
      Swal.fire("Error", "Please fill all required fields!", "error");
      return;
    }

    if (!id) dispatch(createBook(data));
    else dispatch(updateBook({ ...data, id }));

    reset();
    navigate("/");
  };

  return (
    <div className="container py-4">
      <div className="card shadow col-md-6 mx-auto">
        <div className="card-header bg-primary text-white text-center">
          <h3>{id ? "Update Book" : "Add New Book"}</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit(handleAdd)}>
            <div className="mb-3">
              <label className="form-label">Book Title</label>
              <input type="text" className="form-control" {...register("title")} />
            </div>
            <div className="mb-3">
              <label className="form-label">Author</label>
              <input type="text" className="form-control" {...register("author")} />
            </div>
            <div className="mb-3">
              <label className="form-label">Genre</label>
              <select className="form-select" {...register("genre")} defaultValue="">
                <option value="" disabled>
                  -- Select Genre --
                </option>
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Rating (1-5)</label>
              <input type="number" min="1" max="5" className="form-control" {...register("rating")} />
            </div>
            <div className="mb-3">
              <label className="form-label">Cover Image URL</label>
              <input type="text" className="form-control" {...register("cover")} />
            </div>
            <div className="text-center">
              <button className="btn btn-primary">{id ? "Update Book" : "Add Book"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookForm;
