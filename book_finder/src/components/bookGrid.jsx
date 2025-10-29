const BookGrid = ({ books }) => (
  <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 p-6">
    {books.map((book) => {
      const year =
        book.first_publish_year ||
        (Array.isArray(book.publish_year) ? book.publish_year[0] : book.publish_year) ||
        (Array.isArray(book.publish_date) ? book.publish_date[0] : book.publish_date) ||
        "Unknown Year";

      return (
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
            <p className="text-xs text-blue-200 mt-1 italic drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]">
              📅 {year}
            </p>
          </div>
        </div>
      );
    })}
  </div>
);
