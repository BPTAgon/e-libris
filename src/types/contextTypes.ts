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
      content: {
        facetContent: { header: string };
        dropdown: { placeholder: string };
      };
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

  profile: {
    statusLabel: string;
    accountTypeLabel: string;
    editProfileButton: string;
    recommendationsTitle: string;
    seeMoreButton: string;
    recentlyViewedTitle: string;
    seeAllItemsButton: string;
    downloadHistoryTitle: string;
    fullHistoryButton: string;
    downloadTable: {
      title: string;
      format: string;
      date: string;
    };
    achievementsTitle: string;
    weeklyGoalLabel: string;
    booksReadLabel: string;
  };
  components: {
    bookCard: {
      previewButton: string;
    };
  };
  loginPage: {
    title: string;
    form: {
      usernameLabel: string;
      usernamePlaceholder: string;
      passwordLabel: string;
      passwordPlaceholder: string;
      submitButton: string;
      loadingButton: string;
      invalidCredentials: string;
      generalError: string;
    };
  };
};
