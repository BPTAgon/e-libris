"use client";
import { createContext, useContext } from "react";

const DataContext = createContext<any>(null);
export const useBooks = () => useContext(DataContext);

export function DataProvider({
  data,
  children,
}: {
  data: any;
  children: React.ReactNode;
}) {
  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
}
