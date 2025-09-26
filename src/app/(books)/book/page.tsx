"use client";
import BookInfo from "@/components/BookInfo";
import BookDescription from "@/components/BookDescription";
import { useSearchParams } from "next/navigation";
import { useBooks } from "@/lib/providers/DataContext";

export default function BookPage() {
  const books = useBooks();
  const params = useSearchParams();
  const id = Number(params.get("id"));
  const book = books[id];

  return (
    <div className="min-h-screen dark:bg-gray-800 bg-gray-100 text-white flex flex-col md:flex-row">
      <div className="md:w-1/2 p-6 flex justify-center items-start">
        <BookInfo {...book} />
      </div>

      <div className="md:w-1/2 p-6 md:max-h-screen md:overflow-y-auto">
        <BookDescription desc={book.description} />
      </div>
    </div>
  );
}
