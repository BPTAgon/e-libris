"use client";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

const SearchBar = () => {
  return (
    <form className="flex items-center flex-1 mx-6 dark:bg-gray-500/32 bg-[#e5e4e6]/32 rounded-full shadow-sm border border-gray-300 focus-within:border-[#6750A4]">
      <button type="submit" className="p-2 text-gray-500 focus:outline-none">
        <MagnifyingGlassIcon className="w-5 h-5 dark:fill-white" />
      </button>
      <input
        type="text"
        placeholder="Search books, authors, or subjects..."
        className="text-gray-600 dark:text-gray-400 flex-1 text-sm px-2 py-2 bg-transparent focus:outline-none"
      />
    </form>
  );
};

export default SearchBar;
