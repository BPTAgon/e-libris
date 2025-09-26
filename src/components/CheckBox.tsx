export default function CheckBox({ label }: { label: string }) {
  return (
    <label className="flex items-center space-x-2">
      <input
        type="checkbox"
        defaultChecked
        className="appearance-none w-4 h-4 border-2 border-gray-300 dark:border-gray-800 checked:bg-[#6750A4] bg-gray-100 dark:bg-gray-800 rounded-full ring-2 ring-[#6750A4] accent-[#6750A4] cursor-pointer"
      />
      <span className="cursor-pointer">{label}</span>
    </label>
  );
}
