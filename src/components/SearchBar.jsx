import { useState } from "react";
import { Search } from "lucide-react"; // npm install lucide-react

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query, true); // true → reset pagination
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full max-w-xl mx-auto mt-6 bg-white dark:bg-gray-800 
                 border border-gray-300 dark:border-gray-700 rounded-full shadow-md px-4 py-2"
    >
      {/* Search Icon */}
      <Search className="w-5 h-5 text-gray-500 dark:text-gray-400" />

      {/* Input */}
      <input
        type="text"
        placeholder="Search for books, authors, or subjects..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 px-3 py-2 bg-transparent focus:outline-none 
                   text-gray-800 dark:text-gray-200 placeholder-gray-400"
      />

      {/* Button */}
      <button
        type="submit"
        className="px-5 py-2 ml-2 bg-blue-600 text-white font-medium 
                   rounded-full hover:bg-blue-700 transition-all duration-200 
                   shadow-sm"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
