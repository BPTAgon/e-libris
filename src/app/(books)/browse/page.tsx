"use client";
import BookGrid from "@/components/BookGrid";
import FacetFilter from "@/components/FacetFilter";
import SearchBar from "@/components/SearchBar";
import { useBooks } from "@/lib/providers/DataContext";

export default function Browse() {
  const books = useBooks();

  return (
    <div className="stiky top-14 h-[calc(100vh-3.5rem)] dark:bg-gray-800 bg-white p-8 flex flex-1 overflow-hidden">
      <FacetFilter />
      <section className="w-full h-full">
        <SearchBar />
        <BookGrid books={books} />
      </section>
    </div>
  );
}
