import CheckBox from "@/components/CheckBox";

const FacetFilter = () => {
  return (
    <aside className="w-112 h-224 max-h-screen rounded-2xl dark:bg-gray-900 bg-gray-300 dark:text-white text-gray-900 p-4 border-r border-gray-700">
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
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="form-checkbox" />
            <span>Natural</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="form-checkbox" />
            <span>Social</span>
          </label>
        </div>
      </div>

      {/* Date Published */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Date Published</h3>
        <div className="flex space-x-2">
          <input
            type="date"
            className="bg-gray-800 rounded px-2 py-1 text-sm"
          />
          <input
            type="date"
            className="bg-gray-800 rounded px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* Language */}
      <div>
        <h3 className="text-sm font-medium mb-2">Language</h3>
        <select className="w-full bg-gray-800 rounded px-2 py-1 text-sm">
          <option>Search language</option>
        </select>
      </div>
    </aside>
  );
};

export default FacetFilter;
