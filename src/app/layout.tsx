import { ThemeProvider } from "@/context/ThemeContext";
import NavBar from "@/components/NavBar";
import "./globals.css";
import { ReactNode } from "react";

import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";

import { Metadata } from "next";
import { pageList } from "@/lib/constants";

export const metadata: Metadata = {
  title: "E-libris",
  description: "A modern virtual library",
};
import { PagesProvider } from "@/context/PagesContext";

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const response = await fetchContent({
    domainUrl: domainUrl,
    endPoints: endPoints.content,
  });

  console.log("fetchContent", response);

  const navItems = response.layoutContent.navContent.items.map(
    (label: string, index: number) => ({
      label,
      href: pageList[index],
    }),
  );

  return (
    <html lang="en">
      <ThemeProvider>
        <body
          className="dark:bg-gray-800 bg-[#F7F9FD] text-black dark:text-white transition-colors duration-300"
          suppressHydrationWarning
        >
          <NavBar
            items={navItems}
            brand={response.layoutContent.navContent.brand}
            langList={response.layoutContent.navContent.languageSwitcher}
            facetContent={response.pages.browse.FacetFilter}
            settings={response.layoutContent.navContent.settings}
          />
          <PagesProvider value={response.pages}>{children}</PagesProvider>
        </body>
      </ThemeProvider>
    </html>
  );
}
