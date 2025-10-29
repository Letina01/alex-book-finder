import React, { useState, useEffect } from "react";
import SearchBar from "../components/searchBar";
import BookGrid from "../components/bookGrid";

export default function Home() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If query is empty, clear results and return early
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
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setBooks(data.docs || []);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }, 400); // 400ms debounce

    // Cleanup on re-render/unmount
    return () => {
      controller.abort();
      clearTimeout(id);
    };
  }, [query]);

  return (
    <section className="space-y-6 p-4">
      <SearchBar value={query} onChange={(v) => setQuery(v)} />

      {loading && (
        <div className="flex justify-center">
          <div className="loader" aria-hidden>
            Loading...
          </div>
        </div>
      )}

      {error && (
        <div className="text-red-600 text-center">Error: {error}</div>
      )}

      {!loading && !error && query && books.length === 0 && (
        <div className="text-center text-gray-500">
          No results found for "{query}"
        </div>
      )}

      <BookGrid books={books} />
    </section>
  );
}
