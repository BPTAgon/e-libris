import Image from "next/image";
import Link from "next/link";

export default function BookInfo() {
  return (
    <div className="dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-w-sm w-full">
      <h2 className="text-xl font-semibold text-center">The Art of Writing</h2>
      <p className="text-gray-400 text-center mb-4">E-book</p>

      {/* Book Image */}
      <div className="flex justify-center mb-4">
        <Image
          src="/book-cover.png"
          alt="Book cover"
          width={150}
          height={200}
          className="rounded-lg"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 justify-center mb-6">
        <Link
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium"
          href="http://localhost:9000/the-bible"
        >
          Download
        </Link>
        <Link
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium"
          href="#"
        >
          Read online
        </Link>
      </div>

      {/* Metadata */}
      <div className="space-y-4 text-center text-sm">
        <div>
          <p className="text-gray-400">Publication Date</p>
          <p>January 2023</p>
        </div>
        <div>
          <p className="text-gray-400">Pages</p>
          <p>250</p>
        </div>
      </div>
    </div>
  );
}
