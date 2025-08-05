import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import {  fetchBooks } from '../features/books/booksSlice';
import booksReducer from "../features/books/booksSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
     books: booksReducer,
  },
});
