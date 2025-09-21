"use client";
import { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch && query.trim() !== "") {
      onSearch(query.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center flex-1 mx-6 dark:bg-gray-500/32 rounded-full shadow-sm border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500"
    >
      <button type="submit" className="p-2 text-gray-500 focus:outline-none">
        <MagnifyingGlassIcon className="w-5 h-5 dark:fill-white" />
      </button>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search books, authors, or subjects..."
        className="flex-1 text-sm px-2 py-2 bg-transparent focus:outline-none"
      />
    </form>
  );
};

export default SearchBar;
