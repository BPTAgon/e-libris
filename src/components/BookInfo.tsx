import Image from "next/image";
import Link from "next/link";
import { domainUrl } from "@/lib/constants";
import { Book } from "@/types";

export default function BookInfo(book: Book) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-w-sm w-full transition-colors duration-300">
      {/* Title */}
      <h2 className="text-xl font-semibold text-center text-gray-900 dark:text-white transition-colors duration-300">
        {book.title}
      </h2>

      {/* Format */}
      <p className="text-gray-600 dark:text-gray-400 text-center mb-4 transition-colors duration-300">
        {book.sourceFile.format}
      </p>

      {/* Book Image */}
      <div className="flex justify-center mb-4">
        <Image
          src={book.image.src}
          alt={book.image.alt}
          width={150}
          height={200}
          className="rounded-lg"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 justify-center mb-6">
        <Link
          className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
          href={`${domainUrl}${book.sourceFile.location}`}
        >
          Download
        </Link>
        <Link
          className="bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
          href="#"
        >
          Read online
        </Link>
      </div>

      {/* Metadata */}
      <div className="space-y-4 text-center text-sm">
        <div>
          <p className="text-gray-500 dark:text-gray-400">Publication Date</p>
          <p className="text-gray-900 dark:text-white">
            {book.publicationDate}
          </p>
        </div>
      </div>
    </div>
  );
}
