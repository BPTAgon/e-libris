import Link from "next/link";
import { pageList } from "@/lib/constants";

export default function CtaButton({ label }: { label: string }) {
  return (
    <Link
      href={pageList[1]}
      className="
    w-full md:w-auto
    px-4 py-4 md:py-2 text-sm rounded-md font-medium text-center
    bg-gray-800 text-white
    hover:bg-gray-700
    dark:bg-white dark:text-gray-800 dark:hover:bg-gray-200
    transition-colors
  "
    >
      {label}
    </Link>
  );
}
