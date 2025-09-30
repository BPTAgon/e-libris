"use client";

import { createContext, useContext } from "react";
import { PagesData } from "@/types/contextTypes";

const PagesContext = createContext<PagesData | null>(null);

export function PagesProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: PagesData;
}) {
  return (
    <PagesContext.Provider value={value}>{children}</PagesContext.Provider>
  );
}

export function usePages() {
  const context = useContext(PagesContext);
  if (!context) {
    throw new Error("usePages must be used within PagesProvider");
  }
  return context;
}
