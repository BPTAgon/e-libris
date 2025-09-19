import Image from "next/image";
import { BookCardProps } from "@/types";

const BookCard = ({ title, author }: BookCardProps) => {
  return (
    <div className="w-69 h-104 bg-gray-900 p-4 m-4 rounded-2xl shadow-lg">
      <div className="flex flex-col justify-between w-full h-full ">
        <div className="size-61 bg-slate-600"></div>
        <span className="text-2xl dark:text-white text-gray-900 font-semibold">
          Book Title
        </span>
        <span className="text-sm dark:text-white text-gray-900 ">{author}</span>
        <button className="p-3 rounded-lg dark:bg-gray-700">preview</button>
      </div>
    </div>
  );
};

export default BookCard;
