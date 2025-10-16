import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Swal from "sweetalert2";
import { db } from "../../firebase";
import { addDoc, collection, deleteDoc, getDocs, updateDoc } from "firebase/firestore";


// CREATE
export const createBook = createAsyncThunk("books/createBook", async (data) => {
  await addDoc(collection(db, "books"), data);
  Swal.fire("Success", "Book added successfully!", "success");
});

// READ
export const viewBooks = createAsyncThunk("books/viewBooks", async () => {
  const querySnapshot = await getDocs(collection(db, "books"));
  let list = [];
  querySnapshot.forEach((docu) => {
    list.push({ id: docu.id, ...docu.data() });
  });
  return list;
});

// UPDATE
export const updateBook = createAsyncThunk("books/updateBook", async (data) => {
  const ref = doc(db, "books", data.id);
  await updateDoc(ref, data);
  Swal.fire("Updated", "Book record updated!", "info");
});

// DELETE
export const deleteBook = createAsyncThunk("books/deleteBook", async (id) => {
  await deleteDoc(doc(db, "books", id));
  Swal.fire("Deleted", "Book record removed!", "error");
  return id;
});

const bookSlice = createSlice({
  name: "books",
  initialState: { bookList: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(viewBooks.fulfilled, (state, action) => {
        state.bookList = action.payload;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.bookList = state.bookList.filter((b) => b.id !== action.payload);
      });
  },
});

export default bookSlice.reducer;
