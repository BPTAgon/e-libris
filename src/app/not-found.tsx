"use client";
import { usePages } from "@/context/PagesContext";
import Link from "next/link";

export default function NotFound() {
  const {
    notFound: { code, title, description, homeButton },
  } = usePages();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-gray-900 dark:text-white px-4">
      <div className="text-center">
        <p className="text-8xl font-extrabold text-gray-900 dark:text-white md:text-9xl">
          {code}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-400">
          {description}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-4">
          <Link
            href="/"
            className="w-full sm:w-auto rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
          >
            {homeButton}
          </Link>
        </div>
      </div>
    </div>
  );
}
