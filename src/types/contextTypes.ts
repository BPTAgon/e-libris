import { FacetFilter } from ".";

export interface contextProps {
  content: any;
  setContent: React.Dispatch<React.SetStateAction<any>>;
}

export type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
};

export interface CatalogItem {
  title: string;
  description: string;
}
export type PagesData = {
  home: {
    heading: string;
    subHeading: string;
    ctaButton: string;
    searchBar: { placeholder: string };
  };
  browse: {
    searchBar: { placeholder: string };
    FacetFilter: {
      filters: FacetFilter[];
      langList: string[];
      content: { dropdown: { placeholder: string } };
    };
  };
  search: {
    heading: string;
    form: {
      fields: { name: string; placeholder: string }[];
      genre: { label: string; list: { value: string; label: string }[] };
      dateRange: {
        label: string;
        startPlaceholder: string;
        endPlaceholder: string;
      };
      searchButton: string;
      resetButton: string;
    };
  };
  catalog: {
    heading: string;
    catalogItems: CatalogItem[];
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    homeButton: string;
  };
};
