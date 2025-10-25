"use client";

import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl, pageList } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { PagesProvider } from "@/context/PagesContext";
import { useLanguage } from "@/context/LanguageContext";
import SkeletonLoading from "./SkeletonLoading";
import { notFound } from "next/navigation";
import NotFound from "./NotFound";

export default function ContentWrapper({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [response, setResponse] = useState<any>(null);
  const { language } = useLanguage();

  useEffect(() => {
    setResponse(null);
    async function loadContent() {
      try {
        const res = await fetchContent({
          domainUrl: domainUrl,
          endPoints: `${endPoints.content}?lang=${language}`,
        });
        setResponse(res);
      } catch (error) {
        console.log("Could not reach domainUrl", error);
        return <NotFound />;
      }
    }
    loadContent();
  }, [language]);

  if (!response) return <SkeletonLoading />;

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
