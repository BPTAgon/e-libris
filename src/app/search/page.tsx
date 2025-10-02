"use client";

import { SearchForm } from "@/components/SearchForm";
import { usePages } from "@/context/PagesContext";

export default function SearchPage() {
  const {
    search: { heading, form },
  } = usePages();

  const handleSearchAction = (data: any) => {
    console.log("Search Data:", data);
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 md:p-6">
      <h1 className="text-2xl font-bold dark:text-white mb-6">{heading}</h1>
      <div className="w-full max-w-2xl">
        <SearchForm
          fields={form.fields}
          genre={form.genre}
          onSearchAction={handleSearchAction}
          dateRange={form.dateRange}
          resetButton={form.resetButton}
          searchButton={form.searchButton}
        />
      </div>
    </main>
  );
}
