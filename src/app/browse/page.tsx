import BookGrid from "@/components/BookGrid";
import FacetFilter from "@/components/FacetFilter";
import SearchBar from "@/components/SearchBar";
import NavBar from "@/components/NavBar";

const Browse = () => {
  return (
    <div className="min-h-screen flex flex-col dark:bg-gray-900">
      <NavBar />
      <div className="dark:bg-gray-800  p-8 flex flex-1 overflow-hidden">
        <FacetFilter />
        <section className="w-full">
          <SearchBar />
          <BookGrid />
        </section>
      </div>
    </div>
  );
};

export default Browse;
