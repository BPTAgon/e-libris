"use client";
import SearchBar from "@/components/SearchBar";
import { usePages } from "@/context/PagesContext";
import Button from "@/components/Button";
import { pageList } from "@/lib/constants";

export default function Page() {
  const {
    home: { heading, subHeading, ctaButton, searchBar },
  } = usePages();
  return (
    <main className="dark:bg-gray-800 bg-[#F7F9FD] min-h-screen w-full md:bg-[url('/reading-illustration-light-lg.png')] dark:md:bg-[url('/reading-illustration-dark-lg.png')] bg-contain bg-no-repeat bg-center text-white flex items-center justify-start px-6">
      <div className="space-y-6 md:max-w-[50vw]">
        <h1 className="text-gray-800 dark:text-white text-5xl md:text-5xl font-bold leading-tight">
          {heading}
        </h1>
        <p className="dark:text-gray-300 text-gray-600 text-xl">{subHeading}</p>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2">
          <SearchBar placeholder={searchBar.placeholder} />
          <Button label={ctaButton} href={pageList[1]} variant="secondary" />
        </div>
      </div>
    </main>
  );
}
