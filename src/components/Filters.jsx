import { useCallback } from "react";

function FilterInput({ placeholder, onChange, onSearch, ringColor }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        onSearch(e.target.value);
      }
    },
    [onSearch]
  );

  return (
    <input
      type="text"
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      className={`flex-1 px-4 py-2 border rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:${ringColor} transition-all duration-300 hover:shadow-lg hover:shadow-${ringColor.replace(
        "ring-",
        ""
      )}/20`}
    />
  );
}

function Filters({ setAuthor, setSubject }) {
  const handleAuthorSearch = useCallback(
    (value) => {
      setAuthor(value);
    },
    [setAuthor]
  );

  const handleSubjectSearch = useCallback(
    (value) => {
      setSubject(value);
    },
    [setSubject]
  );

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <div className="flex flex-row gap-4 relative">
        <FilterInput
          placeholder="Filter by Author"
          onChange={setAuthor}
          onSearch={handleAuthorSearch}
          ringColor="ring-blue-500"
        />
        <FilterInput
          placeholder="Filter by Subject"
          onChange={setSubject}
          onSearch={handleSubjectSearch}
          ringColor="ring-green-500"
        />
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </div>
  );
}

export default Filters;