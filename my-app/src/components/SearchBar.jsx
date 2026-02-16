const SearchBar = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      placeholder="Search user..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="search-input"
    />
  );
};

export default SearchBar;
