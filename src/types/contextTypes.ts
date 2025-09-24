export interface contextProps {
  content: any;
  setContent: React.Dispatch<React.SetStateAction<any>>;
}

export type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
};
