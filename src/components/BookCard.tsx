import Image from "next/image";
import { BookCardProps } from "@/types";
import Link from "next/link";
import { usePages } from "@/context/PagesContext";

const BookCard = ({ title, author, image, id }: BookCardProps) => {
  const {
    components: {
      bookCard: { previewButton },
    },
  } = usePages();
  return (
    <div className="border border-gray-800 dark:border-none w-69 h-104 bg-gray-50 dark:bg-gray-900 p-4 m-4 rounded-2xl shadow-lg">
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
          className="mt-4 text-center p-3 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
          href={`/book?title=${title}&id=${id}`}
        >
          {previewButton}
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
