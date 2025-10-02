import { TextInputProps } from "@/types";

export const TextInput = ({
  name,
  placeholder,
  value,
  onChange,
}: TextInputProps) => (
  <input
    type="text"
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className="w-full px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-900 border border-gray-500 dark:text-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
);
