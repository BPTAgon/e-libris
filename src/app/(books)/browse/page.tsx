"use client";
import BookGrid from "@/components/BookGrid";
import FacetFilterContent from "@/components/FacetFilter";
import SearchBar from "@/components/SearchBar";
import { useBooks } from "@/context/DataContext";
import { usePages } from "@/context/PagesContext";

export default function Browse() {
  const books = useBooks();
  const {
    browse: { FacetFilter, searchBar },
  } = usePages();

  return (
    <div className="stiky top-14 h-[calc(100vh-3.5rem)] md:p-8 p-4 flex flex-1 overflow-hidden">
      <aside className="hidden md:block w-112 h-full rounded-2xl dark:border-none dark:bg-gray-900 bg-white dark:text-white text-gray-900 p-4 border border-gray-700">
        <FacetFilterContent
          langList={FacetFilter.langList}
          filters={FacetFilter.filters}
          content={FacetFilter.content}
        />
      </aside>
      <section className="w-screen md:w-full h-full">
        <SearchBar placeholder={searchBar.placeholder} />
        <BookGrid books={books} />
      </section>
    </div>
  );
}
