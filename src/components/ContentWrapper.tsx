"use client";

import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl, pageList } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { PagesProvider } from "@/context/PagesContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ContentWrapper({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [response, setResponse] = useState<any>(null);
  const { language } = useLanguage();

  useEffect(() => {
    async function loadContent() {
      const res = await fetchContent({
        domainUrl: domainUrl,
        endPoints: `${endPoints.content}?lang=${language}`,
      });
      setResponse(res);
    }
    loadContent();
  }, [language]);

  if (!response)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="flex flex-col items-center gap-4 p-6 bg-white/70 dark:bg-gray-800/70 rounded-2xl shadow-lg backdrop-blur-md">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 dark:border-gray-600 border-t-blue-500"></div>
          <p className="text-gray-700 dark:text-gray-300 font-semibold">
            Loading content...
          </p>
        </div>
      </div>
    );

  const navItems = response.layoutContent.navContent.items.map(
    (label: string, index: number) => ({
      label,
      href: pageList[index],
    }),
  );

  return (
    <PagesProvider value={response.pages}>
      <NavBar
        items={navItems}
        brand={response.layoutContent.navContent.brand}
        langList={response.layoutContent.navContent.languageSwitcher}
        facetContent={response.pages.browse.FacetFilter}
        settings={response.layoutContent.navContent.settings}
      />
      {children}
    </PagesProvider>
  );
}
