import Navbar from "./components/Navbar";
import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import Filters from "./components/Filters";
import Favorites from "./components/Favorites";
import Loader from "./components/Loader";
import "./index.css";

function App() {
  const [books, setBooks] = useState([]);
  const [randomBooks, setRandomBooks] = useState([]); // 👈 Home page books
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  // Fetch random books for homepage
  const fetchRandomBooks = async () => {
  setLoading(true);
  try {
    const response = await fetch("https://openlibrary.org/search.json?q=the&page=1");
    const data = await response.json();
    const shuffled = data.docs.sort(() => 0.5 - Math.random());
    setBooks(shuffled.slice(0, 12)); // pick 12 random books

    
  } catch (err) {
    setError("Failed to load random books.");
  } finally {
    setLoading(false);
    

  }
};

useEffect(() => {
  fetchRandomBooks();
}, []);

  const toggleFavorite = (book) => {
    let updated;
    if (favorites.find((b) => b.key === book.key)) {
      updated = favorites.filter((b) => b.key !== book.key);
    } else {
      updated = [...favorites, book];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const searchBooks = async (newQuery, resetPage = true) => {
    if (!newQuery.trim() && !author.trim() && !subject.trim()) return;
    if (resetPage) setPage(1);

    setLoading(true);
    setError("");
    setBooks([]);
    setQuery(newQuery);

    try {
      let url = `https://openlibrary.org/search.json?page=${resetPage ? 1 : page}`;

      if (newQuery) url += `&title=${encodeURIComponent(newQuery)}`;
      if (author) url += `&author=${encodeURIComponent(author)}`;
      if (subject) url += `&subject=${encodeURIComponent(subject)}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error("Network error");

      const data = await response.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another search.");
      } else {
        setBooks(data.docs.slice(0, 20));
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextPage = () => {
    setPage((prev) => prev + 1);
    searchBooks(query, false);
  };

  const prevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
      searchBooks(query, false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white flex">
      {/* Sidebar */}

      <div className="flex-1 flex flex-col items-center">
        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div className="w-full max-w-6xl p-6 flex flex-col items-center">
          <SearchBar onSearch={searchBooks} />
          <Filters setAuthor={setAuthor} setSubject={setSubject} />

          {/* Home Page Featured Section */}
          {books.length === 0 && !loading && (
            <div className="w-full mt-8">
              <h2 className="text-2xl font-bold mb-4 text-center">✨ Discover Random Books ✨</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {randomBooks.map((book, index) => (
                  <BookCard
                    key={index}
                    book={book}
                    isFavorite={favorites.some((b) => b.key === book.key)}
                    toggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}


          <br />
          <br />
            <div className="relative mb-8 text-center">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-200 dark:from-white dark:via-gray-200 dark:to-gray-300 animate-pulse-slow">
                Books for You
              </h3>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-white to-gray-200 dark:from-white dark:to-gray-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          
          {loading && <Loader />}



          {/* {error && <p className="mt-4 text-red-600">{error}</p>} */}
             
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 w-full">
            {books.map((book, index) => (
              <BookCard
                key={index}
                book={book}
                isFavorite={favorites.some((b) => b.key === book.key)}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {/* Pagination */}
          {books.length > 0 && (
            <div className="w-full flex justify-end mt-10">
              <div className="flex items-center space-x-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-5 py-2 rounded-full shadow-lg">
                
                {/* Prev Button */}
                <button
                  onClick={prevPage}
                  disabled={page === 1}
                  className="px-4 py-1.5 rounded-full bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 
                            hover:bg-gray-300 dark:hover:bg-gray-600 
                            disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                >
                  -
                </button>

                {/* Page Indicator */}
                <span className="px-3 py-1.5 rounded-full bg-blue-600 text-white font-semibold shadow-sm">
                  {page}
                </span>

                {/* Next Button */}
                <button
                  onClick={nextPage}
                  className="px-4 py-1.5 rounded-full bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 
                            hover:bg-gray-300 dark:hover:bg-gray-600 
                            disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                >
                  +
                </button>
              </div>
            </div>



          )}

          {/* Favorites */}
          <div id="Fav">
            <Favorites favorites={favorites} toggleFavorite={toggleFavorite}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
