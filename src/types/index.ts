export interface InputFieldProps {
  name: string;
  type?: string; // optional
  label: string;
  value: string;
  handler: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface ButtonProps {
  type: "button" | "submit" | "reset";
  label: string;
}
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
  style?: string;
  onChange?: (value: string) => void;
}
export interface FacetFilterContentProps {
  langList: string[];
  filters: FacetFilter[];
  content: { dropdown: { placeholder: string } };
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
