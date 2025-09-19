import { FC } from "react";
import BookCard from "./BookCard";

const BookGrid: FC = () => {
  const books = [
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
    { title: "Book Title", author: "Author" },
  ];

  return (
    <div className="overflow-y-scroll max-h-screen">
      <div className="w-full grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(275px,1fr))]">
        {books.map((book, idx) => (
          <div key={idx} className="flex justify-center items-center">
            <BookCard title={book.title} author={book.author} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookGrid;
