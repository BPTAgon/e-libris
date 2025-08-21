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
