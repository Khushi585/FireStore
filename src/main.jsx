import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import bookReducer from "./features/BookSlice"; // <-- import the reducer

const store = configureStore({
  reducer: {
    books: bookReducer, // <-- use the correct key
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
