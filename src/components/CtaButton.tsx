import Link from "next/link";
import { pageList } from "@/lib/constants";

export default function CtaButton({ label }: { label: string }) {
  return (
    <Link
      href={pageList[1]}
      className="
            px-4 py-2 text-sm rounded-lg font-semibold
            bg-gray-800 text-white
            cursor-pointer
            shadow-sm transition-all duration-200 ease-in-out

            hover:bg-gray-700 hover:shadow-md hover:-translate-y-0.5
            active:scale-95 active:shadow-sm
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500

            dark:bg-white dark:text-gray-800 dark:hover:bg-gray-100
            "
    >
      {label}
    </Link>
  );
}
