const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="w-full mb-4">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded shadow dark:bg-gray-800 dark:text-white"
      />
    </div>
  );
};
export default SearchBar;
