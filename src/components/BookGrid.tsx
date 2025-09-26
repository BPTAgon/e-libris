import BookCard from "@/components/BookCard";

const BookGrid = ({ books }) => {
  return (
    <div className="overflow-y-scroll h-full py-4">
      <div className="pb-4 w-full grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(275px,1fr))]">
        {books.length === 0 ? (
          <p>No books available.</p>
        ) : (
          books.map((book) => (
            <div key={book.id} className="flex justify-center items-center">
              <BookCard
                id={book.id}
                title={book.title}
                author={book.author}
                image={book.image}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BookGrid;
