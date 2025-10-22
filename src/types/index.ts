export interface InputFieldProps {
  name: string;
  type?: string; // optional
  label: string;
  value: string;
  handler: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "tertiary";
  href?: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
};

export interface NavItemProps {
  label: string;
  href: string;
  classlabel?: string;
}

export interface LangList {
  code: string;
  label: string;
}
export interface NavBarProps {
  items: NavItemProps[];
  brand: string;
  langList: LangList[];
  facetContent: any;
  settings: {
    label: string;
    profile: string;
    theme: string;
    language: string;
  };
}

export interface excuteQueryProps {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  url: string;
  requestData?: object;
}

export interface fetchContentProps {
  domainUrl: string;
  requestData?: object;
  endPoints: string;
}
export interface BookCardProps {
  id: number;
  title: string;
  author: string;
  image: { src: string; alt: string };
}

export type Book = {
  id: number;
  title: string;
  author: string;
  image: {
    src: string;
    alt: string;
  };
  publicationDate: string; // could also use Date if you want parsing
  sourceFile: {
    format: string;
    location: string;
  };
  description: string;
};

export type BookProps = {
  book: Book;
};

export type FacetFilter =
  | { title: string; type: "checkbox"; options: string[] }
  | { title: string; type: "date" }
  | { title: string; type: "language" };

export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  options: DropdownOption[];
  placeholder?: string;
  icon?: React.ReactNode;
  onChange?: (value: string) => void;
}
export interface FacetFilterContentProps {
  langList: string[];
  filters: FacetFilter[];
  content: {
    facetContent: { header: string };
    dropdown: { placeholder: string };
  };
}
export type TextInputProps = {
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
export type FieldConfig = {
  name: string;
  placeholder: string;
  type?: string;
};
export interface User {
  id: string;
  userName: string;
  password: string;
  name: string;
  email: string;
  session: string;
}
