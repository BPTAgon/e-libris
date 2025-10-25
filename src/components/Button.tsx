import Link from "next/link";
import { ButtonProps } from "@/types";

const Button = ({
  label,
  variant = "primary",
  href,
  type = "button",
  className,
  onClick,
}: ButtonProps) => {
  const baseClasses =
    "px-4 py-2 text-sm rounded-md font-medium transition-colors cursor-pointer";

  const variantClasses =
    variant === "primary"
      ? "bg-indigo-600 text-white hover:bg-indigo-700"
      : variant === "secondary"
        ? "bg-gray-800 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-800 dark:hover:bg-gray-200"
        : "dark:border px-3 py-1 dark:bg-gray-700 dark:hover:bg-gray-600 bg-gray-200 hover:bg-gray-300 dark:text-white text-gray-900 rounded-md text-sm";

  const allClasses = `${baseClasses} ${variantClasses} ${className || ""}`;

  if (href) {
    return (
      <Link href={href} className={allClasses}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={allClasses}>
      {label}
    </button>
  );
};

export default Button;
