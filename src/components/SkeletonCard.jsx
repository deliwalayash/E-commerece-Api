const SkeletonCard = () => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4 animate-pulse">
      <div className="h-40 bg-gray-300 dark:bg-gray-700 rounded"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mt-3"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mt-2 w-1/2"></div>
    </div>
  );
};
export default SkeletonCard;
