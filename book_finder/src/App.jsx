import React, { useState, useEffect } from "react";

const SearchBar = ({ value, onChange }) => (
  <div className="flex justify-center mt-8">
    <div className="flex w-full max-w-lg bg-white/30 backdrop-blur-md border border-white/40 rounded-full shadow-lg px-4 py-2 items-center transition-all hover:scale-[1.02] hover:shadow-blue-300">
      <input
        type="text"
        placeholder="🔍 Search books by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-grow outline-none bg-transparent text-white placeholder-gray-200 px-3"
      />
    </div>
  </div>
);

const BookGrid = ({ books }) => (
  <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 p-6">
    {books.map((book) => (
      <div
        key={book.key}
        className="bg-white/20 backdrop-blur-lg rounded-xl shadow-md border border-white/30 transform hover:scale-105 hover:shadow-blue-300 transition duration-300 overflow-hidden"
      >
        <img
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/150x200?text=No+Cover"
          }
          alt={book.title}
          className="w-full h-56 object-cover"
        />
        <div className="p-3 text-center text-white">
          <h3 className="font-semibold text-sm truncate">{book.title}</h3>
          <p className="text-xs text-gray-200 mt-1">
            {book.author_name?.[0] || "Unknown Author"}
          </p>
        </div>
      </div>
    ))}
  </div>
);

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const id = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://openlibrary.org/search.json?title=${encodeURIComponent(
            query
          )}&limit=20`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Failed to fetch books");
        const data = await res.json();
        setBooks(data.docs || []);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      controller.abort();
      clearTimeout(id);
    };
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 animate-gradient-x text-white">
      {/* HEADER */}
      <header className="sticky top-0 bg-white/20 backdrop-blur-md border-b border-white/30 shadow-lg p-4 flex justify-center items-center z-10">
        <h1 className="text-3xl font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-pulse">
          🤖 Alex
        </h1>
      </header>

      {/* SEARCH BAR */}
      <SearchBar value={query} onChange={setQuery} />

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center mt-10">
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="text-center text-red-300 mt-8 bg-red-500/20 border border-red-300/30 p-3 rounded-lg mx-6">
          ⚠️ {error}
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && query && books.length === 0 && (
        <div className="text-center text-gray-200 mt-8 animate-bounce">
          😕 No results found for <span className="font-semibold">"{query}"</span>
        </div>
      )}

      {/* BOOKS */}
      <BookGrid books={books} />

      {/* FOOTER */}
      <footer className="text-center py-6 mt-auto bg-white/10 backdrop-blur-lg border-t border-white/30 text-white/80 text-sm tracking-wide animate-pulse">
        <p>
          Made with <span className="text-red-400">❤️</span> by{" "}
          <span className="font-semibold text-white">Anjali Shaw</span>{" "}
          <span className="text-white/70">(A Book Finder)</span>
        </p>
      </footer>
    </div>
  );
}
