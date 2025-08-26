// Loader.jsx
export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Text */}
      <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300 animate-pulse">
        🔍 Searching for a book...
      </p>
    </div>
  );
}
