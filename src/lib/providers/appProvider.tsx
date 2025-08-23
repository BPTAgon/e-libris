"use client";

import { useEffect, useState } from "react";
import { fetchContent } from "@/services/servicesHandlers";
import eLibrisContext from "./contextProvider";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    const getContent = async () => {
      try {
        const response = await fetchContent({
          domainUrl: "http://localhost:9000",
        });
        console.log("Response from fetchContent:", response);
        setContent(response);
        console.log("Fetched content:", response);
      } catch (error) {
        console.error("Error fetching content:", error);
      }
    };
    getContent();
  }, []);

  return (
    <eLibrisContext.Provider value={{ content, setContent }}>
      {children}
    </eLibrisContext.Provider>
  );
}
