const FilterSidebar = ({
  category,
  setCategory,
  categories,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  rating,
  setRating,
}) => {
  return (
    <div className="w-full md:w-1/4 bg-gray-100 dark:bg-gray-900 p-4 rounded-lg shadow">
      <h2 className="font-bold text-xl mb-4 dark:text-white">Filters</h2>

      {/* Category */}
      <label className="font-semibold dark:text-gray-200">Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full mt-1 p-2 border rounded dark:bg-gray-800 dark:text-white"
      >
        <option value="">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Price */}
      <div className="mt-4">
        <label className="font-semibold dark:text-gray-200">Price Range</label>
        <div className="flex gap-2 mt-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-1/2 p-2 border rounded dark:bg-gray-800 dark:text-white"
          />

          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-1/2 p-2 border rounded dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {/* Rating */}
      <div className="mt-4">
        <label className="font-semibold dark:text-gray-200">Rating</label>

        <div className="mt-2 dark:text-gray-200">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rating === 3}
              onChange={() => setRating(rating === 3 ? null : 3)}
            />
            3★ & above
          </label>

          <label className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={rating === 4}
              onChange={() => setRating(rating === 4 ? null : 4)}
            />
            4★ & above
          </label>
        </div>
      </div>
    </div>
  );
};
export default FilterSidebar;
