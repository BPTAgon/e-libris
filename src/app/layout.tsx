import { AppProvider } from "@/lib/providers/appProvider";
import NavBar from "@/components/NavBar";
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "E-libris",
  description: "A modern virtual library",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <html lang="en">
        <body className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
          <NavBar />
          {children}
        </body>
      </html>
    </AppProvider>
  );
}
