export default function SkeletonLoading() {
  return (
    <div className="flex flex-col min-h-screen animate-pulse bg-white dark:bg-gray-900">
      {/* Navbar skeleton */}
      <header className="h-16 border-b border-gray-200 dark:border-gray-700 flex items-center px-6">
        <div className="h-6 w-24 bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="ml-auto flex space-x-4">
          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
      </header>

      {/* Page content skeleton */}
      <main className="flex-1 p-6 space-y-6">
        {/* Page heading */}
        <div className="h-8 w-1/3 bg-gray-300 dark:bg-gray-700 rounded" />

        {/* Cards / blocks */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gray-200 dark:bg-gray-800 rounded-lg"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
