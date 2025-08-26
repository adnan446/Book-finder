import { Heart, Info, Clock } from "lucide-react";

function BookCover({ book }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/200x280/2563eb/ffffff?text=📖";

  return (
    <div className="relative mb-6 mx-auto w-full max-w-48">
      <div className="relative perspective-1000">
        <div className="relative group-hover:rotateY-12 transition-transform duration-500 transform-style-preserve-3d">
          <img
            src={coverUrl}
            alt={book.title}
            className="w-full h-64 object-cover rounded-2xl shadow-2xl border-2 border-white/50 dark:border-slate-700"
          />
          <div className="absolute top-0 right-0 w-3 h-64 bg-gradient-to-b from-slate-300 to-slate-500 dark:from-slate-600 dark:to-slate-800 transform rotateY-90 origin-left translate-z-1"></div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}

function BookInfo({ book }) {
  return (
    <div className="space-y-3 relative z-10">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
        {book.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        <span className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700">
          Year: {book.first_publish_year || "N/A"}
        </span>
        <span className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 flex items-center gap-1">
            Edition count: {book.edition_count || "0"}
        </span>
      </div>
    </div>
  );
}

function ActionButton({ book }) {
  const bookId = book.key ? book.key.replace("/works/", "") : null;
  const openLibraryUrl = bookId
    ? `https://openlibrary.org/works/${bookId}`
    : "https://openlibrary.org/";

  return (
    <a
      href={openLibraryUrl}
      target="_blank"
      rel="noreferrer"
      className="group/info w-full block relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/25"
    >
      <div className="flex items-center justify-center gap-2 text-white">
        <Info size={18} className="group-hover/info:rotate-180 transition-transform duration-500" />
        <span className="font-medium text-sm">View Details</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover/info:translate-x-full transition-transform duration-700"></div>
    </a>
  );
}

function FavoriteButton({ book, isFavorite, toggleFavorite }) {
  return (
    <button
      onClick={() => toggleFavorite(book)}
      className={`p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 backdrop-blur-sm ${
        isFavorite
          ? "bg-rose-500 text-white shadow-rose-500/30 hover:shadow-rose-500/50"
          : "bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 hover:bg-rose-500 hover:text-white"
      }`}
    >
      <Heart
        size={18}
        className={`transition-all duration-300 ${
          isFavorite ? "fill-white scale-110" : "hover:fill-current"
        }`}
      />
    </button>
  );
}

function BookCard({ book, isFavorite, toggleFavorite }) {
  return (
    <div className="group relative">
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-800 dark:via-slate-900 dark:to-indigo-900 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <FavoriteButton book={book} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
        </div>

        <div className="relative p-6">
          <BookCover book={book} />
          <BookInfo book={book} />
          <div className="mt-6">
            <ActionButton book={book} />
          </div>
        </div>

        

        <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-transparent rounded-br-3xl transform -translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-3xl transform translate-y-4 scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-2 transition-all duration-500 -z-10"></div>
    </div>
  );
}

export default BookCard;