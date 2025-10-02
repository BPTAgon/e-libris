"use client";
import CatalogCard from "@/components/CatalogCard";
import { usePages } from "@/context/PagesContext";

export default function CatalogPage() {
  const {
    catalog: { heading, catalogItems },
  } = usePages();

  return (
    <main className="min-h-screen p-8 transition-colors duration-300">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
        {heading}
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {catalogItems.map((item, index) => (
          <CatalogCard key={index} item={item} />
        ))}
      </div>
    </main>
  );
}
