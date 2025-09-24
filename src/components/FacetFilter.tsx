import CheckBox from "@/components/CheckBox";

const FacetFilter = () => {
  return (
    <aside className="hidden md:block w-112 h-full rounded-2xl dark:border-none dark:bg-gray-900 bg-white dark:text-white text-gray-900 p-4 border border-gray-700">
      <h2 className="font-semibold mb-4">Filters</h2>

      {/* Content Type */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Content Type</h3>
        <div className="space-y-1 text-sm">
          <CheckBox label="Book" />
          <CheckBox label="eBook" />
          <CheckBox label="Audiobook" />
        </div>
      </div>

      {/* Subject Area */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Subject Area</h3>
        <div className="space-y-1 text-sm">
          <CheckBox label="Natural" />
          <CheckBox label="Social" />
        </div>
      </div>

      {/* Date Published */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Date Published</h3>
        <div className="flex space-x-2">
          <input
            type="date"
            className="dark:accent-gray-100 dark:bg-gray-800 bg-gray-200 rounded px-2 py-1 text-sm"
          />
          <input
            type="date"
            className="dark:accent-gray-100 dark:bg-gray-800 bg-gray-200 rounded px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* Language */}
      <div>
        <h3 className="text-sm font-medium mb-2">Language</h3>
        <select className="w-full dark:bg-gray-800 bg-gray-200 rounded px-2 py-1 text-sm">
          <option>Search language</option>
        </select>
      </div>
    </aside>
  );
};

export default FacetFilter;
