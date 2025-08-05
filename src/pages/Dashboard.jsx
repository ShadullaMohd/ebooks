import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../features/books/booksSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { list: books = [], loading, error } = useSelector(state => state.books);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-blue-100">
      <h1 className="text-4xl font-bold mb-6 text-blue-900">📚 eBooks Dashboard</h1>

      <input
        className="border border-blue-300 px-4 py-2 rounded-md mb-6 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="🔍 Search books by title..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p className="text-blue-600">Loading books...</p>}
      {error && <p className="text-red-600 font-semibold">Error: {error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map(book => (
          <div
            key={book.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={`http://localhost:5001/${book.cover_image.replace(/\\/g, "/")}`}
              alt={book.title}
              className="w-full h-48 object-cover"
              onError={e => (e.target.style.display = "none")}
            />

            <div className="p-4">
              <h2 className="text-xl font-bold text-gray-800 mb-1">{book.title}</h2>
              <p className="text-gray-600 text-sm mb-1"><strong>Author:</strong> {book.author}</p>
              <p className="text-gray-600 text-sm mb-1"><strong>Genre:</strong> {book.genre}</p>
              <p className="text-gray-700 text-sm mb-2">{book.description}</p>

              <p className="text-xs text-gray-500 mb-3">
                Uploaded on: {new Date(book.upload_date).toLocaleDateString()}
              </p>

              <div className="flex justify-between items-center">
                <a
                  href={`http://localhost:5001/${book.file_url.replace(/\\/g, "/")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  📥 View Book
                </a>
                <div>
                  <button className="text-blue-500 hover:underline mr-3">Edit</button>
                  <button className="text-red-500 hover:underline">Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
