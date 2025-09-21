"use client";

import { useEffect, useState } from "react";
import { fetchContent } from "@/services/servicesHandlers";
import eLibrisContext from "./contextProvider";
import HtmlWrapper from "@/utils/htmlWrapper";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true); // ✅ useState instead of let

  useEffect(() => {
    const getContent = async () => {
      try {
        const response = await fetchContent({
          domainUrl: domainUrl,
          endPoints: endPoints.content,
        });
        console.log("Response from fetchContent:", response);
        setContent(response.content);
      } catch (error) {
        console.error("Error fetching content:", error);
      } finally {
        setLoading(false); // ✅ update state properly
      }
    };

    getContent();
  }, []); // ✅ no dependency on `loading`

  return (
    <eLibrisContext.Provider value={{ content, setContent }}>
      {loading ? (
        <HtmlWrapper>
          <div>..Loading</div>
        </HtmlWrapper>
      ) : (
        children
      )}
    </eLibrisContext.Provider>
  );
}
