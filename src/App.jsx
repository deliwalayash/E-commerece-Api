import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import FilterSidebar from "./components/FilterSidebar";
import SearchBar from "./components/SearchBar";
import SkeletonCard from "./components/SkeletonCard";
import DarkModeToggle from "./components/DarkModeToggle";

const App = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState([]);

  // Filters
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState(null);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchCat = async () => {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      const data = await res.json();
      setCategories(data);
    };
    fetchCat();
  }, []);

  // Filters logic
  useEffect(() => {
    let result = products;

    if (category) result = result.filter((p) => p.category === category);

    if (minPrice) result = result.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice));

    if (rating) result = result.filter((p) => p.rating.rate >= rating);

    if (search)
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );

    setFiltered(result);
    setCurrentPage(1);
  }, [category, minPrice, maxPrice, rating, search, products]);

  // Pagination
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const paginatedProducts = filtered.slice(firstIndex, lastIndex);

  return (
    <div className="min-h-screen p-5 bg-gray-100 dark:bg-gray-900 dark:text-white transition-all">
      
      <div className="flex justify-between mb-4">
        <SearchBar search={search} setSearch={setSearch} />
        <DarkModeToggle />
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        
        <FilterSidebar
          category={category}
          setCategory={setCategory}
          categories={categories}
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
          rating={rating}
          setRating={setRating}
        />

        <div className="w-full md:w-3/4">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-lg font-bold">No products found</p>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {paginatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              <div className="flex justify-center mt-5 gap-4">
                <button
                  onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                  className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded"
                >
                  Prev
                </button>

                <button
                  onClick={() =>
                    paginatedProducts.length === itemsPerPage &&
                    setCurrentPage(currentPage + 1)
                  }
                  className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default App;
