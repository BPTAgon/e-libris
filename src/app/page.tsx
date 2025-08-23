import NavBar from "@/components/NavBar";
import Link from "next/link";

const HomePage = () => {
  return (
    <div>
      <NavBar />
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-6">
        <section className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Welcome to{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              E-libris
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            A modern virtual library.
          </p>
          <Link
            href="/login"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition duration-300"
          >
            Login
          </Link>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
