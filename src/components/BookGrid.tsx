"use client";

import { FC, useEffect, useState } from "react";
import BookCard from "./BookCard";
import { BookCardProps } from "@/types";
import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";

const BookGrid: FC = () => {
  const [books, setBooks] = useState<BookCardProps[]>([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetchContent({
          domainUrl: domainUrl,
          endPoints: endPoints.bookList,
        });
        console.log("books:", response.books);
        setBooks(response.books);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="overflow-y-scroll max-h-screen">
      <div className="w-full grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(275px,1fr))]">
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
