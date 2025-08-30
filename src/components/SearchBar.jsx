function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="flex items-center justify-center gap-2 w-full max-w-md mx-auto"
    >
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Enter the movie"
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
      />
      <button
        type="submit"
        className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
