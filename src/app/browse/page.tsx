import BookGrid from "@/components/BookGrid";
import FacetFilter from "@/components/FacetFilter";
import SearchBar from "@/components/SearchBar";

const Browse = () => {
  return (
    <div className="dark:bg-gray-800  p-8 flex flex-1 overflow-hidden">
      <FacetFilter />
      <div className="w-full">
        <SearchBar />
        <BookGrid />
      </div>
    </div>
  );
};

export default Browse;
