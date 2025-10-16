"use client";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-gray-900 dark:text-white px-4">
      <div className="text-center">
        <p className="text-8xl font-extrabold text-gray-900 dark:text-white md:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          page not found
        </h1>
        <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-400">
          we are not able to found the page
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-4"></div>
      </div>
    </div>
  );
}
