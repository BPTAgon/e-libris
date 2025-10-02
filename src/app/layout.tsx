import { ThemeProvider } from "@/context/ThemeContext";
import ContentWrapper from "@/components/ContentWrapper";
import "./globals.css";
import { ReactNode } from "react";
import { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "E-libris",
  description: "A modern virtual library",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <ThemeProvider>
        <LanguageProvider>
          <body
            className="dark:bg-gray-800 bg-[#F7F9FD] text-black dark:text-white transition-colors duration-300"
            suppressHydrationWarning
          >
            <ContentWrapper>{children}</ContentWrapper>
          </body>
        </LanguageProvider>
      </ThemeProvider>
    </html>
  );
}
