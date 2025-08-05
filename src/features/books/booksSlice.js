import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../app/axios";
// import api from "../../api/axios";

// Thunk to fetch books
export const fetchBooks = createAsyncThunk("books", async (_, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.get("/books", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || err.message);
  }
});


console.log("token", localStorage.getItem("token"));

const booksSlice = createSlice({
  name: "books",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchBooks.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch books";
      });
  },
});

export default booksSlice.reducer;
