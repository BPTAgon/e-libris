import CtaButton from "@/components/CtaButton";
import SearchBar from "@/components/SearchBar";
export default function page() {
  return (
    <main className="dark:bg-gray-800 bg-[#F7F9FD] min-h-screen w-full lg:bg-[url('/reading-illustration-light-lg.png')] dark:lg:bg-[url('/reading-illustration-dark-lg.png')] bg-contain bg-no-repeat bg-center text-white flex items-center justify-start px-6">
      <div className="space-y-6 max-w-[50vw]">
        <h1 className="text-gray-800 dark:text-white text-5xl md:text-5xl font-bold leading-tight">
          Read Smarter. <br /> Discover More.
        </h1>
        <p className="dark:text-gray-300 text-gray-600 text-xl">
          Welcome to <span className="font-semibold">E-Librise</span> — your
          digital gateway to thousands of eBooks, journals, and audiobooks.
          Anytime. Anywhere.
        </p>

        <div className="flex items-center gap-2">
          <SearchBar />
          <CtaButton label="Browse Library" />
        </div>
      </div>
    </main>
  );
}
