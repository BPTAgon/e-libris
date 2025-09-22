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

export interface NavBarProps {
  items: NavItemProps[];
  brand: string;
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
