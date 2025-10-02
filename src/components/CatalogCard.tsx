const CatalogCard = ({ item }) => {
  return (
    <div className="hover:-translate-y-0.5 rounded-2xl shadow-md bg-white dark:bg-gray-900 p-6 hover:shadow-md border dark:border-none dark:hover:shadow-gray-700 transition">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
        {item.title}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
        {item.description}
      </p>
    </div>
  );
};

export default CatalogCard;
