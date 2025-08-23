"use client";

import { createContext, useContext } from "react";
import { contextProps } from "@/types/contextTypes";

// Default value is null until provider sets it
const eLibrisContext = createContext<contextProps | undefined>(undefined);

// Hook to use context
export function useContent() {
  const context = useContext(eLibrisContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
}

export default eLibrisContext;
