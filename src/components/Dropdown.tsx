import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { DropdownProps } from "@/types";

const Dropdown = ({
  selected,
  setSelected,
  options,
  placeholder,
  icon,
  onChange,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setDropUp(spaceBelow < 200 && spaceAbove > spaceBelow);
    }
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        setOpen(true);
        setHighlightedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        setHighlightedIndex((prev) => (prev + 1) % options.length);
        break;
      case "ArrowUp":
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length,
        );
        break;
      case "Enter":
        if (highlightedIndex >= 0) {
          const option = options[highlightedIndex];
          setSelected(option.value);
          if (onChange) onChange(option.value);
          setOpen(false);
        }
        break;
      case "Escape":
        setOpen(false);
        break;
    }
  };

  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
        className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        {icon && <span className="w-5 h-5">{icon}</span>}
        <span className="text-sm">
          {options.find((o) => o.value === selected)?.label || placeholder}
        </span>
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {open && (
        <div
          ref={dropdownRef}
          style={{ minWidth: buttonRef.current?.offsetWidth }}
          className={`absolute left-0 rounded-xl shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 z-50 max-h-60 overflow-y-auto transform transition-all duration-200 ease-out ${
            dropUp ? "bottom-full mb-2" : "mt-2"
          }`}
        >
          <ul className="py-1 text-sm">
            {options.map((option, idx) => (
              <li key={option.value}>
                <button
                  onClick={() => {
                    setSelected(option.value);
                    if (onChange) onChange(option.value);
                    setOpen(false);
                  }}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  className={`flex w-full px-3 py-2 rounded-lg transition ${
                    selected === option.value
                      ? "font-semibold text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-200"
                  } ${highlightedIndex === idx ? "bg-gray-100 dark:bg-gray-700" : ""}`}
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
