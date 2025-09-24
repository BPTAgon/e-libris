import { ThemeProvider } from "@/context/ThemeContext";
import NavBar from "@/components/NavBar";
import "./globals.css";
import { ReactNode } from "react";

import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-libris",
  description: "A modern virtual library",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const response = await fetchContent({
    domainUrl: domainUrl,
    endPoints: endPoints.content,
  });
  console.log(response);

  return (
    <html lang="en">
      <ThemeProvider>
        <body
          className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300"
          suppressHydrationWarning
        >
          <NavBar
            items={response.navContent.items}
            brand={response.navContent.brand}
          />
          {children}
        </body>
      </ThemeProvider>
    </html>
  );
}
