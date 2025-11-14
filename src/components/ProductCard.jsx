const ProductCard = ({ product }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4 flex flex-col hover:scale-105 transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain mb-3"
      />

      <h3 className="font-semibold text-sm line-clamp-2 dark:text-white">
        {product.title}
      </h3>

      <p className="mt-2 font-bold text-lg dark:text-gray-100">${product.price}</p>
      <p className="text-yellow-500 mt-1">⭐ {product.rating.rate}</p>
    </div>
  );
};
export default ProductCard;
