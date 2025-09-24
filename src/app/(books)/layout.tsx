import { fetchContent } from "@/services/servicesHandlers";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { DataProvider } from "@/lib/providers/DataContext";

export default async function BrowseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await fetchContent({
    domainUrl,
    endPoints: endPoints.bookList,
  });
  const books = response.books;

  return <DataProvider data={books}>{children}</DataProvider>;
}
