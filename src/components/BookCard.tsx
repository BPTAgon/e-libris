import Image from "next/image";
import { BookCardProps } from "@/types";
import Link from "next/link";

const BookCard = ({ title, author, image }: BookCardProps) => {
  return (
    <div className="w-69 h-104 bg-gray-900 p-4 m-4 rounded-2xl shadow-lg">
      <div className="flex flex-col justify-between w-full h-full ">
        <Image
          src={image.src}
          width={244}
          height={244}
          className="size-61"
          alt={image.alt}
        />
        <h2 className="text-2xl font-semibold dark:text-white truncate text-gray-900">
          {title}
        </h2>
        <p className="text-sm dark:text-gray-400 text-gray-900 ">{author}</p>
        <Link
          className="mt-4 text-center p-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition"
          href="http://localhost:9000/the-bible"
        >
          preview
        </Link>
      </div>
    </div>
  );
};

export default BookCard;

const BookCardone = ({ title, author, image }: BookCardProps) => {
  return (
    <div className="w-72 h-104 bg-gray-900 dark:bg-gray-800 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105">
      <div className="flex flex-col justify-between w-full h-full">
        <Image
          src={image.src}
          width={244}
          height={244}
          className="rounded-xl object-cover"
          alt={image.alt}
        />
        <div className="mt-4">
          <h2 className="text-xl font-bold text-white truncate">{title}</h2>
          <p className="text-sm text-gray-400">{author}</p>
        </div>
        <Link
          className="mt-4 text-center p-3 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition"
          href="http://localhost:9000/the-bible"
        >
          Preview
        </Link>
      </div>
    </div>
  );
};
