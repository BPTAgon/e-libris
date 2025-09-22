import BookGrid from "@/components/BookGrid";
import FacetFilter from "@/components/FacetFilter";
import SearchBar from "@/components/SearchBar";

import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";

export default async function Browse() {
  const response = await fetchContent({
    domainUrl: domainUrl,
    endPoints: endPoints.bookList,
  });
  const books = response.books;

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
