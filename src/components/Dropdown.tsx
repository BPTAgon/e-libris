import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { DropdownProps } from "@/types";

const Dropdown = ({
  selected,
  setSelected,
  options,
  placeholder = "Select...",
  icon,
  style,
  onChange,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      // Flip if not enough space below but enough above
      if (spaceBelow < 200 && spaceAbove > spaceBelow) {
        setDropUp(true);
      } else {
        setDropUp(false);
      }
    }
  }, [open]);

  return (
    <div className="relative">
      {/* Button */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className={` ${style} flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition`}
      >
        {icon && <span className="w-5 h-5">{icon}</span>}
        <span className="text-sm">
          {options.find((o) => o.value === selected)?.label || placeholder}
        </span>
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className={`absolute right-0 w-40 rounded-xl shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 z-50 max-h-60 overflow-y-auto ${
            dropUp ? "bottom-full mb-2" : "mt-2"
          }`}
        >
          <ul className="py-1 text-sm">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  onClick={() => {
                    setSelected(option.value);
                    if (onChange) onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition ${
                    selected === option.value
                      ? "font-semibold text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-200"
                  }`}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
