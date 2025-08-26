import BookCard from "./BookCard";

function Favorites({ favorites, toggleFavorite }) {
  if (favorites.length === 0) return null;

  return (
    <div className="w-full max-w-6xl mt-10">
      <h2 className="text-2xl font-bold mb-4">⭐ Favorites</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map((book, index) => (
          <BookCard
            key={index}
            book={book}
            isFavorite={true}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
